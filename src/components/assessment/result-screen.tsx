"use client";

import {
  ArrowCounterClockwise,
  Check,
  Copy,
  Fingerprint,
  Flag,
  Lightning,
  MapPin,
  ShieldCheck,
  Sparkle,
  Target,
  WarningCircle,
} from "@phosphor-icons/react";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { AxisLegend } from "@/components/assessment/axis-legend";
import { AxisScoreBar } from "@/components/assessment/axis-score-bar";
import { Button } from "@/components/ui/button";
import { QUESTIONS } from "@/data/questions";
import { VALUE_ITEMS } from "@/data/values";
import {
  createAssessmentResult,
  type AssessmentResult,
} from "@/domain/results/type-engine";
import { heuristicScoringEngine } from "@/domain/scoring/heuristic-engine";
import type {
  AssessmentAnswers,
  Constraints,
} from "@/types/assessment";

interface ResultScreenProps {
  answers: AssessmentAnswers;
  constraints: Constraints;
  onRestart: () => void;
}

const constraintLabels: Array<[keyof Constraints, string]> = [
  ["minIncome", "월 최소 필요소득"],
  ["maxHours", "최대 주당 노동시간"],
  ["variance", "소득 변동 허용"],
  ["weekend", "야간·주말 근무"],
];

function resultCopyText(result: AssessmentResult) {
  const axes = result.axes
    .map(
      (axis) =>
        `${axis.leftLabel} ${axis.leftScore} · ${axis.rightScore} ${axis.rightLabel}`,
    )
    .join("\n");
  return `[Life Strategy 16]\n${result.profile.code} · ${result.profile.name}\n\n${result.profile.summary}\n\n${axes}\n\n핵심 가치: ${result.topValues.map((value) => value.title).join(", ")}`;
}

