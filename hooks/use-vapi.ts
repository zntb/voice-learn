'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import type { TranscriptMessage } from '@/lib/types';

type VapiStatus = 'idle' | 'connecting' | 'active' | 'ended';

interface UseVapiReturn {
  start: (assistantConfig: Record<string, unknown>) => Promise<void>;
  stop: () => void;
  isMuted: boolean;
  toggleMute: () => void;
  status: VapiStatus;
  volumeLevel: number;
  transcript: TranscriptMessage[];
  isSpeaking: boolean;
  error: string | null;
}

export function useVapi(): UseVapiReturn {
  const [status, setStatus] = useState<VapiStatus>('idle');
  const [volumeLevel, setVolumeLevel] = useState(0);
  const [transcript, setTranscript] = useState<TranscriptMessage[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const vapiRef = useRef<any>(null);
  const vapiModuleRef = useRef<typeof import('@vapi-ai/web') | null>(null);

  // We lazy-load the Vapi SDK only on the client
  useEffect(() => {
    return () => {
      if (vapiRef.current) {
        try {
          vapiRef.current.stop();
        } catch {
          // ignore cleanup errors
        }
        vapiRef.current.removeAllListeners();
        vapiRef.current = null;
      }
    };
  }, []);

  const start = useCallback(
    async (assistantConfig: Record<string, unknown>) => {
      setError(null);
      setTranscript([]);
      setStatus('connecting');
      setVolumeLevel(0);
      setIsSpeaking(false);

      try {
        if (!vapiModuleRef.current) {
          vapiModuleRef.current = await import('@vapi-ai/web');
        }

        const VapiSDK = vapiModuleRef.current.default;
        const publicKey = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY;

        if (!publicKey) {
          throw new Error(
            'Vapi public key is not configured. Please add NEXT_PUBLIC_VAPI_PUBLIC_KEY to your environment variables.',
          );
        }

        // Clean up previous instance
        if (vapiRef.current) {
          vapiRef.current.removeAllListeners();
          vapiRef.current = null;
        }

        const vapi = new VapiSDK(publicKey);
        vapiRef.current = vapi;

        // Register event listeners
        vapi.on('call-start', () => {
          setStatus('active');
        });

        vapi.on('call-end', () => {
          setStatus('ended');
          setIsSpeaking(false);
          setVolumeLevel(0);
        });

        vapi.on('speech-start', () => {
          setIsSpeaking(true);
        });

        vapi.on('speech-end', () => {
          setIsSpeaking(false);
        });

        vapi.on('volume-level', (level: number) => {
          setVolumeLevel(level);
        });

        vapi.on('message', (message: Record<string, unknown>) => {
          if (message.type === 'transcript') {
            const msg = message as {
              type: string;
              role: string;
              transcript: string;
              transcriptType: string;
            };
            if (msg.transcriptType === 'final') {
              setTranscript(prev => [
                ...prev,
                {
                  role: msg.role as 'user' | 'assistant',
                  text: msg.transcript,
                  timestamp: new Date().toISOString(),
                },
              ]);
            }
          }
        });

        vapi.on('error', (err: { message?: string }) => {
          console.error('Vapi error:', err);
          setError(
            err?.message || 'An error occurred during the voice session',
          );
          setStatus('ended');
        });

        // Start the call with inline assistant config
        await vapi.start(assistantConfig);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Failed to start voice session';
        setError(message);
        setStatus('idle');
      }
    },
    [],
  );

  const stop = useCallback(() => {
    if (vapiRef.current) {
      vapiRef.current.stop();
    }
  }, []);

  const toggleMute = useCallback(() => {
    if (vapiRef.current) {
      const newMuted = !isMuted;
      vapiRef.current.setMuted(newMuted);
      setIsMuted(newMuted);
    }
  }, [isMuted]);

  return {
    start,
    stop,
    isMuted,
    toggleMute,
    status,
    volumeLevel,
    transcript,
    isSpeaking,
    error,
  };
}
