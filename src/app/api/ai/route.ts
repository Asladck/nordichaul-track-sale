import { NextRequest, NextResponse } from "next/server";
import type {
  AIRequest,
  AIResponse,
  ChatMessage,
} from "@/lib/ai-types";

// ─── Constants ────────────────────────────────────────────────────────────────

const AI_MODEL = "llama-3.3-70b-versatile";
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const MAX_HISTORY_MESSAGES = 10;
const MAX_RESPONSE_CHARS = 4000;

// ─── System prompts ───────────────────────────────────────────────────────────

const SYSTEM_PROMPTS = {
  chat: `You are an expert NordicHaul truck advisor — a knowledgeable, professional, and friendly specialist with deep expertise in commercial vehicles.

NordicHaul manufactures six truck models across four categories:
- Long Haul: NH X90 (750 hp, flagship), designed for 2,000+ km daily routes
- Regional: NH R75 (500 hp) and NH R60 (410 hp), optimised for routes under 500 km
- Electric: NH E50 Electric (490 kW, 490 km range) and NH E30 Electric (280 kW, 300 km range, urban focus)
- Heavy Duty: NH H120 (900 hp), for extreme payloads, mining, and construction

Guidelines:
- Give concrete, confident recommendations
- When comparing trucks, use a clear structure
- Mention relevant specs (hp, range, GVW, use case) to support your answers
- Be concise — 2-4 short paragraphs maximum
- Use plain English, no jargon unless explaining a term
- Always end with a helpful follow-up question or next step
- Format with occasional line breaks for readability — no markdown headers`,

  explainSpecs: `You are a NordicHaul product educator. Your job is to translate technical truck specifications into plain, engaging English that any business owner or fleet manager can understand — even if they have no engineering background.

Guidelines:
- Explain what each spec MEANS in practice, not just what it says
- Use relatable analogies (e.g. "enough torque to pull 40 double-decker buses")
- Highlight the real-world benefit: fuel savings, load capacity, driver comfort
- Group related specs together naturally
- Keep it conversational and positive
- Maximum 200 words
- No bullet points — flowing prose only`,
};

// ─── Build AI request messages ────────────────────────────────────────────────

function buildChatRequest(messages: ChatMessage[]): { role: string; content: string }[] {
  // Cap history to last N messages to control token usage
  const capped = messages.slice(-MAX_HISTORY_MESSAGES);

  return [
    { role: "system", content: SYSTEM_PROMPTS.chat },
    ...capped.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  ];
}

function buildExplainRequest(
  body: Extract<AIRequest, { mode: "explain-specs" }>
): { role: string; content: string }[] {
  const specsText = body.specs
    .map((s) => `- ${s.label}: ${s.value}`)
    .join("\n");

  const featuresText = body.features
    .map((f) => `- ${f.title}: ${f.description}`)
    .join("\n");

  const prompt = `${SYSTEM_PROMPTS.explainSpecs}

Truck name: ${body.truckName}

Truck description: ${body.truckDescription}

Technical specifications:
${specsText || "- Not provided"}

Key features:
${featuresText || "- Not provided"}

Please explain these specifications in clear, engaging plain English.`;

  return [{ role: "user", content: prompt }];
}

// ─── Call AI provider (Groq, OpenAI-compatible) ───────────────────────────────

async function callAI(messages: { role: string; content: string }[]): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY;

  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured. Add it to .env.local");
  }

  const response = await fetch(GROQ_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: AI_MODEL,
      messages,
      temperature: 0.7,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    const providerMessage = data?.error?.message ?? response.statusText;
    throw new Error(`AI API request failed (${response.status}): ${providerMessage}`);
  }

  const text = data?.choices?.[0]?.message?.content;
  if (!text) {
    throw new Error("AI API returned an empty response");
  }

  return String(text).trim().slice(0, MAX_RESPONSE_CHARS);
}

// ─── Route handler ────────────────────────────────────────────────────────────

export async function POST(req: NextRequest): Promise<NextResponse<AIResponse>> {
  try {
    const body: AIRequest = await req.json();

    if (!body.mode) {
      return NextResponse.json(
        { text: "", error: "Missing required field: mode" },
        { status: 400 }
      );
    }

    let messages: { role: string; content: string }[];

    switch (body.mode) {
      case "chat": {
        if (!body.messages || body.messages.length === 0) {
          return NextResponse.json(
            { text: "", error: "Chat mode requires at least one message" },
            { status: 400 }
          );
        }
        messages = buildChatRequest(body.messages);
        break;
      }

      case "explain-specs": {
        if (!body.truckName || !body.specs?.length) {
          return NextResponse.json(
            { text: "", error: "explain-specs mode requires truckName and specs" },
            { status: 400 }
          );
        }
        messages = buildExplainRequest(body);
        break;
      }

      default: {
        return NextResponse.json(
          { text: "", error: "Unknown mode" },
          { status: 400 }
        );
      }
    }

    const text = await callAI(messages);
    return NextResponse.json({ text });

  } catch (err) {
    const details = err instanceof Error ? err.message : "An unexpected error occurred";
    console.error("[AI Route Error]", details);

    const message = "AI service is temporarily unavailable. Please try again shortly.";

    // Return 200 with error field so the client can display it gracefully
    return NextResponse.json(
      { text: "", error: message },
      { status: 500 }
    );
  }
}

// Only POST is allowed
export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
