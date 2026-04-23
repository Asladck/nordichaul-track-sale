// ─── Request shapes ──────────────────────────────────────────────────────────

export type AIMode = "chat" | "explain-specs";

export interface AIChatRequest {
  mode: "chat";
  messages: ChatMessage[];
}

export interface AIExplainRequest {
  mode: "explain-specs";
  truckName: string;
  truckDescription: string;
  specs: Array<{ label: string; value: string }>;
  features: Array<{ title: string; description: string }>;
}

export type AIRequest = AIChatRequest | AIExplainRequest;

// ─── Response shape ───────────────────────────────────────────────────────────

export interface AIResponse {
  text: string;
  error?: string;
}

// ─── Chat message ─────────────────────────────────────────────────────────────

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
  id: string;
}

// ─── Gemini REST API shapes (internal, used in route.ts) ─────────────────────

export interface GeminiPart {
  text: string;
}

export interface GeminiContent {
  role: "user" | "model";
  parts: GeminiPart[];
}

export interface GeminiRequest {
  system_instruction?: { parts: GeminiPart[] };
  contents: GeminiContent[];
  generationConfig?: {
    temperature?: number;
    maxOutputTokens?: number;
  };
}

export interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: GeminiPart[];
      role: string;
    };
    finishReason: string;
  }>;
  error?: {
    code: number;
    message: string;
    status: string;
  };
}