export function ResultScreen({
  answers,
  constraints,
  onRestart,
}: ResultScreenProps) {
  const reducedMotion = useReducedMotion();
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const [copyState, setCopyState] = useState<"idle" | "success" | "error">(
    "idle",
  );

  const result = useMemo(
    () =>
      createAssessmentResult(
        heuristicScoringEngine.scoreAssessment(
          answers,
          QUESTIONS,
          VALUE_ITEMS,
        ),
        constraints,
      ),
    [answers, constraints],
  );

  const enteredConstraints = constraintLabels.filter(
    ([key]) => constraints[key],
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    window.requestAnimationFrame(() => resultHeadingRef.current?.focus());
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(resultCopyText(result));
      setCopyState("success");
      window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("error");
    }
  };

  return (
    <motion.main
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto w-full max-w-[1120px] px-3 pb-10 sm:px-6 sm:pb-20"
    >
      <section className="overflow-hidden rounded-[28px] border border-white/70 bg-panel shadow-panel backdrop-blur-2xl dark:border-white/8">
        <div className="grid gap-8 px-6 py-9 sm:px-10 sm:py-12 md:grid-cols-[1.2fr_0.8fr] md:gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14 lg:px-14 lg:py-16">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.13em] text-primary">
              <Sparkle aria-hidden size={14} weight="fill" />
              Your Life Strategy
            </div>
            <div className="mt-5 text-[clamp(4rem,12vw,8rem)] font-black leading-[0.82] tracking-[-0.09em]">
              {result.profile.code}
            </div>
            <h1
              ref={resultHeadingRef}
              tabIndex={-1}
              className="mt-8 text-[clamp(2rem,5vw,3.65rem)] font-black leading-none tracking-[-0.065em] outline-none"
            >
              {result.profile.name}
            </h1>
            <p className="mt-5 max-w-[690px] text-pretty text-[15px] leading-7 text-muted-foreground sm:text-[17px] sm:leading-8">
              {result.profile.summary}
            </p>
          </div>

          <aside className="rounded-[24px] border border-border bg-card/80 p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="grid size-10 place-items-center rounded-2xl bg-primary/8 text-primary">
                <Fingerprint aria-hidden size={21} weight="duotone" />
              </div>
              <div>
                <h2 className="text-[16px] font-bold tracking-[-0.03em]">
                  응답 품질
                </h2>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  결과를 해석할 때 함께 보세요
                </p>
              </div>
            </div>
            <p className="mt-6 text-[13px] leading-6 text-foreground/80">
              {result.reliabilityText}
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-muted/65 p-4">
                <div className="text-[10px] font-semibold text-muted-foreground">
                  일관성
                </div>
                <div className="mt-2 text-[23px] font-black tracking-[-0.04em]">
                  {result.scoring.consistency.percentage}
                  <span className="ml-0.5 text-[12px] text-muted-foreground">
                    %
                  </span>
                </div>
              </div>
              <div className="rounded-2xl bg-muted/65 p-4">
                <div className="text-[10px] font-semibold text-muted-foreground">
                  경계축
                </div>
                <div className="mt-2 text-[23px] font-black tracking-[-0.04em]">
                  {result.scoring.boundaryAxes.length}
                  <span className="ml-0.5 text-[12px] text-muted-foreground">
                    개
                  </span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="border-y border-border/75 px-6 py-8 sm:px-10 lg:px-14">
          <div className="mb-5">
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-primary">
              Code breakdown
            </div>
            <h2 className="mt-2 text-[18px] font-black tracking-[-0.04em]">
              {result.profile.code}의 네 글자는 이런 선택을 뜻합니다
            </h2>
            <p className="mt-2 max-w-[720px] text-[12px] leading-5 text-muted-foreground">
              각 자리에서 더 강하게 나타난 방향이 결과 코드의 한 글자가
              됩니다. 반대 글자도 함께 보면 현재 선호의 의미가 더 분명해집니다.
            </p>
          </div>
          <AxisLegend selectedCode={result.profile.code} />
        </div>

        <div className="border-b border-border/75 bg-muted/25 px-6 py-8 sm:px-10 lg:px-14">
          <div className="mb-5 flex items-center gap-2">
            <Target aria-hidden size={18} weight="duotone" className="text-primary" />
            <h2 className="text-[15px] font-bold tracking-[-0.03em]">
              네 축의 연속 점수
            </h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {result.axes.map((axis) => (
              <AxisScoreBar key={axis.key} axis={axis} />
            ))}
          </div>
        </div>

        <div className="grid gap-4 px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-2 lg:px-14">
          <article className="rounded-[22px] border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <Lightning
                aria-hidden
                size={18}
                weight="duotone"
                className="text-primary"
              />
              <h2 className="text-[15px] font-bold tracking-[-0.03em]">
                핵심 가치
              </h2>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {result.topValues.map((value) => (
                <span
                  key={value.id}
                  className="rounded-full bg-primary/8 px-3 py-2 text-[11px] font-bold text-primary"
                >
                  {value.title}
                </span>
              ))}
            </div>
            <p className="mt-5 text-[13px] leading-6 text-muted-foreground">
              MaxDiff 선택에서 반복적으로 지킨 가치입니다. 같은 타입이어도 이
              우선순위에 따라 실제 삶의 설계는 달라집니다.
            </p>
          </article>

          <article className="rounded-[22px] border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <WarningCircle
                aria-hidden
                size={18}
                weight="duotone"
                className="text-primary"
              />
              <h2 className="text-[15px] font-bold tracking-[-0.03em]">
                당신의 내적 충돌
              </h2>
            </div>
            <p className="mt-5 text-[13px] leading-6 text-muted-foreground">
              {result.conflict}
            </p>
          </article>

          <article className="rounded-[22px] border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <Flag
                aria-hidden
                size={18}
                weight="duotone"
                className="text-primary"
              />
              <h2 className="text-[15px] font-bold tracking-[-0.03em]">
                잘 맞을 가능성이 높은 삶의 구조
              </h2>
            </div>
            <ul className="mt-5 grid gap-3">
              {result.profile.fits.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[13px] leading-6 text-muted-foreground"
                >
                  <Check
                    aria-hidden
                    size={15}
                    weight="bold"
                    className="mt-1 shrink-0 text-primary"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-[22px] border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <MapPin
                aria-hidden
                size={18}
                weight="duotone"
                className="text-primary"
              />
              <h2 className="text-[15px] font-bold tracking-[-0.03em]">
                현실 조건
              </h2>
            </div>
            {enteredConstraints.length ? (
              <dl className="mt-5 grid gap-3">
                {enteredConstraints.map(([key, label]) => (
                  <div
                    key={key}
                    className="flex items-start justify-between gap-4 border-b border-border/70 pb-3 last:border-0 last:pb-0"
                  >
                    <dt className="text-[11px] font-semibold text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="text-right text-[12px] font-bold">
                      {constraints[key]}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <div className="mt-5 flex items-center gap-2 text-[13px] text-muted-foreground">
                <ShieldCheck aria-hidden size={18} weight="duotone" />
                입력한 현실 조건이 없습니다.
              </div>
            )}
          </article>
        </div>

        <div className="flex flex-col gap-3 border-t border-border/75 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 sm:flex-row sm:px-10 lg:px-14">
          <Button type="button" onClick={handleCopy}>
            {copyState === "success" ? (
              <Check aria-hidden size={18} weight="bold" />
            ) : (
              <Copy aria-hidden size={18} weight="bold" />
            )}
            {copyState === "success"
              ? "결과를 복사했습니다"
              : copyState === "error"
                ? "복사하지 못했습니다"
                : "결과 복사"}
          </Button>
          <Button type="button" variant="secondary" onClick={onRestart}>
            <ArrowCounterClockwise aria-hidden size={18} weight="bold" />
            다시 검사하기
          </Button>
        </div>

        <p className="border-t border-border/60 px-6 py-5 text-center text-[10px] leading-5 text-muted-foreground sm:px-10">
          이 결과는 현재 휴리스틱 모델을 사용한 탐색적 결과입니다. 실제
          서비스화 전 표본 수집, 요인 분석과 문항 보정이 필요합니다.
        </p>
      </section>
    </motion.main>
  );
}
