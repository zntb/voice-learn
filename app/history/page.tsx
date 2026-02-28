"use client";

import { useState } from "react";
import useSWR from "swr";
import { useAnonymousId } from "@/hooks/use-anonymous-id";
import { SessionCard } from "@/components/session-card";
import { TranscriptPanel } from "@/components/transcript-panel";
import { getLanguageById, getTopicById } from "@/lib/constants";
import type { Session } from "@/lib/types";
import { cn } from "@/lib/utils";
import { History, X, GraduationCap } from "lucide-react";
import Link from "next/link";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function HistoryPage() {
  const anonymousId = useAnonymousId();
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);

  const { data: sessions, isLoading } = useSWR<Session[]>(
    anonymousId ? `/api/sessions?anonymousId=${anonymousId}` : null,
    fetcher
  );

  const selectedLanguage = selectedSession
    ? getLanguageById(selectedSession.language)
    : null;
  const selectedTopic = selectedSession
    ? getTopicById(selectedSession.topic)
    : null;

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-10">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <History className="h-5 w-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Session History
            </h1>
            <p className="text-sm text-muted-foreground">
              Review your past voice learning sessions and transcripts.
            </p>
          </div>
        </div>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="flex flex-col items-center gap-3 py-16">
          <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
          <p className="text-sm text-muted-foreground">Loading sessions...</p>
        </div>
      )}

      {/* Empty State */}
      {!isLoading && (!sessions || sessions.length === 0) && (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card py-16">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-secondary">
            <GraduationCap className="h-8 w-8 text-muted-foreground" />
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <p className="text-lg font-semibold text-foreground">No sessions yet</p>
            <p className="max-w-xs text-sm text-muted-foreground">
              Start your first voice learning session to see your progress here.
            </p>
          </div>
          <Link
            href="/learn"
            className="mt-2 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90"
          >
            Start Learning
          </Link>
        </div>
      )}

      {/* Session Grid */}
      {!isLoading && sessions && sessions.length > 0 && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {sessions.map((session) => (
            <SessionCard
              key={session._id}
              session={session}
              onClick={() => setSelectedSession(session)}
            />
          ))}
        </div>
      )}

      {/* Transcript Dialog (overlay) */}
      {selectedSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="mx-4 flex h-[80vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
            {/* Dialog Header */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-lg" role="img" aria-label={selectedLanguage?.name}>
                    {selectedLanguage?.flag ?? "🌐"}
                  </span>
                  <span className="font-semibold text-foreground">
                    {selectedLanguage?.name ?? selectedSession.language}
                  </span>
                  <span className="text-muted-foreground">&middot;</span>
                  <span className="text-sm text-muted-foreground">
                    {selectedTopic?.name ?? selectedSession.topic}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground capitalize">
                  {selectedSession.level} &middot;{" "}
                  {new Date(selectedSession.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </p>
              </div>
              <button
                onClick={() => setSelectedSession(null)}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                aria-label="Close transcript"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Transcript */}
            <TranscriptPanel
              messages={selectedSession.transcript ?? []}
              className="flex-1"
            />

            {/* Dialog Footer */}
            <div className="flex items-center justify-between border-t border-border px-5 py-3">
              <p className="text-xs text-muted-foreground">
                {selectedSession.transcript?.length ?? 0} messages
              </p>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-xs font-medium",
                  selectedSession.status === "completed"
                    ? "bg-success/10 text-success"
                    : "bg-warning/10 text-warning"
                )}
              >
                {selectedSession.status === "completed" ? "Completed" : "Active"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
