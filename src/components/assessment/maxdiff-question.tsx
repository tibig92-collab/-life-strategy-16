"use client";

import { ArrowCounterClockwise, ArrowDown } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

import { MaxDiffCard } from "@/components/assessment/maxdiff-card";
import {
  resetMaxDiffAnswer,
  updateMaxDiffAnswer,
} from "@/store/use-assessment-store";
import type {
  MaxDiffAnswer,
  MaxDiffQuestion as MaxDiffQuestionType,
} from "@/types/assessment";

interface MaxDiffQuestionProps {
  question: MaxDiffQuestionType;
  answer: MaxDiffAnswer | undefined;
  onAnswer: (answer: MaxDiffAnswer) => void;
}

export function MaxDiffQuestion({
  question,
  answer,
  onAnswer,
}: MaxDiffQuestionProps) {
  const reducedMotion = useReducedMotion();
  const selectionMode = !answer?.best
    ? "best"
    : !answer.worst
      ? "worst"
      : "complete";
  const stepGuideRef = useRef<HTMLDivElement>(null);
  const previousSelectionModeRef = useRef(selectionMode);
  const resetSelection = () => onAnswer(resetMaxDiffAnswer());

  useEffect(() => {
    const enteredWorstStep =
      previousSelectionModeRef.current === "best" &&
      selectionMode === "worst";
    previousSelectionModeRef.current = selectionMode;

    if (!enteredWorstStep) return;

    const animationFrame = window.requestAnimationFrame(() => {
      stepGuideRef.current?.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    });

    return () => window.cancelAnimationFrame(animationFrame);
  }, [reducedMotion, selectionMode]);

  return (
    <div>
      <div className="mb-7">
        <div className="text-[11px] font-bold uppercase tracking-[0.11em] text-muted-foreground">
          가치 비교 · 두 단계로 선택
        </div>
        <h2
          id="question-title"
          className="mt-3 max-w-[840px] text-balance text-[clamp(1.75rem,4.2vw,3.25rem)] font-black leading-[1.08] tracking-[-0.06em]"
        >
          {question.title}
        </h2>
        <p className="mt-4 max-w-[760px] text-pretty text-[14px] leading-7 text-muted-foreground sm:text-[15px]">
          {question.description}
        </p>
      </div>

      <div
        ref={stepGuideRef}
        className="mb-5 scroll-mt-3 rounded-[18px] border border-border/75 bg-muted/45 p-3.5 sm:scroll-mt-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-2">
            <div
              className={`rounded-[13px] px-3 py-2.5 transition-colors ${
                selectionMode === "best"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-foreground"
              }`}
            >
              <div className="text-[9px] font-black uppercase tracking-[0.1em] opacity-70">
                1단계
              </div>
              <div className="mt-1 text-[12px] font-black">먼저 지킬 가치</div>
            </div>
            <motion.div
              animate={
                selectionMode === "worst" && !reducedMotion
                  ? { scale: [1, 1.035, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-[13px] px-3 py-2.5 transition-colors ${
                selectionMode === "worst"
                  ? "bg-foreground text-background shadow-[0_0_0_4px_rgba(80,86,230,0.16)]"
                  : "bg-card text-foreground"
              }`}
            >
              <div className="text-[9px] font-black uppercase tracking-[0.1em] opacity-70">
                2단계
              </div>
              <div className="mt-1 text-[12px] font-black">먼저 양보할 가치</div>
            </motion.div>
          </div>

          {selectionMode !== "best" ? (
            <button
              type="button"
              onClick={resetSelection}
              className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-[11px] font-bold text-muted-foreground outline-none transition-colors hover:bg-card hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/35"
            >
              <ArrowCounterClockwise aria-hidden size={14} weight="bold" />
              {selectionMode === "worst"
                ? "지킬 가치 다시 고르기"
                : "다시 선택"}
            </button>
          ) : (
            <p className="px-1 text-[11px] font-semibold text-muted-foreground sm:max-w-[190px]">
              네 가지 중 반드시 남기고 싶은 하나를 고르세요.
            </p>
          )}
        </div>

        {selectionMode === "worst" ? (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            role="status"
            aria-live="polite"
            className="mt-3 flex items-start gap-2.5 rounded-[14px] bg-foreground px-3.5 py-3 text-background"
          >
            <ArrowDown
              aria-hidden
              className="mt-0.5 shrink-0"
              size={16}
              weight="bold"
            />
            <div>
              <div className="text-[12px] font-black">
                이제 포기할 가치를 골라주세요
              </div>
              <p className="mt-1 text-[11px] font-semibold leading-5 opacity-75">
                아래 남은 세 가지 중 가장 먼저 양보할 하나를 선택하면 다음으로
                넘어갈 수 있어요.
              </p>
            </div>
          </motion.div>
        ) : null}
      </div>

      <div
        className="grid gap-3 md:grid-cols-2"
        role="group"
        aria-labelledby="question-title"
      >
        {question.optionIds.map((valueId) => {
          const value = {
            id: valueId,
            ...question.optionCopy[valueId],
          };
          return (
            <MaxDiffCard
              key={value.id}
              value={value}
              isBest={answer?.best === value.id}
              isWorst={answer?.worst === value.id}
              selectionMode={selectionMode}
              onResetSelection={resetSelection}
              onSelect={() =>
                onAnswer(
                  updateMaxDiffAnswer(
                    answer,
                    selectionMode === "best" ? "best" : "worst",
                    value.id,
                  ),
                )
              }
            />
          );
        })}
      </div>
    </div>
  );
}
