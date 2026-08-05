import { ArrowCounterClockwise } from "@phosphor-icons/react";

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
  const selectionMode = !answer?.best
    ? "best"
    : !answer.worst
      ? "worst"
      : "complete";
  const resetSelection = () => onAnswer(resetMaxDiffAnswer());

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

      <div className="mb-5 flex flex-col gap-3 rounded-[18px] border border-border/75 bg-muted/45 p-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="grid min-w-0 flex-1 grid-cols-2 gap-2">
          <div
            className={`rounded-[13px] px-3 py-2.5 ${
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
          <div
            className={`rounded-[13px] px-3 py-2.5 ${
              selectionMode === "worst"
                ? "bg-foreground text-background"
                : "bg-card text-foreground"
            }`}
          >
            <div className="text-[9px] font-black uppercase tracking-[0.1em] opacity-70">
              2단계
            </div>
            <div className="mt-1 text-[12px] font-black">먼저 양보할 가치</div>
          </div>
        </div>

        {selectionMode !== "best" ? (
          <button
            type="button"
            onClick={resetSelection}
            className="inline-flex min-h-10 items-center justify-center gap-1.5 rounded-xl px-3 text-[11px] font-bold text-muted-foreground outline-none transition-colors hover:bg-card hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/35"
          >
            <ArrowCounterClockwise aria-hidden size={14} weight="bold" />
            {selectionMode === "worst" ? "지킬 가치 다시 고르기" : "다시 선택"}
          </button>
        ) : (
          <p className="px-1 text-[11px] font-semibold text-muted-foreground sm:max-w-[190px]">
            {selectionMode === "best"
              ? "네 가지 중 반드시 남기고 싶은 하나를 고르세요."
              : "남은 세 가지 중 가장 먼저 양보할 하나를 고르세요."}
          </p>
        )}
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
