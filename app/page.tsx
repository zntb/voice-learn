"use client";

import Link from "next/link";
import { HeroOrb } from "@/components/hero-orb";
import { LANGUAGES } from "@/lib/constants";
import { ArrowRight, Mic, Globe, BarChart3 } from "lucide-react";

const FEATURES = [
  {
    icon: Mic,
    title: "Real-time Voice",
    description:
      "Have natural voice conversations with an AI tutor that listens, understands, and responds in real-time.",
  },
  {
    icon: Globe,
    title: "8 Languages",
    description:
      "Practice Spanish, French, Japanese, German, Italian, Portuguese, Mandarin, or Korean.",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    description:
      "Review past sessions with full transcripts. Watch your fluency improve over time.",
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center gap-8 px-4 pb-20 pt-16 md:pt-24">
        {/* Background decorative elements */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-6 text-center">
          <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
            </span>
            <span className="text-xs font-medium text-muted-foreground">
              AI-Powered Voice Learning
            </span>
          </div>

          <h1 className="max-w-3xl text-balance text-4xl font-bold tracking-tight text-foreground md:text-6xl">
            Master Languages{" "}
            <span className="text-primary">Through Voice</span>
          </h1>

          <p className="max-w-xl text-pretty text-base text-muted-foreground leading-relaxed md:text-lg">
            Practice real conversations with an AI tutor that listens, speaks,
            and adapts to your level. No textbooks, no memorization — just
            natural voice practice.
          </p>

          <div className="flex items-center gap-3">
            <Link
              href="/learn"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
            >
              Start Learning
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/history"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-secondary/50 px-6 py-3 text-sm font-medium text-foreground transition-all hover:bg-secondary"
            >
              View History
            </Link>
          </div>
        </div>

        {/* Hero Orb */}
        <div className="relative z-10 mt-4 md:mt-8">
          <HeroOrb />
        </div>
      </section>

      {/* Languages Bar */}
      <section className="border-y border-border bg-card/50 px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <p className="mb-4 text-center text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Languages Available
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {LANGUAGES.map((lang) => (
              <div
                key={lang.id}
                className="flex items-center gap-2 rounded-lg bg-secondary/50 px-3 py-2"
              >
                <span className="text-lg" role="img" aria-label={lang.name}>
                  {lang.flag}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {lang.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <div className="mb-12 flex flex-col items-center gap-3 text-center">
            <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              Everything You Need to Become Fluent
            </h2>
            <p className="max-w-lg text-pretty text-muted-foreground">
              Our AI-powered voice platform makes language learning feel like a
              real conversation, not a classroom exercise.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:bg-primary/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-3xl rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-accent/5 p-8 text-center md:p-12">
          <h2 className="mb-3 text-balance text-2xl font-bold text-foreground md:text-3xl">
            Ready to Start Speaking?
          </h2>
          <p className="mb-6 text-muted-foreground">
            Pick a language, choose a topic, and start a voice conversation in
            under 30 seconds.
          </p>
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
          >
            Start Your First Lesson
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <p className="text-xs text-muted-foreground">
            VoiceLearn - AI Voice Language Learning
          </p>
          <p className="text-xs text-muted-foreground">
            Powered by Vapi & OpenAI
          </p>
        </div>
      </footer>
    </div>
  );
}
