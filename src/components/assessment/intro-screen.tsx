"use client";

import {
  ArrowRight,
  CheckCircle,
  ClockCountdown,
  Compass,
  Scales,
  ShieldCheck,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";

import { ConstraintForm } from "@/components/assessment/constraint-form";
import { Button } from "@/components/ui/button";
import type { Constraints } from "@/types/assessment";

interface IntroScreenProps {
  constraints: Constraints;
  onConstraintsChange: (constraints: Constraints) => void;
  onStart: () => void;
  hasSavedResult?: boolean;
}

const principles = [
  {
    icon: Scales,
    title: "Good vs. Good",
    copy: "명백한 정답 대신 서로 다른 장점을 가진 삶을 비교합니다.",
  },
  {
    icon: Compass,
    title: "숨은 우선순위",
    copy: "점수를 직접 관리하지 않고 선택 결과에서 우선순위를 역산합니다.",
  },
  {
    icon: ShieldCheck,
    title: "현실과 선호 분리",
    copy: "지금 가능한 삶이 아니라, 본질적으로 원하는 삶을 묻습니다.",
  },
];

export function IntroScreen({
  constraints,
  onConstraintsChange,
  onStart,
}: IntroScreenProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.main
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[1120px] px-4 pb-12 sm:px-6 sm:pb-20"
    >
      <section className="overflow-hidden rounded-[28px] border border-white/70 bg-panel shadow-panel backdrop-blur-2xl dark:border-white/8">
        <div className="grid gap-10 px-6 py-9 sm:px-10 sm:py-12 md:grid-cols-[minmax(0,1.35fr)_300px] md:gap-10 lg:grid-cols-[minmax(0,1.35fr)_340px] lg:gap-14 lg:px-14 lg:py-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/14 bg-primary/7 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
              <span className="size-1.5 rounded-full bg-primary shadow-[0_0_0_5px_rgba(80,86,230,0.10)]" />
              Desired Life Preference Test
            </div>
            <h1 className="mt-6 max-w-[760px] text-balance text-[clamp(2.55rem,6.7vw,5.6rem)] font-black leading-[0.98] tracking-[-0.075em] text-foreground">
              좋은 것들 사이에서
              <br />
              당신이 먼저 지키는 것
            </h1>
            <p className="mt-6 max-w-[680px] text-pretty text-[15px] leading-7 text-muted-foreground sm:text-[18px] sm:leading-8">
              비슷하게 매력적인 선택지를 반복해서 고르면, 당신이 원하는
              삶의 방향과 실제로 감수할 수 있는 교환 조건을 추정합니다.
            </p>
          </div>

          <aside className="flex flex-col justify-between gap-7 rounded-[24px] border border-border/80 bg-card/80 p-6 shadow-sm">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                Assessment guide
              </div>
              <div className="mt-5 grid gap-4">
                <div className="flex items-center gap-3">
                  <ClockCountdown
                    aria-hidden
                    size={22}
                    weight="duotone"
                    className="text-primary"
                  />
                  <div>
                    <div className="text-[13px] font-bold">약 8–12분</div>
                    <div className="mt-0.5 text-[12px] text-muted-foreground">
                      총 36문항 · 자동 저장
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle
                    aria-hidden
                    size={22}
                    weight="duotone"
                    className="text-primary"
                  />
                  <div>
                    <div className="text-[13px] font-bold">정답은 없습니다</div>
                    <div className="mt-0.5 text-[12px] text-muted-foreground">
                      이상적으로 원하는 삶으로 답하기
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <Button type="button" size="lg" onClick={onStart}>
              검사 시작하기
              <ArrowRight aria-hidden size={18} weight="bold" />
            </Button>
          </aside>
        </div>

        <div className="grid border-y border-border/75 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, copy }, index) => (
            <div
              key={title}
              className="flex gap-4 border-border/75 px-6 py-6 md:border-r md:px-8 [&:last-child]:border-r-0"
            >
              <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary/8 text-primary">
                <Icon aria-hidden size={20} weight="duotone" />
              </div>
              <div>
                <div className="text-[13px] font-bold tracking-[-0.02em]">
                  <span className="mr-2 text-[10px] text-primary/70">
                    0{index + 1}
                  </span>
                  {title}
                </div>
                <p className="mt-2 text-[12px] leading-5 text-muted-foreground sm:text-[13px]">
                  {copy}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="px-6 py-8 sm:px-10 sm:py-10 lg:px-14">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="text-[18px] font-bold tracking-[-0.035em]">
                현실 조건
              </div>
              <p className="mt-1 text-[13px] text-muted-foreground">
                선택 입력 · 성향 점수와 분리해 결과의 최소 조건으로만
                사용합니다.
              </p>
            </div>
            <div className="text-[11px] font-semibold text-muted-foreground">
              외부 전송 없음 · 이 기기에만 저장
            </div>
          </div>
          <ConstraintForm
            value={constraints}
            onChange={onConstraintsChange}
          />
        </div>
      </section>
    </motion.main>
  );
}
