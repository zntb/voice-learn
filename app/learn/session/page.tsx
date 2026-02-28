'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState, useCallback, Suspense } from 'react';
import { useVapi } from '@/hooks/use-vapi';
import { useAnonymousId } from '@/hooks/use-anonymous-id';
import { VoiceOrb } from '@/components/voice-orb';
import { TranscriptPanel } from '@/components/transcript-panel';
import { getLanguageById, getTopicById, type Level } from '@/lib/constants';
import { buildAssistantConfig } from '@/lib/vapi-config';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { ArrowLeft, Mic, MicOff, PhoneOff, Clock } from 'lucide-react';
import Link from 'next/link';

function SessionContent() {
  const searchParams = useSearchParams();
  const anonymousId = useAnonymousId();

  const langId = searchParams.get('lang') ?? '';
  const topicId = searchParams.get('topic') ?? '';
  const level = (searchParams.get('level') ?? 'beginner') as Level;

  const language = getLanguageById(langId);
  const topic = getTopicById(topicId);

  const {
    start,
    stop,
    isMuted,
    toggleMute,
    status,
    volumeLevel,
    transcript,
    isSpeaking,
    error,
  } = useVapi();

  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [sessionDbId, setSessionDbId] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasStarted = useRef(false);
  const lastSavedTranscriptLength = useRef(0);

  // Format timer
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Create session in MongoDB
  const createSession = useCallback(async () => {
    if (!anonymousId || !language || !topic) return null;
    try {
      const res = await fetch('/api/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          anonymousId,
          language: langId,
          topic: topicId,
          level,
        }),
      });
      const data = await res.json();
      return data.sessionId ?? null;
    } catch {
      console.error('Failed to create session in DB');
      return null;
    }
  }, [anonymousId, language, topic, langId, topicId, level]);

  // Update session in MongoDB
  const updateSession = useCallback(
    async (updates: Record<string, unknown>) => {
      if (!sessionDbId) return;
      try {
        await fetch(`/api/sessions/${sessionDbId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updates),
        });
      } catch {
        // silently fail non-critical updates
      }
    },
    [sessionDbId],
  );

  // Start the voice session
  useEffect(() => {
    if (!language || !topic || hasStarted.current || !anonymousId) return;
    hasStarted.current = true;

    const init = async () => {
      const dbId = await createSession();
      if (dbId) setSessionDbId(dbId);

      const config = buildAssistantConfig(language, topic, level);
      await start(config as unknown as Record<string, unknown>);
    };

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language, topic, anonymousId]);

  // Timer
  useEffect(() => {
    if (status === 'active' && !timerRef.current) {
      timerRef.current = setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    }

    if (status === 'ended' || status === 'idle') {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [status]);

  // Save transcript periodically
  useEffect(() => {
    if (transcript.length > lastSavedTranscriptLength.current && sessionDbId) {
      lastSavedTranscriptLength.current = transcript.length;
      updateSession({ transcript });
    }
  }, [transcript, sessionDbId, updateSession]);

  // Handle session end
  useEffect(() => {
    if (status === 'ended' && sessionDbId) {
      updateSession({
        status: 'completed',
        durationSeconds: elapsedSeconds,
        transcript,
      });
      toast.success('Session completed! Your transcript has been saved.');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  // Handle errors
  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  // Redirect if missing params
  if (!language || !topic) {
    return (
      <div className='flex flex-col items-center gap-4 px-4 py-20'>
        <p className='text-muted-foreground'>
          Invalid session parameters. Please start from the dashboard.
        </p>
        <Link
          href='/learn'
          className='inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground'
        >
          <ArrowLeft className='h-4 w-4' />
          Back to Dashboard
        </Link>
      </div>
    );
  }

  const handleEndSession = () => {
    stop();
  };

  return (
    <div className='flex h-[calc(100vh-4rem)] flex-col'>
      {/* Top Bar */}
      <div className='flex items-center justify-between border-b border-border px-4 py-3'>
        <div className='flex items-center gap-3'>
          <Link
            href='/learn'
            className='flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground'
          >
            <ArrowLeft className='h-4 w-4' />
          </Link>
          <div className='flex items-center gap-2'>
            <span className='text-lg' role='img' aria-label={language.name}>
              {language.flag}
            </span>
            <span className='text-sm font-medium text-foreground'>
              {language.name}
            </span>
            <span className='text-muted-foreground'>&middot;</span>
            <span className='text-sm text-muted-foreground'>{topic.name}</span>
            <span
              className={cn(
                'rounded-full px-2 py-0.5 text-xs font-medium capitalize',
                level === 'beginner' && 'bg-success/10 text-success',
                level === 'intermediate' && 'bg-warning/10 text-warning',
                level === 'advanced' && 'bg-destructive/10 text-destructive',
              )}
            >
              {level}
            </span>
          </div>
        </div>

        <div className='flex items-center gap-2 text-sm text-muted-foreground'>
          <Clock className='h-4 w-4' />
          <span className='font-mono'>{formatTime(elapsedSeconds)}</span>
        </div>
      </div>

      {/* Main Content: Orb + Transcript */}
      <div className='flex flex-1 flex-col items-center overflow-hidden'>
        {/* Voice Orb Area */}
        <div className='flex flex-col items-center justify-center py-8 md:py-12'>
          <VoiceOrb
            status={status}
            volumeLevel={volumeLevel}
            isSpeaking={isSpeaking}
          />
        </div>

        {/* Transcript Panel */}
        <div className='flex w-full max-w-2xl flex-1 flex-col overflow-hidden rounded-t-2xl border border-b-0 border-border bg-card/50'>
          <div className='border-b border-border px-4 py-2.5'>
            <p className='text-xs font-medium uppercase tracking-wider text-muted-foreground'>
              Conversation
            </p>
          </div>
          <TranscriptPanel messages={transcript} className='flex-1' />
        </div>
      </div>

      {/* Controls Bar */}
      <div className='flex items-center justify-center gap-4 border-t border-border bg-card/80 px-4 py-4 backdrop-blur-sm'>
        <button
          onClick={toggleMute}
          disabled={status !== 'active'}
          className={cn(
            'flex h-12 w-12 items-center justify-center rounded-full border transition-all',
            status !== 'active'
              ? 'cursor-not-allowed border-border bg-secondary opacity-50'
              : isMuted
              ? 'border-destructive/40 bg-destructive/10 text-destructive hover:bg-destructive/20'
              : 'border-border bg-secondary text-foreground hover:bg-secondary/80',
          )}
          aria-label={isMuted ? 'Unmute microphone' : 'Mute microphone'}
        >
          {isMuted ? (
            <MicOff className='h-5 w-5' />
          ) : (
            <Mic className='h-5 w-5' />
          )}
        </button>

        <button
          onClick={handleEndSession}
          disabled={status === 'idle' || status === 'ended'}
          className={cn(
            'flex h-14 w-14 items-center justify-center rounded-full transition-all',
            status === 'idle' || status === 'ended'
              ? 'cursor-not-allowed bg-secondary opacity-50'
              : 'bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-lg shadow-destructive/20',
          )}
          aria-label='End session'
        >
          <PhoneOff className='h-5 w-5' />
        </button>
      </div>
    </div>
  );
}

export default function SessionPage() {
  return (
    <Suspense
      fallback={
        <div className='flex h-[calc(100vh-4rem)] items-center justify-center'>
          <div className='flex flex-col items-center gap-3'>
            <div className='h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent' />
            <p className='text-sm text-muted-foreground'>Loading session...</p>
          </div>
        </div>
      }
    >
      <SessionContent />
    </Suspense>
  );
}
