export interface Language {
  id: string;
  name: string;
  flag: string;
  code: string; // BCP-47 language code for Deepgram
  greeting: string;
}

export interface Topic {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
}

export type Level = "beginner" | "intermediate" | "advanced";

export const LANGUAGES: Language[] = [
  { id: "spanish", name: "Spanish", flag: "🇪🇸", code: "es", greeting: "Hola, vamos a practicar" },
  { id: "french", name: "French", flag: "🇫🇷", code: "fr", greeting: "Bonjour, pratiquons ensemble" },
  { id: "japanese", name: "Japanese", flag: "🇯🇵", code: "ja", greeting: "こんにちは、一緒に練習しましょう" },
  { id: "german", name: "German", flag: "🇩🇪", code: "de", greeting: "Hallo, lass uns üben" },
  { id: "italian", name: "Italian", flag: "🇮🇹", code: "it", greeting: "Ciao, pratichiamo insieme" },
  { id: "portuguese", name: "Portuguese", flag: "🇧🇷", code: "pt", greeting: "Olá, vamos praticar" },
  { id: "mandarin", name: "Mandarin", flag: "🇨🇳", code: "zh", greeting: "你好，我们一起练习吧" },
  { id: "korean", name: "Korean", flag: "🇰🇷", code: "ko", greeting: "안녕하세요, 같이 연습합시다" },
];

export const TOPICS: Topic[] = [
  { id: "greetings", name: "Greetings & Introductions", description: "Learn to introduce yourself and greet others naturally", icon: "HandMetal" },
  { id: "travel", name: "Travel & Directions", description: "Navigate new places and ask for directions", icon: "Plane" },
  { id: "food", name: "Food & Dining", description: "Order meals and discuss cuisine confidently", icon: "UtensilsCrossed" },
  { id: "shopping", name: "Shopping", description: "Bargain, ask about products, and make purchases", icon: "ShoppingBag" },
  { id: "daily", name: "Daily Routines", description: "Talk about your day-to-day activities fluently", icon: "Sun" },
  { id: "weather", name: "Weather & Seasons", description: "Discuss weather conditions and seasonal activities", icon: "CloudSun" },
  { id: "family", name: "Family & Relationships", description: "Describe your family and talk about relationships", icon: "Heart" },
  { id: "work", name: "Work & Business", description: "Communicate professionally in workplace scenarios", icon: "Briefcase" },
];

export const LEVELS: { id: Level; name: string; description: string }[] = [
  { id: "beginner", name: "Beginner", description: "Simple vocabulary and slow-paced conversations" },
  { id: "intermediate", name: "Intermediate", description: "Natural speed with moderate complexity" },
  { id: "advanced", name: "Advanced", description: "Complex topics with native-like fluency" },
];

export function getLanguageById(id: string): Language | undefined {
  return LANGUAGES.find((l) => l.id === id);
}

export function getTopicById(id: string): Topic | undefined {
  return TOPICS.find((t) => t.id === id);
}
