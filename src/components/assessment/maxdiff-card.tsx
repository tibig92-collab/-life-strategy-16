import {
  ArrowCounterClockwise,
  ArrowDown,
  ArrowUp,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import type { ValueItem } from "@/types/assessment";

interface MaxDiffCardProps {
  value: Pick<ValueItem, "id" | "title" | "description">;
  isBest: boolean;
  isWorst: boolean;
  selectionMode: "best" | "worst" | "complete";
  onResetSelection: () => void;
  onSelect: () => void;
}

export function MaxDiffCard({
  value,
  isBest,
  isWorst,
  selectionMode,
  onResetSelection,
  onSelect,
}: MaxDiffCardProps) {
  const reducedMotion = useReducedMotion();
  const selected = isBest || isWorst;
  const cannotSelect = selectionMode === "complete" || isBest;

  return (
    <motion.article
      layout={!reducedMotion}
      className={cn(
        "relative flex min-h-[184px] flex-col justify-between overflow-hidden rounded-[22px] border bg-card p-5 shadow-[0_1px_1px_rgba(16,24,40,0.02)] transition-[border-color,box-shadow,background-color] sm:p-6",
        isBest &&
          "border-primary bg-primary/[0.025] shadow-[0_0_0_3px_rgba(80,86,230,0.10)]",
        isWorst &&
          "border-amber-500/45 bg-amber-500/[0.035] shadow-[0_0_0_3px_rgba(245,158,11,0.08)]",
        !selected && "border-border hover:border-muted-foreground/35",
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[16px] font-bold tracking-[-0.035em] sm:text-[17px]">
            {value.title}
          </h3>
          {selected ? (
            <span
              className={cn(
                "inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-bold uppercase tracking-[0.08em]",
                isBest
                  ? "bg-primary text-primary-foreground"
                  : "border border-amber-500/25 bg-amber-500/10 text-amber-700 dark:text-amber-300",
              )}
            >
              {isBest ? (
                <ArrowUp aria-hidden size={10} weight="bold" />
              ) : (
                <ArrowDown aria-hidden size={10} weight="bold" />
              )}
              {isBest ? "우선순위 1" : "우선순위 4"}
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-[13px] leading-6 text-muted-foreground">
          {value.description}
        </p>
      </div>

      <div className="mt-5">
        {isBest && selectionMode === "worst" ? (
          <button
            type="button"
            onClick={onResetSelection}
            className="flex min-h-11 w-full items-center justify-center gap-2 rounded-[14px] bg-primary/10 px-3 text-[12px] font-black text-primary outline-none transition-[background-color,transform] hover:bg-primary/15 focus-visible:ring-[3px] focus-visible:ring-ring/35 active:scale-[0.98]"
          >
            <ArrowCounterClockwise aria-hidden size={15} weight="bold" />
            선택 취소하고 다시 고르기
          </button>
        ) : selected ? (
          <div
            className={cn(
              "flex min-h-11 items-center justify-center gap-2 rounded-[14px] text-[12px] font-black",
              isBest
                ? "bg-primary/10 text-primary"
                : "border border-amber-500/20 bg-amber-500/8 text-amber-800 dark:text-amber-200",
            )}
          >
            {isBest ? (
              <ArrowUp aria-hidden size={15} weight="bold" />
            ) : (
              <ArrowDown aria-hidden size={15} weight="bold" />
            )}
            {isBest ? "먼저 지킬 가치" : "먼저 양보할 가치"}
          </div>
        ) : selectionMode === "complete" ? (
          <div className="flex min-h-11 items-center justify-center rounded-[14px] bg-muted/60 text-[11px] font-semibold text-muted-foreground">
            이번 비교에서는 중간 우선순위
          </div>
        ) : (
          <button
            type="button"
            onClick={onSelect}
            disabled={cannotSelect}
            className={cn(
              "inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[14px] px-3 text-[12px] font-black outline-none transition-[background-color,color,box-shadow,transform,border-color] focus-visible:ring-[3px] focus-visible:ring-ring/35 active:scale-[0.98]",
              selectionMode === "best"
                ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
                : "border-2 border-foreground bg-transparent text-foreground hover:bg-foreground hover:text-background",
              cannotSelect && "cursor-not-allowed opacity-45",
            )}
          >
            {selectionMode === "best" ? (
              <ArrowUp aria-hidden size={15} weight="bold" />
            ) : (
              <ArrowDown aria-hidden size={15} weight="bold" />
            )}
            {selectionMode === "best"
              ? "이 가치를 먼저 지키기"
              : "이 가치를 먼저 양보하기"}
          </button>
        )}
      </div>
    </motion.article>
  );
}
