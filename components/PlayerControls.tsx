import React from "react";

interface PlayerControlsProps {
  claimedBy: 1 | 2 | null;
  isTransitioning: boolean;
  onClaim: (player: 1 | 2) => void;
}

export function PlayerControls({
  claimedBy,
  isTransitioning,
  onClaim,
}: PlayerControlsProps) {
  const isLocked = claimedBy !== null || isTransitioning;

  const p1Won = claimedBy === 1;
  const p2Won = claimedBy === 2;
  const p1DisabledByOpponent = claimedBy === 2;
  const p2DisabledByOpponent = claimedBy === 1;

  return (
    <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
      {/* PLAYER 1 BUTTON */}
      <button
        type="button"
        disabled={isLocked}
        onClick={() => onClaim(1)}
        aria-pressed={p1Won}
        className={`group relative flex items-center justify-between overflow-hidden rounded-3xl border-2 px-6 py-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300 sm:px-7 sm:py-6 ${
          p1Won
            ? "animate-glow-blue scale-[1.015] border-blue-500 bg-gradient-to-br from-blue-600 via-blue-600 to-indigo-600 text-white cursor-default"
            : p1DisabledByOpponent
              ? "border-slate-200 bg-slate-100/80 text-slate-400 opacity-55 cursor-not-allowed grayscale-[30%]"
              : "border-blue-200 bg-white text-slate-900 shadow-[0_12px_30px_-12px_rgba(37,99,235,0.22)] hover:-translate-y-1 hover:border-blue-400 hover:shadow-[0_18px_36px_-12px_rgba(37,99,235,0.34)] active:translate-y-0 active:scale-[0.985] cursor-pointer"
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold transition-transform duration-300 ${
              p1Won
                ? "bg-white/20 text-white"
                : p1DisabledByOpponent
                  ? "bg-slate-200 text-slate-400"
                  : "bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25 group-hover:scale-105"
            }`}
          >
            P1
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span
                className={`font-display text-base font-extrabold tracking-tight sm:text-lg ${
                  p1Won
                    ? "text-white"
                    : p1DisabledByOpponent
                      ? "text-slate-400"
                      : "text-slate-900"
                }`}
              >
                PLAYER 1 – CLAIM ANSWER
              </span>
            </div>
            <p
              className={`mt-0.5 text-xs font-medium sm:text-sm ${
                p1Won
                  ? "text-blue-100"
                  : p1DisabledByOpponent
                    ? "text-slate-400"
                    : "text-slate-500"
              }`}
            >
              {p1Won
                ? "Selected! Answering this question"
                : p1DisabledByOpponent
                  ? "Locked — Player 2 claimed first"
                  : "Click first to buzz in (Key: A)"}
            </p>
          </div>
        </div>

        {/* Status Pill */}
        <div className="ml-3 shrink-0">
          {p1Won ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-400 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-sm">
              Winner
            </span>
          ) : p1DisabledByOpponent ? (
            <span className="inline-flex items-center rounded-full bg-slate-200 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Locked
            </span>
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13 2L4.09 12.69A1 1 0 004.85 14.3H11l-1 7.7 8.91-10.69a1 1 0 00-.76-1.61H12L13 2z" />
              </svg>
            </span>
          )}
        </div>
      </button>

      {/* PLAYER 2 BUTTON */}
      <button
        type="button"
        disabled={isLocked}
        onClick={() => onClaim(2)}
        aria-pressed={p2Won}
        className={`group relative flex items-center justify-between overflow-hidden rounded-3xl border-2 px-6 py-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-300 sm:px-7 sm:py-6 ${
          p2Won
            ? "animate-glow-purple scale-[1.015] border-purple-500 bg-gradient-to-br from-purple-600 via-purple-600 to-fuchsia-600 text-white cursor-default"
            : p2DisabledByOpponent
              ? "border-slate-200 bg-slate-100/80 text-slate-400 opacity-55 cursor-not-allowed grayscale-[30%]"
              : "border-purple-200 bg-white text-slate-900 shadow-[0_12px_30px_-12px_rgba(124,58,237,0.22)] hover:-translate-y-1 hover:border-purple-400 hover:shadow-[0_18px_36px_-12px_rgba(124,58,237,0.34)] active:translate-y-0 active:scale-[0.985] cursor-pointer"
        }`}
      >
        <div className="flex items-center gap-4">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-lg font-extrabold transition-transform duration-300 ${
              p2Won
                ? "bg-white/20 text-white"
                : p2DisabledByOpponent
                  ? "bg-slate-200 text-slate-400"
                  : "bg-gradient-to-br from-purple-600 to-fuchsia-600 text-white shadow-md shadow-purple-500/25 group-hover:scale-105"
            }`}
          >
            P2
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span
                className={`font-display text-base font-extrabold tracking-tight sm:text-lg ${
                  p2Won
                    ? "text-white"
                    : p2DisabledByOpponent
                      ? "text-slate-400"
                      : "text-slate-900"
                }`}
              >
                PLAYER 2 – CLAIM ANSWER
              </span>
            </div>
            <p
              className={`mt-0.5 text-xs font-medium sm:text-sm ${
                p2Won
                  ? "text-purple-100"
                  : p2DisabledByOpponent
                    ? "text-slate-400"
                    : "text-slate-500"
              }`}
            >
              {p2Won
                ? "Selected! Answering this question"
                : p2DisabledByOpponent
                  ? "Locked — Player 1 claimed first"
                  : "Click first to buzz in (Key: L)"}
            </p>
          </div>
        </div>

        {/* Status Pill */}
        <div className="ml-3 shrink-0">
          {p2Won ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-orange-400 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-sm">
              Winner
            </span>
          ) : p2DisabledByOpponent ? (
            <span className="inline-flex items-center rounded-full bg-slate-200 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Locked
            </span>
          ) : (
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-purple-50 text-purple-600 transition-colors group-hover:bg-purple-600 group-hover:text-white">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13 2L4.09 12.69A1 1 0 004.85 14.3H11l-1 7.7 8.91-10.69a1 1 0 00-.76-1.61H12L13 2z" />
              </svg>
            </span>
          )}
        </div>
      </button>
    </div>
  );
}
