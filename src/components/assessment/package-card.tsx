import { Check, DotOutline } from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";

import { cn } from "@/lib/utils";
import type { Choice, LifePackage } from "@/types/assessment";

interface PackageCardProps {
  choice: Choice;
  lifePackage: LifePackage;
  selected: boolean;
  onSelect: () => void;
}

export function PackageCard({
  choice,
  lifePackage,
  selected,
  onSelect,
}: PackageCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.button
      type="button"
      layout={!reducedMotion}
      onClick={onSelect}
      aria-pressed={selected}
      whileTap={reducedMotion ? undefined : { scale: 0.992 }}
      className={cn(
        "group relative min-h-[260px] overflow-hidden rounded-[24px] border bg-card p-6 text-left shadow-[0_1px_2px_rgba(16,24,40,0.025)] outline-none transition-[border-color,box-shadow,transform,background-color] focus-visible:ring-[3px] focus-visible:ring-ring/35 sm:p-7",
        selected
          ? "border-primary bg-primary/[0.025] shadow-[0_0_0_3px_rgba(80,86,230,0.10),0_18px_40px_-28px_rgba(80,86,230,0.55)]"
          : "border-border hover:-translate-y-0.5 hover:border-muted-foreground/35 hover:shadow-[0_18px_38px_-28px_rgba(16,24,40,0.35)]",
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
            Life package {choice}
          </div>
          <h3 className="mt-2 text-[19px] font-bold tracking-[-0.04em]">
            {lifePackage.title}
          </h3>
        </div>
        <div
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-[14px] text-[13px] font-black transition-colors",
            selected
              ? "bg-primary text-primary-foreground"
              : "bg-foreground text-background",
          )}
        >
          {selected ? <Check aria-hidden size={18} weight="bold" /> : choice}
        </div>
      </div>

      <ul className="mt-7 grid gap-3.5">
        {lifePackage.attributes.map((attribute) => (
          <li
            key={attribute}
            className="flex items-start gap-2.5 text-[13px] leading-6 text-foreground/78 sm:text-[14px]"
          >
            <DotOutline
              aria-hidden
              size={14}
              weight="fill"
              className={cn(
                "mt-[5px] shrink-0",
                selected ? "text-primary" : "text-muted-foreground/55",
              )}
            />
            {attribute}
          </li>
        ))}
      </ul>
    </motion.button>
  );
}
