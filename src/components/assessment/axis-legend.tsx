import { AXES, AXIS_ORDER } from "@/data/axes";
import { cn } from "@/lib/utils";

interface AxisLegendProps {
  selectedCode?: string;
  compact?: boolean;
}

export function AxisLegend({
  selectedCode,
  compact = false,
}: AxisLegendProps) {
  return (
    <div className={cn("grid gap-3", !compact && "md:grid-cols-2")}>
      {AXIS_ORDER.map((key, index) => {
        const axis = AXES[key];
        const selectedLetter = selectedCode?.[index];

        return (
          <article
            key={key}
            className={cn(
              "rounded-[18px] border border-border/75 bg-card/70",
              compact ? "p-3.5" : "p-5",
            )}
          >
            <div className="flex items-center gap-2">
              <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-muted text-[10px] font-black tabular-nums text-muted-foreground">
                {index + 1}
              </span>
              <div className="flex min-w-0 flex-1 items-center gap-1.5">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-black",
                    selectedLetter === axis.leftCode
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground",
                  )}
                >
                  {axis.leftCode} · {axis.left}
                </span>
                <span className="text-[10px] font-bold text-muted-foreground/55">
                  ↔
                </span>
                <span
                  className={cn(
                    "rounded-full px-2.5 py-1 text-[11px] font-black",
                    selectedLetter === axis.rightCode
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground",
                  )}
                >
                  {axis.rightCode} · {axis.right}
                </span>
              </div>
            </div>

            {!compact ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="text-[11px] font-black text-foreground">
                    {axis.leftCode} 방향 · {axis.left}
                  </div>
                  <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                    {axis.leftDefinition}
                  </p>
                </div>
                <div>
                  <div className="text-[11px] font-black text-foreground">
                    {axis.rightCode} 방향 · {axis.right}
                  </div>
                  <p className="mt-1 text-[11px] leading-5 text-muted-foreground">
                    {axis.rightDefinition}
                  </p>
                </div>
              </div>
            ) : null}
          </article>
        );
      })}
    </div>
  );
}
