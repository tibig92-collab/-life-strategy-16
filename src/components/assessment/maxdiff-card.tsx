import { Check, Minus } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import type { ValueItem } from "@/types/assessment";

interface MaxDiffCardProps {
  value: ValueItem;
  isBest: boolean;
  isWorst: boolean;
  onBest: () => void;
  onWorst: () => void;
}

export function MaxDiffCard({
  value,
  isBest,
  isWorst,
  onBest,
  onWorst,
}: MaxDiffCardProps) {
  const reducedMotion = useReducedMotion();
  const selected = isBest || isWorst;

  return (
    <motion.article
      layout={!reducedMotion}
      className={cn(
        "relative flex min-h-[184px] flex-col justify-between overflow-hidden rounded-[22px] border bg-card p-5 shadow-[0_1px_1px_rgba(16,24,40,0.02)] transition-[border-color,box-shadow,background-color] sm:p-6",
        isBest &&
          "border-primary bg-primary/[0.025] shadow-[0_0_0_3px_rgba(80,86,230,0.10)]",
        isWorst &&
          "border-muted-foreground/45 bg-muted/45 shadow-[0_0_0_2px_rgba(100,116,139,0.08)]",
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
                  : "bg-foreground/8 text-foreground",
              )}
            >
              {isBest ? (
                <Check aria-hidden size={10} weight="bold" />
              ) : (
                <Minus aria-hidden size={10} weight="bold" />
              )}
              {isBest ? "가장 중요" : "가장 덜 중요"}
            </span>
          ) : null}
        </div>
        <p className="mt-2 text-[13px] leading-6 text-muted-foreground">
          {value.description}
        </p>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2 rounded-[15px] bg-muted/75 p-1">
        <button
          type="button"
          onClick={onBest}
          aria-pressed={isBest}
          className={cn(
            "min-h-11 rounded-xl px-2 text-[12px] font-bold outline-none transition-[background-color,color,box-shadow,transform] focus-visible:ring-[3px] focus-visible:ring-ring/35 active:scale-[0.98]",
            isBest
              ? "bg-card text-primary shadow-sm"
              : "text-muted-foreground hover:bg-card/65 hover:text-foreground",
          )}
        >
          가장 중요
        </button>
        <button
          type="button"
          onClick={onWorst}
          aria-pressed={isWorst}
          className={cn(
            "min-h-11 rounded-xl px-2 text-[12px] font-bold outline-none transition-[background-color,color,box-shadow,transform] focus-visible:ring-[3px] focus-visible:ring-ring/35 active:scale-[0.98]",
            isWorst
              ? "bg-card text-foreground shadow-sm"
              : "text-muted-foreground hover:bg-card/65 hover:text-foreground",
          )}
        >
          가장 덜 중요
        </button>
      </div>
    </motion.article>
  );
}
