"use client";

import { TOPICS, type Topic } from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  HandMetal,
  Plane,
  UtensilsCrossed,
  ShoppingBag,
  Sun,
  CloudSun,
  Heart,
  Briefcase,
} from "lucide-react";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  HandMetal,
  Plane,
  UtensilsCrossed,
  ShoppingBag,
  Sun,
  CloudSun,
  Heart,
  Briefcase,
};

interface TopicPickerProps {
  selected: Topic | null;
  onSelect: (topic: Topic) => void;
}

export function TopicPicker({ selected, onSelect }: TopicPickerProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {TOPICS.map((topic) => {
        const isSelected = selected?.id === topic.id;
        const Icon = ICON_MAP[topic.icon];

        return (
          <button
            key={topic.id}
            onClick={() => onSelect(topic)}
            className={cn(
              "group flex items-start gap-3 rounded-xl border p-4 text-left transition-all hover:border-primary/50 hover:bg-primary/5",
              isSelected
                ? "border-primary bg-primary/10 shadow-sm shadow-primary/10"
                : "border-border bg-card"
            )}
          >
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                isSelected ? "bg-primary/20" : "bg-secondary"
              )}
            >
              {Icon && (
                <Icon
                  className={cn(
                    "h-5 w-5",
                    isSelected ? "text-primary" : "text-muted-foreground"
                  )}
                />
              )}
            </div>
            <div className="flex flex-col gap-0.5">
              <span
                className={cn(
                  "text-sm font-medium",
                  isSelected ? "text-primary" : "text-foreground"
                )}
              >
                {topic.name}
              </span>
              <span className="text-xs text-muted-foreground leading-relaxed">
                {topic.description}
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
