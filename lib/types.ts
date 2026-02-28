export interface TranscriptMessage {
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface Session {
  _id: string;
  anonymousId: string;
  language: string;
  topic: string;
  level: string;
  transcript: TranscriptMessage[];
  status: "active" | "completed";
  createdAt: string;
  updatedAt: string;
  durationSeconds: number | null;
}

export interface CreateSessionPayload {
  anonymousId: string;
  language: string;
  topic: string;
  level: string;
}

export interface UpdateSessionPayload {
  transcript?: TranscriptMessage[];
  status?: "active" | "completed";
  durationSeconds?: number | null;
}
