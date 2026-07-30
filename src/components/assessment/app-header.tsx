"use client";

import {
  ArrowCounterClockwise,
  MoonStars,
  SunDim,
} from "@phosphor-icons/react";

import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";

interface AppHeaderProps {
  showReset: boolean;
  onReset: () => void;
}

export function AppHeader({ showReset, onReset }: AppHeaderProps) {
  const { theme, mounted, toggleTheme } = useTheme();

  return (
    <header className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-6">
      <div className="flex items-center gap-3" aria-label="Life Strategy 16">
        <div className="grid size-10 place-items-center rounded-[14px] bg-primary text-[12px] font-black tracking-[-0.04em] text-primary-foreground shadow-[0_12px_30px_-12px_rgba(80,86,230,0.85)]">
          L16
        </div>
        <div className="leading-none">
          <div className="text-[15px] font-bold tracking-[-0.035em]">
            Life Strategy 16
          </div>
          <div className="mt-1.5 hidden text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground sm:block">
            Desired life preference
          </div>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {showReset ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onReset}
            aria-label="검사를 처음부터 다시 시작"
          >
            <ArrowCounterClockwise aria-hidden size={17} weight="bold" />
            <span className="hidden sm:inline">처음부터</span>
          </Button>
        ) : null}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label={
            mounted && theme === "dark"
              ? "라이트 모드로 전환"
              : "다크 모드로 전환"
          }
        >
          {mounted && theme === "dark" ? (
            <SunDim aria-hidden size={19} weight="bold" />
          ) : (
            <MoonStars aria-hidden size={19} weight="bold" />
          )}
        </Button>
      </div>
    </header>
  );
}
