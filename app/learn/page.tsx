"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LanguagePicker } from "@/components/language-picker";
import { TopicPicker } from "@/components/topic-picker";
import { LEVELS, type Language, type Topic, type Level } from "@/lib/constants";
import { cn } from "@/lib/utils";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";

export default function LearnPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);

  const canProceed =
    (step === 1 && selectedLanguage) ||
    (step === 2 && selectedTopic) ||
    (step === 3 && selectedLevel);

  function handleNext() {
    if (step < 3) {
      setStep(step + 1);
    } else if (selectedLanguage && selectedTopic && selectedLevel) {
      const params = new URLSearchParams({
        lang: selectedLanguage.id,
        topic: selectedTopic.id,
        level: selectedLevel,
      });
      router.push(`/learn/session?${params.toString()}`);
    }
  }

  function handleBack() {
    if (step > 1) {
      setStep(step - 1);
    }
  }

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8 px-4 py-10">
      {/* Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
          Start a Conversation
        </h1>
        <p className="text-muted-foreground">
          Choose your language, topic, and level to begin a voice session with your AI tutor.
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center gap-3">
        {[
          { num: 1, label: "Language" },
          { num: 2, label: "Topic" },
          { num: 3, label: "Level" },
        ].map((s, i) => (
          <div key={s.num} className="flex items-center gap-3">
            <button
              onClick={() => {
                if (s.num < step) setStep(s.num);
              }}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold transition-all",
                step === s.num
                  ? "bg-primary text-primary-foreground"
                  : step > s.num
                    ? "bg-success/20 text-success"
                    : "bg-secondary text-muted-foreground"
              )}
            >
              {step > s.num ? <Check className="h-3.5 w-3.5" /> : s.num}
            </button>
            <span
              className={cn(
                "hidden text-sm font-medium sm:inline",
                step === s.num ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {s.label}
            </span>
            {i < 2 && (
              <div
                className={cn(
                  "h-px w-8 sm:w-12",
                  step > s.num ? "bg-success/40" : "bg-border"
                )}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <div className="min-h-[320px]">
        {step === 1 && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-foreground">Select a Language</h2>
            <LanguagePicker selected={selectedLanguage} onSelect={setSelectedLanguage} />
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-foreground">
              Choose a Topic
              {selectedLanguage && (
                <span className="ml-2 text-sm font-normal text-muted-foreground">
                  for {selectedLanguage.name} {selectedLanguage.flag}
                </span>
              )}
            </h2>
            <TopicPicker selected={selectedTopic} onSelect={setSelectedTopic} />
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-4">
            <h2 className="text-lg font-semibold text-foreground">Pick Your Level</h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {LEVELS.map((level) => {
                const isSelected = selectedLevel === level.id;
                return (
                  <button
                    key={level.id}
                    onClick={() => setSelectedLevel(level.id)}
                    className={cn(
                      "flex flex-col gap-2 rounded-xl border p-5 text-left transition-all hover:border-primary/50 hover:bg-primary/5",
                      isSelected
                        ? "border-primary bg-primary/10 shadow-sm shadow-primary/10"
                        : "border-border bg-card"
                    )}
                  >
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        isSelected ? "text-primary" : "text-foreground"
                      )}
                    >
                      {level.name}
                    </span>
                    <span className="text-xs text-muted-foreground leading-relaxed">
                      {level.description}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Summary */}
            {selectedLanguage && selectedTopic && selectedLevel && (
              <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
                <p className="text-sm text-muted-foreground">Session summary:</p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {selectedLanguage.flag} {selectedLanguage.name} &middot;{" "}
                  {selectedTopic.name} &middot;{" "}
                  <span className="capitalize">{selectedLevel}</span>
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleBack}
          disabled={step === 1}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl border border-border px-5 py-2.5 text-sm font-medium transition-all",
            step === 1
              ? "cursor-not-allowed opacity-40"
              : "text-foreground hover:bg-secondary"
          )}
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <button
          onClick={handleNext}
          disabled={!canProceed}
          className={cn(
            "inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold transition-all",
            canProceed
              ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
              : "cursor-not-allowed bg-secondary text-muted-foreground"
          )}
        >
          {step === 3 ? "Start Conversation" : "Continue"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
