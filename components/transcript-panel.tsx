"use client";

import { useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import type { TranscriptMessage } from "@/lib/types";
import { User, Bot } from "lucide-react";

interface TranscriptPanelProps {
  messages: TranscriptMessage[];
  className?: string;
}

export function TranscriptPanel({ messages, className }: TranscriptPanelProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className={cn("flex flex-col items-center justify-center gap-2 py-8", className)}>
        <Bot className="h-8 w-8 text-muted-foreground/40" />
        <p className="text-sm text-muted-foreground">
          Conversation will appear here...
        </p>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-3 overflow-y-auto p-4", className)}>
      {messages.map((msg, i) => {
        const isUser = msg.role === "user";
        return (
          <div
            key={i}
            className={cn(
              "flex gap-2.5",
              isUser ? "flex-row-reverse" : "flex-row"
            )}
          >
            <div
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
                isUser ? "bg-success/15" : "bg-primary/15"
              )}
            >
              {isUser ? (
                <User className="h-3.5 w-3.5 text-success" />
              ) : (
                <Bot className="h-3.5 w-3.5 text-primary" />
              )}
            </div>
            <div
              className={cn(
                "max-w-[80%] rounded-2xl px-4 py-2.5",
                isUser
                  ? "rounded-br-md bg-success/10 text-foreground"
                  : "rounded-bl-md bg-secondary text-foreground"
              )}
            >
              <p className="text-sm leading-relaxed">{msg.text}</p>
            </div>
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}
