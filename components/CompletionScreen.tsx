import React from "react";

interface CompletionScreenProps {
  totalQuestions: number;
  player1Score: number;
  player2Score: number;
  onPlayAgain: () => void;
}

const CONFETTI_PIECES = [
  { left: "6%", color: "bg-blue-500", delay: "0s", duration: "3.1s", size: "h-3 w-2" },
  { left: "14%", color: "bg-purple-500", delay: "0.4s", duration: "2.8s", size: "h-2.5 w-2.5 rounded-full" },
  { left: "22%", color: "bg-orange-400", delay: "0.2s", duration: "3.4s", size: "h-3 w-2" },
  { left: "31%", color: "bg-indigo-500", delay: "0.8s", duration: "3.0s", size: "h-2 w-3" },
  { left: "40%", color: "bg-blue-400", delay: "0.1s", duration: "3.3s", size: "h-2.5 w-2.5 rounded-full" },
  { left: "50%", color: "bg-orange-500", delay: "0.6s", duration: "2.9s", size: "h-3 w-2" },
  { left: "60%", color: "bg-purple-600", delay: "0.3s", duration: "3.2s", size: "h-2 w-3" },
  { left: "69%", color: "bg-blue-600", delay: "0.9s", duration: "2.7s", size: "h-2.5 w-2.5 rounded-full" },
  { left: "78%", color: "bg-orange-400", delay: "0.5s", duration: "3.5s", size: "h-3 w-2" },
  { left: "86%", color: "bg-purple-400", delay: "0.7s", duration: "3.0s", size: "h-2 w-3" },
  { left: "93%", color: "bg-indigo-600", delay: "0.2s", duration: "3.1s", size: "h-2.5 w-2.5 rounded-full" },
];

export function CompletionScreen({
  totalQuestions,
  player1Score,
  player2Score,
  onPlayAgain,
}: CompletionScreenProps) {
  const winner: 1 | 2 | "tie" =
    player1Score > player2Score
      ? 1
      : player2Score > player1Score
        ? 2
        : "tie";

  const p1Percent =
    totalQuestions > 0 ? Math.round((player1Score / totalQuestions) * 100) : 50;
  const p2Percent = 100 - p1Percent;

  return (
    <section className="animate-card-enter relative w-full overflow-hidden rounded-[32px] border border-slate-200/90 bg-white p-6 shadow-[0_24px_60px_-20px_rgba(30,41,59,0.18)] sm:p-10 md:p-12">
      {/* Celebration Confetti Particles */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 overflow-hidden"
        aria-hidden="true"
      >
        {CONFETTI_PIECES.map((piece, idx) => (
          <span
            key={idx}
            className={`animate-confetti absolute top-0 rounded-sm opacity-0 ${piece.color} ${piece.size}`}
            style={
              {
                left: piece.left,
                "--confetti-delay": piece.delay,
                "--confetti-duration": piece.duration,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Top Accent Strip */}
      <div className="-mx-6 -mt-6 mb-8 h-2.5 bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 sm:-mx-10 sm:-mt-10 md:-mx-12 md:-mt-12" />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Trophy Icon */}
        <div className="animate-float-slow mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-orange-400 via-amber-400 to-orange-500 text-white shadow-[0_16px_36px_-10px_rgba(249,115,22,0.5)] ring-8 ring-orange-50">
          <svg
            className="h-10 w-10"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M6 9H4.5a2.5 2.5 0 010-5H6" />
            <path d="M18 9h1.5a2.5 2.5 0 000-5H18" />
            <path d="M4 22h16" />
            <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
            <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
            <path d="M18 2H6v7a6 6 0 0012 0V2z" />
          </svg>
        </div>

        <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          CHALLENGE COMPLETED!
        </h2>
        <p className="mt-2 max-w-xl text-base font-medium text-slate-500 sm:text-lg">
          Congratulations to both players on finishing all {totalQuestions}{" "}
          Arduino programming questions!
        </p>

        {/* Winner Announcement Banner */}
        <div
          className={`animate-claim-pop mt-6 inline-flex items-center gap-3 rounded-2xl border-2 px-7 py-3.5 shadow-md ${
            winner === 1
              ? "border-blue-200 bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-blue-500/25"
              : winner === 2
                ? "border-purple-200 bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-purple-500/25"
                : "border-orange-200 bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-orange-500/25"
          }`}
        >
          <span className="font-display text-lg font-extrabold tracking-wide sm:text-xl">
            {winner === "tie"
              ? "IT'S A TIE! BOTH PLAYERS CLAIMED EQUALLY!"
              : `PLAYER ${winner} WINS THE CHALLENGE!`}
          </span>
        </div>

        {/* Score Summary Grid */}
        <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Questions Played */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Questions Played
            </p>
            <p className="mt-2 font-display text-3xl font-extrabold text-slate-800">
              {totalQuestions}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">
              Full Round Complete
            </p>
          </div>

          {/* Player 1 Claims */}
          <div
            className={`rounded-2xl border-2 p-5 transition-all ${
              winner === 1
                ? "border-blue-400 bg-blue-50/80 shadow-sm"
                : "border-blue-100 bg-blue-50/40"
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
              <p className="text-xs font-bold uppercase tracking-wider text-blue-700">
                Player 1 Claimed
              </p>
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-blue-700">
              {player1Score}
            </p>
            <p className="mt-1 text-xs font-semibold text-blue-600/80">
              {player1Score === 1 ? "1 question" : `${player1Score} questions`}
            </p>
          </div>

          {/* Player 2 Claims */}
          <div
            className={`rounded-2xl border-2 p-5 transition-all ${
              winner === 2
                ? "border-purple-400 bg-purple-50/80 shadow-sm"
                : "border-purple-100 bg-purple-50/40"
            }`}
          >
            <div className="flex items-center justify-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-600" />
              <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
                Player 2 Claimed
              </p>
            </div>
            <p className="mt-2 font-display text-3xl font-extrabold text-purple-700">
              {player2Score}
            </p>
            <p className="mt-1 text-xs font-semibold text-purple-600/80">
              {player2Score === 1 ? "1 question" : `${player2Score} questions`}
            </p>
          </div>
        </div>

        {/* Head-to-head Split Bar */}
        <div className="mt-6 w-full max-w-2xl">
          <div className="mb-1.5 flex justify-between text-xs font-bold">
            <span className="text-blue-600">Player 1 ({p1Percent}%)</span>
            <span className="text-purple-600">Player 2 ({p2Percent}%)</span>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-600 transition-all duration-700"
              style={{ width: `${p1Percent}%` }}
            />
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-purple-600 transition-all duration-700"
              style={{ width: `${p2Percent}%` }}
            />
          </div>
        </div>

        {/* Play Again CTA */}
        <button
          type="button"
          onClick={onPlayAgain}
          className="mt-9 inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 px-9 py-4 font-display text-base font-extrabold tracking-wide text-white shadow-[0_16px_36px_-10px_rgba(99,102,241,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-10px_rgba(99,102,241,0.6)] active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-300 cursor-pointer sm:text-lg"
        >
          <svg
            className="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 109-9 9.75 9.75 0 00-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>PLAY AGAIN</span>
        </button>
      </div>
    </section>
  );
}
