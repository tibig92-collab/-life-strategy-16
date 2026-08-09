"use client";

import {
  ArrowCounterClockwise,
  ArrowDown,
  Check,
} from "@phosphor-icons/react";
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
  const questionNumber = Number(question.id.replace("m", ""));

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
      <motion.div
        key={question.id}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="mb-7 rounded-[22px] border border-primary/20 bg-primary/[0.045] p-5 shadow-[inset_4px_0_0_var(--primary)] sm:p-7"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full bg-primary px-2.5 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-primary-foreground">
            가치 질문 {questionNumber} / 8
          </span>
          <span className="text-[10px] font-bold text-primary">
            질문마다 새로운 장면을 비교합니다
          </span>
        </div>
        <div className="mt-4 text-[10px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          이번 질문
        </div>
        <h2
          id="question-title"
          className="mt-2 max-w-[880px] break-keep text-[clamp(1.85rem,4.4vw,3.35rem)] font-black leading-[1.12] tracking-[-0.055em]"
        >
          {question.title}
        </h2>
        <p className="mt-4 max-w-[780px] break-keep text-[13px] font-medium leading-6 text-muted-foreground sm:text-[14px] sm:leading-7">
          {question.description}
        </p>
      </motion.div>

      <div
        ref={stepGuideRef}
        className="mb-5 scroll-mt-3 rounded-[20px] border border-border bg-card p-3.5 shadow-[0_1px_2px_rgba(16,24,40,0.025)] sm:scroll-mt-6"
      >
        <div className="mb-2.5 text-[9px] font-black uppercase tracking-[0.14em] text-muted-foreground">
          선택 순서
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="grid min-w-0 flex-1 grid-cols-2 gap-2">
            <div
              className={`flex items-center gap-2.5 rounded-[14px] border px-3 py-2.5 transition-[border-color,background-color,box-shadow] ${
                selectionMode === "best"
                  ? "border-primary/45 bg-primary/[0.045] shadow-[0_0_0_3px_rgba(80,86,230,0.08)]"
                  : "border-transparent bg-muted/45"
              }`}
            >
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-black ${
                  selectionMode === "best"
                    ? "bg-primary text-primary-foreground"
                    : "bg-foreground text-background"
                }`}
              >
                {selectionMode === "best" ? (
                  "1"
                ) : (
                  <Check aria-hidden size={13} weight="bold" />
                )}
              </span>
              <div>
                <div className="text-[9px] font-bold text-muted-foreground">
                  {selectionMode === "best" ? "지금 선택" : "선택 완료"}
                </div>
                <div className="mt-0.5 text-[12px] font-black">
                  먼저 지킬 가치
                </div>
              </div>
            </div>
            <motion.div
              animate={
                selectionMode === "worst" && !reducedMotion
                  ? { scale: [1, 1.035, 1] }
                  : { scale: 1 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className={`flex items-center gap-2.5 rounded-[14px] border px-3 py-2.5 transition-[border-color,background-color,box-shadow] ${
                selectionMode === "worst"
                  ? "border-primary/55 bg-primary/[0.045] shadow-[0_0_0_3px_rgba(80,86,230,0.10)]"
                  : selectionMode === "complete"
                    ? "border-transparent bg-muted/45"
                    : "border-dashed border-border bg-background/35"
              }`}
            >
              <span
                className={`grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-black ${
                  selectionMode === "worst"
                    ? "bg-primary text-primary-foreground"
                    : selectionMode === "complete"
                      ? "bg-foreground text-background"
                      : "border border-border bg-card text-muted-foreground"
                }`}
              >
                {selectionMode === "complete" ? (
                  <Check aria-hidden size={13} weight="bold" />
                ) : (
                  "2"
                )}
              </span>
              <div>
                <div className="text-[9px] font-bold text-muted-foreground">
                  {selectionMode === "worst"
                    ? "지금 선택"
                    : selectionMode === "complete"
                      ? "선택 완료"
                      : "다음 선택"}
                </div>
                <div className="mt-0.5 text-[12px] font-black">
                  먼저 양보할 가치
                </div>
              </div>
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
            className="mt-3 flex items-start gap-3 rounded-[14px] border border-amber-500/30 bg-amber-500/[0.07] px-3.5 py-3 text-foreground"
          >
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-amber-500 text-slate-950 shadow-sm">
              <ArrowDown aria-hidden size={14} weight="bold" />
            </span>
            <div>
              <div className="text-[12px] font-black">
                이제 포기할 가치를 골라주세요
              </div>
              <p className="mt-1 text-[11px] font-semibold leading-5 text-muted-foreground">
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
