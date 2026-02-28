"use client";

import { LANGUAGES, type Language } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface LanguagePickerProps {
  selected: Language | null;
  onSelect: (language: Language) => void;
}

export function LanguagePicker({ selected, onSelect }: LanguagePickerProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {LANGUAGES.map((lang) => {
        const isSelected = selected?.id === lang.id;
        return (
          <button
            key={lang.id}
            onClick={() => onSelect(lang)}
            className={cn(
              "group flex flex-col items-center gap-2 rounded-xl border p-4 transition-all hover:border-primary/50 hover:bg-primary/5",
              isSelected
                ? "border-primary bg-primary/10 shadow-sm shadow-primary/10"
                : "border-border bg-card"
            )}
          >
            <span className="text-3xl" role="img" aria-label={`${lang.name} flag`}>
              {lang.flag}
            </span>
            <span
              className={cn(
                "text-sm font-medium",
                isSelected ? "text-primary" : "text-foreground"
              )}
            >
              {lang.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
