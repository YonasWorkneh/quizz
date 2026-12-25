import React from "react";

interface ActionBarProps {
  claimedBy: 1 | 2 | null;
  isRevealed: boolean;
  isLastQuestion: boolean;
  isTransitioning: boolean;
  onReveal: () => void;
  onNext: () => void;
}

export function ActionBar({
  claimedBy,
  isRevealed,
  isLastQuestion,
  isTransitioning,
  onReveal,
  onNext,
}: ActionBarProps) {
  // Prevent revealing before a player claims, and prevent advancing before reveal
  if (claimedBy === null) {
    return (
      <div className="flex min-h-[60px] items-center justify-center">
        <p className="text-center text-xs font-medium text-slate-400 sm:text-sm">
          Waiting for Player 1 or Player 2 to claim the question before revealing
          the answer.
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-[60px] items-center justify-center">
      {!isRevealed ? (
        <button
          type="button"
          onClick={onReveal}
          disabled={isTransitioning}
          className="animate-claim-pop group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-500 px-8 py-4 font-display text-base font-extrabold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(249,115,22,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-10px_rgba(249,115,22,0.65)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 cursor-pointer disabled:opacity-60 sm:px-10 sm:text-lg"
        >
          <svg
            className="h-5 w-5 transition-transform duration-300 group-hover:rotate-180"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a9 9 0 00-9-9 9.75 9.75 0 00-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
            <path d="M3 12a9 9 0 009 9 9.75 9.75 0 006.74-2.74L21 16" />
            <path d="M16 16h5v5" />
          </svg>
          <span>REVEAL ANSWER</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          disabled={isTransitioning}
          aria-label={
            isLastQuestion
              ? "Next question — finish challenge and view results"
              : "Go to next question"
          }
          className="animate-claim-pop group inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 px-8 py-4 font-display text-base font-extrabold tracking-wide text-white shadow-[0_14px_30px_-10px_rgba(79,70,229,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-10px_rgba(79,70,229,0.6)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 cursor-pointer disabled:opacity-60 sm:px-10 sm:text-lg"
        >
          <span>NEXT QUESTION</span>
          <svg
            className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="M13 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}
