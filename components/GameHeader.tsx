import React from "react";
import Image from "next/image";

interface GameHeaderProps {
  currentQuestionNumber: number;
  totalQuestions: number;
  player1Score: number;
  player2Score: number;
  isCompleted: boolean;
}

export function GameHeader({
  currentQuestionNumber,
  totalQuestions,
  player1Score,
  player2Score,
  isCompleted,
}: GameHeaderProps) {
  const progressPercent = isCompleted
    ? 100
    : Math.round((currentQuestionNumber / totalQuestions) * 100);

  return (
    <header className="w-full">
      <div className="rounded-3xl border border-slate-200/80 bg-white/95 px-5 py-5 shadow-[0_12px_36px_-16px_rgba(30,41,59,0.12)] backdrop-blur-md sm:px-8 sm:py-6">
        {/* Top Row: Organization Logo & Live Scoreboard */}
        <div className="flex flex-col gap-3.5 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center">
            <Image
              src="/logo.png"
              alt="Memhir Institute & Abreham Wesarah Association"
              width={332}
              height={76}
              priority
              className="h-9 w-auto object-contain sm:h-11"
            />
          </div>

          {/* Live Classroom Scoreboard & Counter */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <div className="flex items-center gap-2 rounded-2xl border border-blue-200/80 bg-blue-50/70 px-3.5 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
              <span className="text-xs font-bold uppercase tracking-wide text-blue-800">
                P1
              </span>
              <span
                className="font-display text-base font-extrabold text-blue-700"
                aria-label={`Player 1 claimed ${player1Score}`}
              >
                {player1Score}
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-purple-200/80 bg-purple-50/70 px-3.5 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-purple-600" />
              <span className="text-xs font-bold uppercase tracking-wide text-purple-800">
                P2
              </span>
              <span
                className="font-display text-base font-extrabold text-purple-700"
                aria-label={`Player 2 claimed ${player2Score}`}
              >
                {player2Score}
              </span>
            </div>

            {!isCompleted && (
              <div className="ml-auto flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2 sm:ml-0">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Question {currentQuestionNumber} of {totalQuestions}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Title & Subtitle */}
        <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl md:text-[1.75rem]">
                ARDUINO TRIVIA CHALLENGE
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-orange-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-orange-600">
                <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                Live Show
              </span>
            </div>
            <p className="mt-0.5 text-sm font-medium text-slate-500 sm:text-base">
              Test your Arduino programming knowledge!
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span>
              {isCompleted
                ? `All ${totalQuestions} Questions Completed`
                : `Game Progress (${progressPercent}%)`}
            </span>
            <span className="text-slate-400">
              {isCompleted
                ? `${totalQuestions}/${totalQuestions}`
                : `${currentQuestionNumber}/${totalQuestions}`}
            </span>
          </div>
          <div
            className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 ring-1 ring-inset ring-slate-200/70"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Trivia game progress"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-orange-500 transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>
    </header>
  );
}
