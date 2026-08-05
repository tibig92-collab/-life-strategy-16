"use client";

import {
  ArrowCounterClockwise,
  ArrowRight,
  Briefcase,
  Check,
  Copy,
  Fingerprint,
  Flag,
  HouseLine,
  Lightning,
  MapPin,
  Path,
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
  type RealityInsight,
} from "@/domain/results/type-engine";
import { heuristicScoringEngine } from "@/domain/scoring/heuristic-engine";
import { cn } from "@/lib/utils";
import type { AssessmentAnswers, Constraints } from "@/types/assessment";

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

const insightToneStyles: Record<RealityInsight["tone"], string> = {
  fit: "border-emerald-500/20 bg-emerald-500/[0.055]",
  tension: "border-rose-500/20 bg-rose-500/[0.055]",
  guardrail: "border-amber-500/25 bg-amber-500/[0.06]",
};

const insightDotStyles: Record<RealityInsight["tone"], string> = {
  fit: "bg-emerald-500",
  tension: "bg-rose-500",
  guardrail: "bg-amber-500",
};

function resultCopyText(result: AssessmentResult) {
  const axes = result.axes
    .map(
      (axis) =>
        `${axis.leftLabel} ${axis.leftScore} · ${axis.rightScore} ${axis.rightLabel}`,
    )
    .join("\n");
  const careers = result.careerMatches
    .map((career) => `- ${career.title}: ${career.fitLabel}`)
    .join("\n");

  return `[Life Strategy 16]\n${result.profile.code} · ${result.profile.name}\n\n${result.profile.portrait}\n\n현실 조건 해석\n${result.realityPlan.headline}\n\n추천 직업 예시\n${careers}\n\n${axes}\n\n먼저 지킨 가치: ${result.topValues.map((value) => value.title).join(", ")}`;
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      <div className="text-[10px] font-black uppercase tracking-[0.14em] text-primary">
        {eyebrow}
      </div>
      <h2 className="mt-2 text-[clamp(1.35rem,3.5vw,2rem)] font-black leading-tight tracking-[-0.05em]">
        {title}
      </h2>
      {description ? (
        <p className="mt-2 max-w-[760px] text-[12px] leading-6 text-muted-foreground sm:text-[13px]">
          {description}
        </p>
      ) : null}
    </div>
  );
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
    window.requestAnimationFrame(() =>
      resultHeadingRef.current?.focus({ preventScroll: true }),
    );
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
        <div className="relative overflow-hidden px-6 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-primary/10 blur-3xl" />
          <div className="relative grid gap-8 md:grid-cols-[1.25fr_0.75fr] md:gap-12">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.13em] text-primary">
                <Sparkle aria-hidden size={14} weight="fill" />
                Your Life Strategy
              </div>
              <div className="mt-5 flex flex-wrap items-end gap-x-5 gap-y-2">
                <div className="text-[clamp(3.8rem,12vw,7.6rem)] font-black leading-[0.82] tracking-[-0.09em]">
                  {result.profile.code}
                </div>
                <div className="mb-1 rounded-full border border-primary/15 bg-primary/7 px-3 py-1.5 text-[10px] font-bold text-primary">
                  {result.profile.kicker}
                </div>
              </div>
              <h1
                ref={resultHeadingRef}
                tabIndex={-1}
                className="mt-8 max-w-[760px] text-balance text-[clamp(2rem,5vw,3.7rem)] font-black leading-[1.02] tracking-[-0.065em] outline-none"
              >
                {result.profile.name}
              </h1>
              <p className="mt-5 max-w-[720px] text-pretty text-[15px] leading-7 text-muted-foreground sm:text-[17px] sm:leading-8">
                {result.profile.summary}
              </p>
              <blockquote className="mt-7 max-w-[760px] border-l-2 border-primary pl-4 text-[14px] font-semibold leading-7 text-foreground/82 sm:text-[15px]">
                {result.profile.portrait}
              </blockquote>
            </div>

            <aside className="self-start rounded-[24px] border border-border bg-card/82 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-2xl bg-primary/8 text-primary">
                  <Fingerprint aria-hidden size={21} weight="duotone" />
                </div>
                <div>
                  <h2 className="text-[16px] font-bold tracking-[-0.03em]">
                    응답 품질
                  </h2>
                  <p className="mt-0.5 text-[11px] text-muted-foreground">
                    해석의 확신도를 함께 보여줍니다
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
                    <span className="ml-0.5 text-[12px] text-muted-foreground">%</span>
                  </div>
                </div>
                <div className="rounded-2xl bg-muted/65 p-4">
                  <div className="text-[10px] font-semibold text-muted-foreground">
                    경계축
                  </div>
                  <div className="mt-2 text-[23px] font-black tracking-[-0.04em]">
                    {result.scoring.boundaryAxes.length}
                    <span className="ml-0.5 text-[12px] text-muted-foreground">개</span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>

        <div className="border-t border-border/75 bg-muted/22 px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
          <div className="flex items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
              <MapPin aria-hidden size={20} weight="duotone" />
            </div>
            <SectionHeading
              eyebrow="Reality fit"
              title={result.realityPlan.headline}
              description={result.realityPlan.summary}
            />
          </div>

          {enteredConstraints.length ? (
            <dl className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {enteredConstraints.map(([key, label]) => (
                <div key={key} className="rounded-[16px] border border-border bg-card px-4 py-3.5">
                  <dt className="text-[9px] font-bold uppercase tracking-[0.1em] text-muted-foreground">
                    {label}
                  </dt>
                  <dd className="mt-1.5 text-[12px] font-black">{constraints[key]}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <div className="mt-6 flex items-center gap-2 rounded-[16px] border border-dashed border-border bg-card/60 px-4 py-4 text-[12px] text-muted-foreground">
              <ShieldCheck aria-hidden size={18} weight="duotone" />
              입력한 현실 조건이 없어 선호 중심으로 추천했습니다.
            </div>
          )}

          {result.realityPlan.insights.length ? (
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {result.realityPlan.insights.map((insight) => (
                <article
                  key={insight.label}
                  className={cn("rounded-[18px] border p-4", insightToneStyles[insight.tone])}
                >
                  <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-[0.1em] text-muted-foreground">
                    <span className={cn("size-1.5 rounded-full", insightDotStyles[insight.tone])} />
                    {insight.label}
                  </div>
                  <h3 className="mt-2 text-[13px] font-black tracking-[-0.025em]">
                    {insight.title}
                  </h3>
                  <p className="mt-2 text-[11px] leading-5 text-muted-foreground">
                    {insight.description}
                  </p>
                </article>
              ))}
            </div>
          ) : null}
        </div>

        <div className="border-t border-border/75 px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
          <div className="flex items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-foreground text-background">
              <Briefcase aria-hidden size={20} weight="duotone" />
            </div>
            <SectionHeading
              eyebrow="Career matches"
              title="당신의 조건까지 반영한 직업 예시"
              description="직업명만 보지 말고 실제 보상 구조, 노동시간, 소득 변동과 주말 근무 조건을 함께 비교하세요."
            />
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            {result.careerMatches.map((career, index) => (
              <article key={career.id} className="rounded-[22px] border border-border bg-card p-5 sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[9px] font-black uppercase tracking-[0.12em] text-primary">
                      Match {index + 1}
                    </div>
                    <h3 className="mt-2 text-[17px] font-black tracking-[-0.035em]">
                      {career.title}
                    </h3>
                  </div>
                  <span
                    className={cn(
                      "shrink-0 rounded-full px-2.5 py-1.5 text-[9px] font-black",
                      career.fitScore >= 14
                        ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                        : career.fitScore >= 9
                          ? "bg-primary/8 text-primary"
                          : "bg-amber-500/10 text-amber-700 dark:text-amber-300",
                    )}
                  >
                    {career.fitLabel}
                  </span>
                </div>
                <p className="mt-3 text-[12px] leading-6 text-muted-foreground">
                  {career.description}
                </p>
                {career.constraintNotes.length ? (
                  <ul className="mt-4 grid gap-2 border-t border-border/70 pt-4">
                    {career.constraintNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2 text-[10px] leading-5 text-foreground/72">
                        <Check aria-hidden size={12} weight="bold" className="mt-1 shrink-0 text-primary" />
                        {note}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>
          <p className="mt-4 text-[10px] leading-5 text-muted-foreground">
            직업 예시는 방향을 구체화하기 위한 후보입니다. 실제 소득과 노동 조건은 경력, 조직, 지역에 따라 달라집니다.
          </p>
        </div>

        <div className="grid border-t border-border/75 md:grid-cols-2">
          <article className="border-b border-border/75 px-6 py-8 sm:px-10 md:border-b-0 md:border-r lg:px-14">
            <div className="flex items-center gap-2">
              <HouseLine aria-hidden size={19} weight="duotone" className="text-primary" />
              <h2 className="text-[16px] font-black tracking-[-0.035em]">잘 맞는 라이프스타일</h2>
            </div>
            <ul className="mt-5 grid gap-3">
              {result.profile.lifestyles.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[12px] leading-6 text-muted-foreground">
                  <ArrowRight aria-hidden size={14} weight="bold" className="mt-1.5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="px-6 py-8 sm:px-10 lg:px-14">
            <div className="flex items-center gap-2">
              <Flag aria-hidden size={19} weight="duotone" className="text-primary" />
              <h2 className="text-[16px] font-black tracking-[-0.035em]">일이 잘 풀리는 환경</h2>
            </div>
            <ul className="mt-5 grid gap-3">
              {result.profile.environments.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[12px] leading-6 text-muted-foreground">
                  <Check aria-hidden size={14} weight="bold" className="mt-1.5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="grid border-t border-border/75 bg-muted/20 md:grid-cols-2">
          <article className="border-b border-border/75 px-6 py-8 sm:px-10 md:border-b-0 md:border-r lg:px-14">
            <div className="flex items-center gap-2">
              <Lightning aria-hidden size={19} weight="duotone" className="text-primary" />
              <h2 className="text-[16px] font-black tracking-[-0.035em]">자연스럽게 발휘되는 강점</h2>
            </div>
            <ul className="mt-5 grid gap-3">
              {result.profile.strengths.map((item) => (
                <li key={item} className="rounded-[14px] border border-border bg-card px-4 py-3 text-[12px] font-semibold leading-5">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="px-6 py-8 sm:px-10 lg:px-14">
            <div className="flex items-center gap-2">
              <WarningCircle aria-hidden size={19} weight="duotone" className="text-amber-600 dark:text-amber-300" />
              <h2 className="text-[16px] font-black tracking-[-0.035em]">빠지기 쉬운 함정</h2>
            </div>
            <ul className="mt-5 grid gap-3">
              {result.profile.watchouts.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[12px] leading-6 text-muted-foreground">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>

        <div className="grid gap-4 border-t border-border/75 px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-2 lg:px-14">
          <article className="rounded-[22px] border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <Target aria-hidden size={18} weight="duotone" className="text-primary" />
              <h2 className="text-[15px] font-bold tracking-[-0.03em]">먼저 지킨 가치</h2>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {result.topValues.length ? (
                result.topValues.map((value) => (
                  <span key={value.id} className="rounded-full bg-primary/8 px-3 py-2 text-[11px] font-bold text-primary">
                    {value.title}
                  </span>
                ))
              ) : (
                <span className="text-[12px] text-muted-foreground">충분한 가치 응답이 없습니다.</span>
              )}
            </div>
            <p className="mt-5 text-[12px] leading-6 text-muted-foreground">
              여러 좋은 선택 사이에서도 끝까지 남기려 했던 가치입니다. 같은 유형 안에서도 이 우선순위가 실제 삶의 모양을 바꿉니다.
            </p>
          </article>

          <article className="rounded-[22px] border border-border bg-card p-6">
            <div className="flex items-center gap-2">
              <Path aria-hidden size={18} weight="duotone" className="text-primary" />
              <h2 className="text-[15px] font-bold tracking-[-0.03em]">당신 안의 긴장</h2>
            </div>
            <p className="mt-5 text-[12px] leading-6 text-muted-foreground">{result.conflict}</p>
          </article>
        </div>

        <div className="border-t border-border/75 px-6 py-8 sm:px-10 lg:px-14">
          <div className="mb-5">
            <div className="text-[10px] font-black uppercase tracking-[0.12em] text-primary">Your four directions</div>
            <h2 className="mt-2 text-[18px] font-black tracking-[-0.04em]">
              {result.profile.code}의 네 글자가 뜻하는 선택
            </h2>
          </div>
          <AxisLegend selectedCode={result.profile.code} />
        </div>

        <div className="border-t border-border/75 bg-muted/25 px-6 py-8 sm:px-10 lg:px-14">
          <div className="mb-5 flex items-center gap-2">
            <Target aria-hidden size={18} weight="duotone" className="text-primary" />
            <h2 className="text-[15px] font-bold tracking-[-0.03em]">네 축의 연속 점수</h2>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {result.axes.map((axis) => (
              <AxisScoreBar key={axis.key} axis={axis} />
            ))}
          </div>
        </div>

        <div className="border-t border-border/75 px-6 py-9 sm:px-10 lg:px-14">
          <div className="flex items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary/8 text-primary">
              <Flag aria-hidden size={20} weight="duotone" />
            </div>
            <SectionHeading eyebrow="Next moves" title="이 결과를 실제 삶으로 옮기는 세 단계" />
          </div>
          <ol className="mt-6 grid gap-3 md:grid-cols-3">
            {result.profile.nextSteps.map((item, index) => (
              <li key={item} className="rounded-[18px] border border-border bg-card p-5">
                <div className="text-[10px] font-black text-primary">0{index + 1}</div>
                <p className="mt-3 text-[12px] font-semibold leading-6">{item}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-3 border-t border-border/75 px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 sm:flex-row sm:px-10 lg:px-14">
          <Button type="button" onClick={handleCopy}>
            {copyState === "success" ? <Check aria-hidden size={18} weight="bold" /> : <Copy aria-hidden size={18} weight="bold" />}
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
          이 결과는 응답 패턴과 입력한 현실 조건을 규칙 기반으로 함께 해석한 탐색적 가이드입니다. 중요한 진로·재정 결정은 실제 경력과 시장 조건을 추가로 확인하세요.
        </p>
      </section>
    </motion.main>
  );
}
