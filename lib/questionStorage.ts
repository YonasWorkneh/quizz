"use client";

import { useSyncExternalStore } from "react";
import { arduinoQuestions, TriviaQuestion } from "@/data/questions";

const STORAGE_KEY = "arduino_trivia_questions_v1";
const UPDATE_EVENT = "arduino-trivia-questions-updated";

let cachedRaw: string | null = null;
let cachedParsed: TriviaQuestion[] = arduinoQuestions;

function isValidQuestion(item: unknown): item is TriviaQuestion {
  if (!item || typeof item !== "object") return false;
  const q = item as Record<string, unknown>;
  return (
    typeof q.id === "number" &&
    typeof q.topic === "string" &&
    typeof q.question === "string" &&
    q.question.trim().length > 0 &&
    typeof q.correctAnswer === "string" &&
    q.correctAnswer.trim().length > 0 &&
    typeof q.explanation === "string"
  );
}

export function isValidQuestionArray(value: unknown): value is TriviaQuestion[] {
  return Array.isArray(value) && value.length > 0 && value.every(isValidQuestion);
}

export function getStoredQuestionsSnapshot(): TriviaQuestion[] {
  if (typeof window === "undefined") {
    return arduinoQuestions;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedParsed = arduinoQuestions;
      return arduinoQuestions;
    }

    if (raw === cachedRaw) {
      return cachedParsed;
    }

    const parsed: unknown = JSON.parse(raw);
    if (isValidQuestionArray(parsed)) {
      cachedRaw = raw;
      cachedParsed = parsed;
      return cachedParsed;
    }
  } catch {
    // Fallback cleanly to default questions if storage is unavailable or corrupted
  }

  return arduinoQuestions;
}

export function getServerQuestionsSnapshot(): TriviaQuestion[] {
  return arduinoQuestions;
}

export function subscribeToQuestions(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }

  const handleStorage = (event: StorageEvent) => {
    if (event.key === null || event.key === STORAGE_KEY) {
      callback();
    }
  };

  const handleCustomUpdate = () => {
    callback();
  };

  window.addEventListener("storage", handleStorage);
  window.addEventListener(UPDATE_EVENT, handleCustomUpdate);

  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(UPDATE_EVENT, handleCustomUpdate);
  };
}

export function saveStoredQuestions(questions: TriviaQuestion[]): void {
  if (typeof window === "undefined") return;

  const normalized: TriviaQuestion[] = questions.map((q, index) => ({
    id: index + 1,
    topic: q.topic.trim() || "General",
    question: q.question.trim(),
    options:
      Array.isArray(q.options) && q.options.length > 0
        ? [q.correctAnswer.trim(), ...q.options.slice(1)]
        : [q.correctAnswer.trim()],
    correctAnswer: q.correctAnswer.trim(),
    explanation: q.explanation.trim(),
  }));

  const serialized = JSON.stringify(normalized);
  window.localStorage.setItem(STORAGE_KEY, serialized);
  cachedRaw = serialized;
  cachedParsed = normalized;
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function resetStoredQuestions(): void {
  if (typeof window === "undefined") return;

  window.localStorage.removeItem(STORAGE_KEY);
  cachedRaw = null;
  cachedParsed = arduinoQuestions;
  window.dispatchEvent(new Event(UPDATE_EVENT));
}

export function useTriviaQuestions(): {
  questions: TriviaQuestion[];
  isCustomized: boolean;
} {
  const questions = useSyncExternalStore(
    subscribeToQuestions,
    getStoredQuestionsSnapshot,
    getServerQuestionsSnapshot
  );

  return {
    questions,
    isCustomized: questions !== arduinoQuestions,
  };
}
