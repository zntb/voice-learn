"use client";

import { cn } from "@/lib/utils";
import { getLanguageById, getTopicById } from "@/lib/constants";
import type { Session } from "@/lib/types";
import { Clock, MessageSquare } from "lucide-react";

interface SessionCardProps {
  session: Session;
  onClick?: () => void;
}

function formatDuration(seconds: number | null): string {
  if (!seconds) return "< 1 min";
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function SessionCard({ session, onClick }: SessionCardProps) {
  const language = getLanguageById(session.language);
  const topic = getTopicById(session.topic);
  const messageCount = session.transcript?.length ?? 0;

  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full flex-col gap-3 rounded-xl border border-border bg-card p-4 text-left transition-all hover:border-primary/30 hover:bg-primary/5"
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg" role="img" aria-label={language?.name ?? "Language"}>
            {language?.flag ?? "🌐"}
          </span>
          <span className="text-sm font-medium text-foreground">
            {language?.name ?? session.language}
          </span>
        </div>
        <span
          className={cn(
            "rounded-full px-2 py-0.5 text-xs font-medium",
            session.status === "completed"
              ? "bg-success/10 text-success"
              : "bg-warning/10 text-warning"
          )}
        >
          {session.status === "completed" ? "Completed" : "Active"}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-foreground">
          {topic?.name ?? session.topic}
        </p>
        <p className="text-xs capitalize text-muted-foreground">{session.level}</p>
      </div>

      {messageCount > 0 && (
        <p className="line-clamp-2 text-xs text-muted-foreground leading-relaxed">
          {session.transcript[0]?.text}
        </p>
      )}

      <div className="flex items-center gap-4 border-t border-border pt-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Clock className="h-3 w-3" />
          {formatDuration(session.durationSeconds)}
        </span>
        <span className="flex items-center gap-1">
          <MessageSquare className="h-3 w-3" />
          {messageCount} messages
        </span>
        <span className="ml-auto">{formatDate(session.createdAt)}</span>
      </div>
    </button>
  );
}
