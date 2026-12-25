"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { TriviaQuestion } from "@/data/questions";
import {
  resetStoredQuestions,
  saveStoredQuestions,
  useTriviaQuestions,
} from "@/lib/questionStorage";
import { FormattedText } from "@/components/FormattedText";

export function AdminQuestionEditor() {
  const { questions: storedQuestions, isCustomized } = useTriviaQuestions();

  // null means no unsaved local edits; displays storedQuestions directly (SSR & hydration safe)
  const [edits, setEdits] = useState<TriviaQuestion[] | null>(null);
  const [expandedIds, setExpandedIds] = useState<number[]>([1]);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const draftQuestions = edits ?? storedQuestions;
  const hasUnsavedChanges = edits !== null;

  const updateQuestionField = (
    index: number,
    field: "topic" | "question" | "correctAnswer" | "explanation",
    value: string
  ) => {
    setStatusMessage(null);
    setConfirmReset(false);
    setEdits((prev) => {
      const base = prev ?? storedQuestions;
      return base.map((item, i) =>
        i === index ? { ...item, [field]: value } : item
      );
    });
  };

  const toggleExpand = (id: number) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const expandAll = () => {
    setExpandedIds(draftQuestions.map((q) => q.id));
  };

  const collapseAll = () => {
    setExpandedIds([]);
  };

  const handleAddQuestion = () => {
    setStatusMessage(null);
    setConfirmReset(false);
    const nextId =
      draftQuestions.reduce((max, q) => Math.max(max, q.id), 0) + 1;

    const newQuestion: TriviaQuestion = {
      id: nextId,
      topic: "Custom Topic",
      question: "Enter your new Arduino question here...",
      options: ["Enter the correct answer here"],
      correctAnswer: "Enter the correct answer here",
      explanation: "Add a short beginner-friendly explanation here.",
    };

    setEdits((prev) => [...(prev ?? storedQuestions), newQuestion]);
    setExpandedIds((prev) => [...prev, nextId]);
  };

  const handleDeleteQuestion = (index: number) => {
    if (draftQuestions.length <= 1) return;
    setStatusMessage(null);
    setConfirmReset(false);
    const removedId = draftQuestions[index]?.id;
    setEdits((prev) => {
      const base = prev ?? storedQuestions;
      return base.filter((_, i) => i !== index);
    });
    if (removedId !== undefined) {
      setExpandedIds((prev) => prev.filter((id) => id !== removedId));
    }
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= draftQuestions.length) return;
    setStatusMessage(null);
    setConfirmReset(false);
    setEdits((prev) => {
      const base = [...(prev ?? storedQuestions)];
      const [moved] = base.splice(index, 1);
      base.splice(targetIndex, 0, moved);
      return base;
    });
  };

  const handleSave = () => {
    const invalidIndex = draftQuestions.findIndex(
      (q) => !q.question.trim() || !q.correctAnswer.trim()
    );

    if (invalidIndex !== -1) {
      const badQuestion = draftQuestions[invalidIndex];
      setExpandedIds((prev) =>
        prev.includes(badQuestion.id) ? prev : [...prev, badQuestion.id]
      );
      setStatusMessage({
        type: "error",
        text: `Question #${invalidIndex + 1} needs both a question and a correct answer before saving.`,
      });
      return;
    }

    saveStoredQuestions(draftQuestions);
    setEdits(null);
    setConfirmReset(false);
    setStatusMessage({
      type: "success",
      text: `Saved ${draftQuestions.length} questions! The trivia game will now use your updated set.`,
    });
  };

  const handleDiscardEdits = () => {
    setEdits(null);
    setStatusMessage(null);
    setConfirmReset(false);
  };

  const handleConfirmReset = () => {
    resetStoredQuestions();
    setEdits(null);
    setConfirmReset(false);
    setExpandedIds([1]);
    setStatusMessage({
      type: "success",
      text: "Restored the default 15 Arduino trivia questions.",
    });
  };

  return (
    <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden bg-[#f5f7fb]">
      {/* Subtle Light Background Accents */}
      <div
        className="bg-circuit-dots pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-purple-200/35 blur-3xl"
        aria-hidden="true"
      />

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {/* Header Card */}
        <header className="rounded-3xl border border-slate-200/80 bg-white/95 px-5 py-5 shadow-[0_12px_36px_-16px_rgba(30,41,59,0.12)] backdrop-blur-md sm:px-8 sm:py-6">
          <div className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <Image
              src="/logo.png"
              alt="Memhir Institute & Abreham Wesarah Association"
              width={332}
              height={76}
              priority
              className="h-9 w-auto object-contain sm:h-11"
            />

            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${
                  isCustomized
                    ? "border-purple-200 bg-purple-50 text-purple-700"
                    : "border-blue-200 bg-blue-50 text-blue-700"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    isCustomized ? "bg-purple-500" : "bg-blue-500"
                  }`}
                />
                {isCustomized ? "Custom Questions Active" : "Default 15 Active"}
              </span>

              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-bold text-slate-700 transition-all hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 12H5" />
                  <path d="M12 19l-7-7 7-7" />
                </svg>
                <span>Back to Game</span>
              </Link>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  QUESTION & ANSWER MANAGER
                </h1>
                <span className="rounded-full border border-orange-200 bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-orange-600">
                  /admin
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-slate-500">
                Edit any question, correct answer, or explanation. Wrap code
                like{" "}
                <code className="rounded bg-indigo-50 px-1.5 py-0.5 font-mono text-xs font-semibold text-indigo-700">
                  `setup()`
                </code>{" "}
                in backticks to highlight it.
              </p>
            </div>

            <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {draftQuestions.length}{" "}
              {draftQuestions.length === 1 ? "Question" : "Questions"}
            </div>
          </div>
        </header>

        {/* Action Toolbar */}
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white/90 px-4 py-3.5 shadow-sm sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleAddQuestion}
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700 transition-colors hover:bg-blue-100 cursor-pointer"
            >
              <span>+ Add Question</span>
            </button>

            <button
              type="button"
              onClick={expandAll}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              Expand All
            </button>

            <button
              type="button"
              onClick={collapseAll}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 transition-colors hover:bg-slate-50 cursor-pointer"
            >
              Collapse All
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 transition-colors hover:border-orange-300 hover:bg-orange-50 hover:text-orange-700 cursor-pointer"
              >
                Reset to Defaults
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-3 py-1.5">
                <span className="text-xs font-bold text-orange-800">
                  Restore defaults?
                </span>
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="rounded-lg bg-orange-500 px-2.5 py-1 text-xs font-bold text-white hover:bg-orange-600 cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}

            {hasUnsavedChanges && (
              <button
                type="button"
                onClick={handleDiscardEdits}
                className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Discard
              </button>
            )}

            <button
              type="button"
              onClick={handleSave}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2 font-display text-sm font-extrabold text-white shadow-sm transition-all cursor-pointer ${
                hasUnsavedChanges
                  ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-indigo-500/30 hover:-translate-y-0.5"
                  : "bg-slate-800 hover:bg-slate-900"
              }`}
            >
              <span>
                {hasUnsavedChanges ? "Save Changes" : "Save Questions"}
              </span>
            </button>
          </div>
        </section>

        {/* Feedback Toast */}
        {statusMessage && (
          <div
            role="status"
            className={`animate-claim-pop flex items-center justify-between gap-3 rounded-2xl border px-5 py-3.5 text-sm font-semibold ${
              statusMessage.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-800"
            }`}
          >
            <span>{statusMessage.text}</span>
            {statusMessage.type === "success" && (
              <Link
                href="/"
                className="shrink-0 rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
              >
                Open Game →
              </Link>
            )}
          </div>
        )}

        {/* Question Cards List */}
        <section className="flex flex-col gap-4 pb-8">
          {draftQuestions.map((item, index) => {
            const isExpanded = expandedIds.includes(item.id);
            return (
              <article
                key={item.id}
                className={`overflow-hidden rounded-3xl border bg-white shadow-[0_10px_28px_-16px_rgba(30,41,59,0.14)] transition-all ${
                  isExpanded
                    ? "border-indigo-200 ring-2 ring-indigo-100/80"
                    : "border-slate-200/90 hover:border-slate-300"
                }`}
              >
                {/* Card Summary Header */}
                <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                  <button
                    type="button"
                    onClick={() => toggleExpand(item.id)}
                    aria-expanded={isExpanded}
                    className="flex flex-1 items-start gap-3.5 text-left cursor-pointer"
                  >
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 font-display text-xs font-extrabold text-white">
                      {index + 1}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-indigo-100 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                          {item.topic || "General"}
                        </span>
                      </div>
                      <h2 className="mt-1.5 truncate font-display text-base font-bold text-slate-900">
                        {item.question || "Untitled question"}
                      </h2>
                      <p className="mt-0.5 truncate text-xs font-medium text-slate-500">
                        Answer: {item.correctAnswer || "No answer set"}
                      </p>
                    </div>
                  </button>

                  {/* Card Controls */}
                  <div className="flex shrink-0 items-center gap-1.5 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={() => handleMove(index, -1)}
                      disabled={index === 0}
                      title="Move up"
                      aria-label={`Move question ${index + 1} up`}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(index, 1)}
                      disabled={index === draftQuestions.length - 1}
                      title="Move down"
                      aria-label={`Move question ${index + 1} down`}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-100 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteQuestion(index)}
                      disabled={draftQuestions.length <= 1}
                      title="Delete question"
                      aria-label={`Delete question ${index + 1}`}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-rose-600 hover:border-rose-200 hover:bg-rose-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleExpand(item.id)}
                      className="ml-1 rounded-xl border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                    >
                      {isExpanded ? "Done" : "Edit"}
                    </button>
                  </div>
                </div>

                {/* Expanded Editor Form */}
                {isExpanded && (
                  <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-5 sm:px-6 sm:py-6">
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <label
                          htmlFor={`topic-${item.id}`}
                          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                        >
                          Topic Tag
                        </label>
                        <input
                          id={`topic-${item.id}`}
                          type="text"
                          value={item.topic}
                          onChange={(e) =>
                            updateQuestionField(index, "topic", e.target.value)
                          }
                          placeholder="e.g., Digital I/O"
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-xs focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`question-${item.id}`}
                          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-600"
                        >
                          Question Text
                        </label>
                        <textarea
                          id={`question-${item.id}`}
                          rows={2}
                          value={item.question}
                          onChange={(e) =>
                            updateQuestionField(
                              index,
                              "question",
                              e.target.value
                            )
                          }
                          placeholder="Enter the question shown to both players..."
                          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-xs focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                        />
                        {item.question.includes("`") && (
                          <div className="mt-1.5 rounded-lg border border-slate-200/70 bg-white px-3 py-2 text-xs text-slate-600">
                            <span className="mr-1.5 font-bold text-slate-400">
                              Preview:
                            </span>
                            <FormattedText text={item.question} />
                          </div>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor={`answer-${item.id}`}
                          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-emerald-700"
                        >
                          Correct Answer
                        </label>
                        <textarea
                          id={`answer-${item.id}`}
                          rows={2}
                          value={item.correctAnswer}
                          onChange={(e) =>
                            updateQuestionField(
                              index,
                              "correctAnswer",
                              e.target.value
                            )
                          }
                          placeholder="Enter the answer revealed when the card flips..."
                          className="w-full rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-xs focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor={`explanation-${item.id}`}
                          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-orange-700"
                        >
                          Explanation
                        </label>
                        <textarea
                          id={`explanation-${item.id}`}
                          rows={2}
                          value={item.explanation}
                          onChange={(e) =>
                            updateQuestionField(
                              index,
                              "explanation",
                              e.target.value
                            )
                          }
                          placeholder="Short explanation displayed underneath the answer..."
                          className="w-full rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-900 shadow-xs focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-100"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </section>
      </main>
    </div>
  );
}
