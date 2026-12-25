import React from "react";
import { TriviaQuestion } from "@/data/questions";
import { FormattedText } from "@/components/FormattedText";

interface QuestionCardProps {
  question: TriviaQuestion;
  questionNumber: number;
  totalQuestions: number;
  claimedBy: 1 | 2 | null;
  isRevealed: boolean;
  isTransitioning: boolean;
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  claimedBy,
  isRevealed,
  isTransitioning,
}: QuestionCardProps) {
  return (
    <div
      className={`perspective-scene w-full transition-all duration-300 ${
        isTransitioning
          ? "opacity-0 scale-[0.98] translate-y-2"
          : "opacity-100 scale-100 translate-y-0"
      }`}
    >
      <div
        className={`flip-card-inner grid ${isRevealed ? "is-flipped" : ""}`}
      >
        {/* FRONT FACE: QUESTION SIDE */}
        <section
          aria-hidden={isRevealed}
          className={`flip-card-face flip-card-front col-start-1 row-start-1 flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] border bg-white p-6 shadow-[0_20px_50px_-18px_rgba(30,41,59,0.16)] sm:min-h-[340px] sm:p-10 ${
            isRevealed ? "pointer-events-none" : ""
          } ${
            claimedBy === 1
              ? "border-blue-300 ring-4 ring-blue-100"
              : claimedBy === 2
                ? "border-purple-300 ring-4 ring-purple-100"
                : "border-slate-200/90"
          }`}
        >
          {/* Top Accent Bar */}
          <div className=" -mx-6 -mt-6 mb-6 h-2 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-400 sm:-mx-10 sm:-mt-10 sm:mb-8" />

          {/* Meta Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
              {question.topic}
            </div>
            <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-bold tracking-wider text-slate-500">
              #{String(questionNumber).padStart(2, "0")} / {totalQuestions}
            </span>
          </div>

          {/* Question Text */}
          <div className="my-auto py-6 text-center sm:py-8">
            <h2 className="font-display text-2xl font-bold leading-snug tracking-tight text-slate-900 sm:text-3xl md:text-[2.1rem] md:leading-[1.3]">
              <FormattedText text={question.question} />
            </h2>
          </div>

          {/* Card Footer Status */}
          <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-400 sm:text-sm">
            <span className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full ${
                  claimedBy === 1
                    ? "bg-blue-600"
                    : claimedBy === 2
                      ? "bg-purple-600"
                      : "bg-slate-300"
                }`}
              />
              {claimedBy
                ? `Claimed by Player ${claimedBy} — Click REVEAL ANSWER below`
                : "Read carefully and hit your buzzer to claim!"}
            </span>
            <span className="hidden text-xs uppercase tracking-wider text-slate-300 sm:inline">
              Arduino Challenge
            </span>
          </div>
        </section>

        {/* BACK FACE: ANSWER SIDE (Visually distinct) */}
        <section
          aria-hidden={!isRevealed}
          className={`flip-card-face flip-card-back col-start-1 row-start-1 flex min-h-[300px] flex-col justify-between overflow-hidden rounded-[28px] border-2 border-indigo-200 bg-gradient-to-br from-indigo-50/95 via-white to-orange-50/80 p-6 shadow-[0_24px_60px_-18px_rgba(79,70,229,0.22)] sm:min-h-[340px] sm:p-10 ${
            !isRevealed ? "pointer-events-none" : ""
          }`}
        >
          {/* Top Accent Bar */}
          <div className="-mx-6 -mt-6 mb-6 flex items-center justify-between bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 px-6 py-3 text-white sm:-mx-10 sm:-mt-10 sm:mb-7 sm:px-10">
            <div className="flex items-center gap-2">
              <svg
                className="h-5 w-5 text-orange-200"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6L9 17l-5-5" />
              </svg>
              <span className="font-display text-xs font-extrabold uppercase tracking-widest sm:text-sm">
                Official Answer
              </span>
            </div>

            {claimedBy && (
              <span
                className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                  claimedBy === 1
                    ? "bg-blue-950/35 text-blue-50"
                    : "bg-purple-950/35 text-purple-50"
                }`}
              >
                Claimed by Player {claimedBy}
              </span>
            )}
          </div>

          {/* Correct Answer Prominent Display */}
          <div className="my-auto space-y-5">
            <div className="rounded-2xl border border-indigo-200/80 bg-white/95 p-5 shadow-sm sm:p-6">
              <div className="mb-2 flex items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 ring-1 ring-emerald-200">
                  Correct Answer
                </span>
              </div>
              <p className="font-display text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
                <FormattedText text={question.correctAnswer} />
              </p>
            </div>

            {/* Explanation */}
            <div className="flex items-start gap-3 rounded-2xl border border-orange-200/80 bg-orange-50/70 p-4 sm:p-5">
              <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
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
                  <path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.7.5 1 1.2 1 2h6c0-.8.3-1.5 1-2A7 7 0 0012 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-orange-700">
                  Explanation
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-700 sm:text-base">
                  <FormattedText text={question.explanation} />
                </p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-5 flex items-center justify-between border-t border-indigo-100 pt-3.5 text-xs font-semibold text-indigo-500">
            <span>Topic: {question.topic}</span>
            <span>
              Question {questionNumber} of {totalQuestions}
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
