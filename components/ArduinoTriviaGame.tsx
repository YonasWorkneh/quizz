"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useTriviaQuestions } from "@/lib/questionStorage";
import { GameHeader } from "@/components/GameHeader";
import { ClaimNotification } from "@/components/ClaimNotification";
import { QuestionCard } from "@/components/QuestionCard";
import { PlayerControls } from "@/components/PlayerControls";
import { ActionBar } from "@/components/ActionBar";
import { CompletionScreen } from "@/components/CompletionScreen";

export function ArduinoTriviaGame() {
  const { questions } = useTriviaQuestions();
  const totalQuestions = questions.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [claimedBy, setClaimedBy] = useState<1 | 2 | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [scores, setScores] = useState<{ 1: number; 2: number }>({
    1: 0,
    2: 0,
  });

  // Synchronous ref guard prevents rapid double-clicks or simultaneous buzzes in the same frame
  const claimLockRef = useRef(false);
  const transitionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const safeIndex = Math.min(currentIndex, Math.max(totalQuestions - 1, 0));
  const currentQuestion = questions[safeIndex];
  const isLastQuestion = safeIndex >= totalQuestions - 1;

  const clearPendingTransition = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearPendingTransition();
  }, [clearPendingTransition]);

  const handleClaim = useCallback(
    (player: 1 | 2) => {
      if (
        claimLockRef.current ||
        claimedBy !== null ||
        isTransitioning ||
        isCompleted
      ) {
        return;
      }

      claimLockRef.current = true;
      setClaimedBy(player);
      setScores((prev) => ({
        ...prev,
        [player]: prev[player] + 1,
      }));
    },
    [claimedBy, isCompleted, isTransitioning]
  );

  const handleReveal = useCallback(() => {
    if (claimedBy === null || isRevealed || isTransitioning || isCompleted) {
      return;
    }
    setIsRevealed(true);
  }, [claimedBy, isCompleted, isRevealed, isTransitioning]);

  const handleNext = useCallback(() => {
    if (claimedBy === null || !isRevealed || isTransitioning || isCompleted) {
      return;
    }

    clearPendingTransition();
    setIsTransitioning(true);
    setIsRevealed(false);

    transitionTimerRef.current = setTimeout(() => {
      if (isLastQuestion) {
        setIsCompleted(true);
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
      setClaimedBy(null);
      claimLockRef.current = false;
      setIsTransitioning(false);
      transitionTimerRef.current = null;
    }, 280);
  }, [
    claimedBy,
    clearPendingTransition,
    isCompleted,
    isLastQuestion,
    isRevealed,
    isTransitioning,
  ]);

  const handlePlayAgain = useCallback(() => {
    clearPendingTransition();
    claimLockRef.current = false;
    setCurrentIndex(0);
    setClaimedBy(null);
    setIsRevealed(false);
    setIsCompleted(false);
    setIsTransitioning(false);
    setScores({ 1: 0, 2: 0 });
  }, [clearPendingTransition]);

  // Optional classroom keyboard buzzers: 'A' for Player 1, 'L' for Player 2
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat || isCompleted || isTransitioning) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key === "a") {
        handleClaim(1);
      } else if (key === "l") {
        handleClaim(2);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClaim, isCompleted, isTransitioning]);

  return (
    <div className="relative flex min-h-screen flex-1 flex-col overflow-hidden bg-[#f5f7fb]">
      {/* Subtle Decorative Background Elements (Light Theme Only) */}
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
      <div
        className="pointer-events-none absolute bottom-0 left-1/2 h-72 w-96 -translate-x-1/2 rounded-full bg-orange-200/30 blur-3xl"
        aria-hidden="true"
      />

      {/* Main Content Container */}
      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-5 px-4 py-6 sm:gap-6 sm:px-6 sm:py-8 lg:px-8">
        <GameHeader
          currentQuestionNumber={safeIndex + 1}
          totalQuestions={totalQuestions}
          player1Score={scores[1]}
          player2Score={scores[2]}
          isCompleted={isCompleted}
        />

        {isCompleted ? (
          <CompletionScreen
            totalQuestions={totalQuestions}
            player1Score={scores[1]}
            player2Score={scores[2]}
            onPlayAgain={handlePlayAgain}
          />
        ) : (
          <div className="flex flex-col gap-5 sm:gap-6">
            <ClaimNotification claimedBy={claimedBy} isRevealed={isRevealed} />

            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion}
              questionNumber={safeIndex + 1}
              totalQuestions={totalQuestions}
              claimedBy={claimedBy}
              isRevealed={isRevealed}
              isTransitioning={isTransitioning}
            />

            <PlayerControls
              claimedBy={claimedBy}
              isTransitioning={isTransitioning}
              onClaim={handleClaim}
            />

            <ActionBar
              claimedBy={claimedBy}
              isRevealed={isRevealed}
              isLastQuestion={isLastQuestion}
              isTransitioning={isTransitioning}
              onReveal={handleReveal}
              onNext={handleNext}
            />
          </div>
        )}

        {/* Discreet Teacher/Admin Link */}
        <footer className="flex items-center justify-center pt-1">
          <Link
            href="/admin"
            className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/75 px-3.5 py-1.5 text-xs font-semibold text-slate-500 shadow-xs transition-colors hover:border-indigo-200 hover:bg-white hover:text-indigo-600"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
            </svg>
            <span>Edit Questions (/admin)</span>
          </Link>
        </footer>
      </main>
    </div>
  );
}
