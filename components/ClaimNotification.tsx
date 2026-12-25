import React from "react";

interface ClaimNotificationProps {
  claimedBy: 1 | 2 | null;
  isRevealed: boolean;
}

export function ClaimNotification({
  claimedBy,
  isRevealed,
}: ClaimNotificationProps) {
  if (!claimedBy) {
    return (
      <div
        className="flex min-h-[56px] items-center justify-center"
        aria-live="polite"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-slate-200/90 bg-white/85 px-5 py-2.5 text-sm font-semibold text-slate-600 shadow-sm backdrop-blur-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-orange-500" />
          </span>
          <span>
            Buzzers Ready — First player to click claims the answer!
          </span>
        </div>
      </div>
    );
  }

  const isPlayer1 = claimedBy === 1;

  return (
    <div
      className="flex min-h-[56px] items-center justify-center"
      aria-live="assertive"
    >
      <div
        key={`claim-banner-${claimedBy}`}
        className={`animate-claim-pop inline-flex items-center gap-3 rounded-full border-2 px-6 py-2.5 shadow-lg ${
          isPlayer1
            ? "border-blue-300 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/25"
            : "border-purple-300 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-purple-500/25"
        }`}
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
          <svg
            className="h-4 w-4 text-orange-200"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M13 2L4.09 12.69A1 1 0 004.85 14.3H11l-1 7.7 8.91-10.69a1 1 0 00-.76-1.61H12L13 2z" />
          </svg>
        </span>
        <span className="font-display text-sm font-extrabold tracking-wide sm:text-base">
          PLAYER {claimedBy} GETS TO ANSWER!
        </span>
        <span className="hidden rounded-full bg-orange-400/90 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-slate-950 sm:inline-block">
          {isRevealed ? "Answered" : "Locked In"}
        </span>
      </div>
    </div>
  );
}
