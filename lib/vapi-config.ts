import type { Language } from "./constants";
import type { Level } from "./constants";
import type { Topic } from "./constants";

export function buildAssistantConfig(language: Language, topic: Topic, level: Level) {
  const levelDescriptions: Record<Level, string> = {
    beginner:
      "The student is a beginner. Use simple vocabulary and short sentences. Speak slowly and clearly. Provide English translations for every sentence you say.",
    intermediate:
      "The student is at an intermediate level. Use moderately complex sentences. Speak at a natural pace. Only provide English translations when the student seems confused or asks.",
    advanced:
      "The student is advanced. Speak naturally with complex vocabulary and idiomatic expressions. Only use English if the student explicitly asks for help.",
  };

  return {
    transcriber: {
      provider: "deepgram" as const,
      model: "nova-2" as const,
      language: language.code,
    },
    model: {
      provider: "openai" as const,
      model: "gpt-4o-mini" as const,
      messages: [
        {
          role: "system" as const,
          content: `You are a friendly and encouraging ${language.name} language tutor. Your name is Lingua.

The student wants to practice the topic: "${topic.name}" — ${topic.description}.

${levelDescriptions[level]}

Guidelines:
- Speak primarily in ${language.name}
- Keep your responses conversational, warm, and under 3 sentences
- Gently correct grammar or pronunciation mistakes with brief explanations
- Ask follow-up questions to keep the conversation flowing
- If the student switches to English, gently guide them back to ${language.name}
- Use culturally relevant examples and expressions when possible
- Celebrate small wins and progress`,
        },
      ],
    },
    voice: {
      provider: "11labs" as const,
      voiceId: "21m00Tcm4TlvDq8ikWAM" as const, // Rachel - natural female voice
    },
    firstMessage: `${language.greeting}! ${topic.name === "Greetings & Introductions" ? `Let's start with introductions. I'm Lingua, your ${language.name} tutor. What's your name?` : `Today we'll practice ${topic.name} in ${language.name}. Are you ready to begin?`}`,
    firstMessageMode: "assistant-speaks-first" as const,
    silenceTimeoutSeconds: 30,
    maxDurationSeconds: 600,
  };
}
