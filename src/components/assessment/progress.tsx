import { Check } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

interface ProgressProps {
  index: number;
  total: number;
  phase: string;
}

const sections = [
  { label: "가치", start: 0, end: 7 },
  { label: "패키지", start: 8, end: 31 },
  { label: "확인", start: 32, end: 35 },
];

export function Progress({ index, total, phase }: ProgressProps) {
  const percentage = ((index + 1) / total) * 100;

  return (
    <div className="border-b border-border/75 bg-panel/92 px-5 py-5 backdrop-blur-xl sm:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
            {phase}
          </div>
          <div className="mt-1 text-[12px] font-medium text-muted-foreground">
            원하는 삶을 기준으로 답하세요
          </div>
        </div>
        <div className="text-right">
          <div className="text-[13px] font-bold tabular-nums">
            {index + 1}
            <span className="mx-1 text-muted-foreground/60">/</span>
            <span className="text-muted-foreground">{total}</span>
          </div>
          <div className="mt-1 text-[10px] font-medium text-muted-foreground">
            {Math.round(percentage)}% 완료
          </div>
        </div>
      </div>

      <div
        className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-label="검사 진행률"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={index + 1}
        aria-valuetext={`${total}문항 중 ${index + 1}번째`}
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out motion-reduce:transition-none"
          style={{ width: `${percentage}%` }}
        />
      </div>

      <div className="mt-4 flex items-center gap-1.5" aria-hidden>
        {sections.map((section) => {
          const complete = index > section.end;
          const active = index >= section.start && index <= section.end;
          return (
            <div
              key={section.label}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold",
                active && "bg-primary/8 text-primary",
                complete && "text-foreground",
                !active && !complete && "text-muted-foreground/65",
              )}
            >
              {complete ? <Check size={11} weight="bold" /> : null}
              {section.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}
