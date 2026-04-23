import { useState, useCallback } from "react";
import type { AIRequest, AIResponse } from "@/lib/ai-types";

interface UseAIState {
  loading: boolean;
  error: string | null;
}

interface UseAIReturn extends UseAIState {
  ask: (request: AIRequest) => Promise<string | null>;
  clearError: () => void;
}

export function useAI(): UseAIReturn {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const ask = useCallback(async (request: AIRequest): Promise<string | null> => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(request),
      });

      const data: AIResponse = await res.json();

      if (data.error) {
        setError(data.error);
        return null;
      }

      return data.text;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Network error — please try again";
      setError(msg);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { loading, error, ask, clearError };
}
