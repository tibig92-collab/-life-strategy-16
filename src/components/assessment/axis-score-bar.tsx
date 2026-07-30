import { cn } from "@/lib/utils";
import type { AxisResult } from "@/domain/results/type-engine";

interface AxisScoreBarProps {
  axis: AxisResult;
}

export function AxisScoreBar({ axis }: AxisScoreBarProps) {
  return (
    <div className="rounded-[20px] border border-border/75 bg-card/65 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-baseline gap-2">
          <span className="text-[13px] font-bold">{axis.leftLabel}</span>
          <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
            {axis.leftScore}
          </span>
        </div>
        <div
          className={cn(
            "rounded-full px-2.5 py-1 text-[10px] font-bold",
            axis.isBoundary
              ? "bg-amber-500/10 text-amber-700 dark:text-amber-300"
              : "bg-primary/8 text-primary",
          )}
        >
          {axis.strengthLabel}
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
            {axis.rightScore}
          </span>
          <span className="text-[13px] font-bold">{axis.rightLabel}</span>
        </div>
      </div>

      <div className="relative mt-4 h-2.5 rounded-full bg-muted">
        <div
          aria-hidden
          className="absolute bottom-[-4px] left-1/2 top-[-4px] w-px bg-border"
        />
        <div
          className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[4px] border-card bg-primary shadow-[0_4px_14px_rgba(80,86,230,0.38)] transition-[left] duration-700 ease-out motion-reduce:transition-none"
          style={{ left: `${axis.rightScore}%` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between text-[10px] font-bold text-muted-foreground">
        <span>{axis.leftCode}</span>
        <span>{axis.rightCode}</span>
      </div>
    </div>
  );
}
