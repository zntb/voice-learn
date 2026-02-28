/* eslint-disable react-hooks/purity */
'use client';

import { cn } from '@/lib/utils';

interface VoiceOrbProps {
  status: 'idle' | 'connecting' | 'active' | 'ended';
  volumeLevel: number;
  isSpeaking: boolean;
  className?: string;
}

export function VoiceOrb({
  status,
  volumeLevel,
  isSpeaking,
  className,
}: VoiceOrbProps) {
  const isActive = status === 'active';
  const isConnecting = status === 'connecting';

  // Scale the orb glow based on volume (0-1 range, Vapi gives 0-1)
  const glowScale = isActive ? 1 + volumeLevel * 0.4 : 1;
  const pulseScale = isActive ? 1 + volumeLevel * 0.2 : 1;

  return (
    <div className={cn('relative flex items-center justify-center', className)}>
      {/* Outer glow ring */}
      <div
        className={cn(
          'absolute h-52 w-52 rounded-full transition-all duration-300',
          isConnecting && 'animate-ping bg-warning/20',
          isActive && isSpeaking && 'bg-primary/15',
          isActive && !isSpeaking && 'bg-success/10',
          !isActive && !isConnecting && 'bg-primary/5',
        )}
        style={{
          transform: `scale(${glowScale})`,
        }}
      />

      {/* Mid glow ring */}
      <div
        className={cn(
          'absolute h-44 w-44 rounded-full transition-all duration-200',
          isConnecting && 'animate-pulse bg-warning/15',
          isActive && isSpeaking && 'bg-primary/20',
          isActive && !isSpeaking && 'bg-success/15',
          !isActive && !isConnecting && 'bg-primary/10',
        )}
        style={{
          transform: `scale(${pulseScale})`,
        }}
      />

      {/* Inner glow */}
      <div
        className={cn(
          'absolute h-36 w-36 rounded-full blur-sm transition-all duration-200',
          isConnecting && 'bg-warning/20',
          isActive && isSpeaking && 'bg-primary/25',
          isActive && !isSpeaking && 'bg-success/20',
          !isActive && !isConnecting && 'bg-primary/10',
        )}
      />

      {/* Core orb */}
      <div
        className={cn(
          'relative flex h-32 w-32 items-center justify-center rounded-full border transition-all duration-300',
          isConnecting &&
            'animate-pulse border-warning/40 bg-gradient-to-br from-warning/30 to-warning/10',
          isActive &&
            isSpeaking &&
            'border-primary/40 bg-gradient-to-br from-primary/30 via-primary/20 to-accent/20',
          isActive &&
            !isSpeaking &&
            'border-success/40 bg-gradient-to-br from-success/30 to-success/10',
          status === 'idle' &&
            'border-border bg-gradient-to-br from-secondary to-card',
          status === 'ended' &&
            'border-border bg-gradient-to-br from-secondary to-card',
        )}
      >
        {/* Inner visual */}
        <div className='flex flex-col items-center gap-1'>
          {isConnecting && (
            <div className='flex gap-1'>
              <span
                className='h-2 w-2 animate-bounce rounded-full bg-warning'
                style={{ animationDelay: '0ms' }}
              />
              <span
                className='h-2 w-2 animate-bounce rounded-full bg-warning'
                style={{ animationDelay: '150ms' }}
              />
              <span
                className='h-2 w-2 animate-bounce rounded-full bg-warning'
                style={{ animationDelay: '300ms' }}
              />
            </div>
          )}
          {isActive && (
            <div className='flex items-end gap-0.5'>
              {[0, 1, 2, 3, 4].map(i => (
                <div
                  key={i}
                  className={cn(
                    'w-1 rounded-full transition-all duration-150',
                    isSpeaking ? 'bg-primary' : 'bg-success',
                  )}
                  style={{
                    height: `${
                      8 +
                      volumeLevel *
                        24 *
                        (1 + Math.sin(Date.now() / 200 + i) * 0.5)
                    }px`,
                    animationDelay: `${i * 80}ms`,
                  }}
                />
              ))}
            </div>
          )}
          {(status === 'idle' || status === 'ended') && (
            <div className='h-3 w-3 rounded-full bg-muted-foreground/40' />
          )}
        </div>
      </div>

      {/* Status text */}
      <p
        className={cn(
          'absolute -bottom-8 text-sm font-medium',
          isConnecting && 'text-warning',
          isActive && isSpeaking && 'text-primary',
          isActive && !isSpeaking && 'text-success',
          (status === 'idle' || status === 'ended') && 'text-muted-foreground',
        )}
      >
        {isConnecting && 'Connecting...'}
        {isActive && isSpeaking && 'AI is speaking...'}
        {isActive && !isSpeaking && 'Listening...'}
        {status === 'idle' && 'Ready to start'}
        {status === 'ended' && 'Session ended'}
      </p>
    </div>
  );
}
