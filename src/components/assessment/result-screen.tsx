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
          <div className="relative">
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

          </div>
        </div>

        <div className="border-t border-border/75 bg-muted/20 px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
          <div className="mb-6">
            <div className="text-[10px] font-black uppercase tracking-[0.14em] text-primary">
              {result.profile.code} at a glance
            </div>
            <h2 className="mt-2 break-keep text-[clamp(1.45rem,3.8vw,2.2rem)] font-black tracking-[-0.05em]">
              네 글자의 뜻과 점수를 먼저 확인하세요
            </h2>
            <p className="mt-2 max-w-[760px] text-[12px] leading-6 text-muted-foreground sm:text-[13px]">
              글자는 네 축에서 더 선호한 방향이고, 점수는 그 방향이 얼마나 분명했는지 보여줍니다. 이후의 모든 해석은 이 네 축을 바탕으로 합니다.
            </p>
          </div>
          <AxisLegend selectedCode={result.profile.code} />
          <div className="mt-6 grid gap-3 border-t border-border/70 pt-6 md:grid-cols-2">
            {result.axes.map((axis) => (
              <AxisScoreBar key={axis.key} axis={axis} />
            ))}
          </div>
          <aside className="mt-6 grid gap-4 rounded-[20px] border border-border bg-card p-5 shadow-sm sm:p-6 md:grid-cols-[1.5fr_0.5fr] md:items-center">
            <div className="flex items-start gap-3">
              <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary/8 text-primary">
                <Fingerprint aria-hidden size={21} weight="duotone" />
              </div>
              <div>
                <h2 className="text-[15px] font-bold tracking-[-0.03em]">응답 품질</h2>
                <p className="mt-1 text-[12px] leading-6 text-foreground/80">{result.reliabilityText}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-2xl bg-muted/65 p-3.5">
                <div className="text-[9px] font-semibold text-muted-foreground">일관성</div>
                <div className="mt-1 text-[20px] font-black tracking-[-0.04em]">
                  {result.scoring.consistency.percentage}<span className="ml-0.5 text-[10px] text-muted-foreground">%</span>
                </div>
              </div>
              <div className="rounded-2xl bg-muted/65 p-3.5">
                <div className="text-[9px] font-semibold text-muted-foreground">경계축</div>
                <div className="mt-1 text-[20px] font-black tracking-[-0.04em]">
                  {result.scoring.boundaryAxes.length}<span className="ml-0.5 text-[10px] text-muted-foreground">개</span>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="border-t border-border/75 bg-muted/22 px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
          <div className="flex items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
              <MapPin aria-hidden size={20} weight="duotone" />
            </div>
            <SectionHeading
              eyebrow="Reality check · 추천 필터"
              title="원하는 삶을 지키기 위한 현실 기준"
              description="유형을 다시 채점하는 영역이 아닙니다. 처음 입력한 생활 조건으로 추천 직업을 걸러내고, 원하는 방향과 충돌할 수 있는 지점을 표시합니다."
            />
          </div>

          <div className="mt-6 rounded-[20px] border border-primary/18 bg-primary/[0.045] p-5 sm:p-6">
            <div className="text-[9px] font-black uppercase tracking-[0.12em] text-primary">
              당신에게 필요한 현실 전략
            </div>
            <h3 className="mt-2 break-keep text-[17px] font-black tracking-[-0.035em] sm:text-[19px]">
              {result.realityPlan.headline}
            </h3>
            <p className="mt-2 text-[11px] leading-5 text-muted-foreground sm:text-[12px] sm:leading-6">
              {result.realityPlan.summary}
            </p>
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
            <div className="mt-6">
              <h3 className="mb-3 text-[12px] font-black tracking-[-0.02em]">조건별 판정</h3>
              <div className="grid gap-3 md:grid-cols-2">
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
            </div>
          ) : null}
        </div>

        <div className="border-t border-border/75 px-6 py-9 sm:px-10 sm:py-11 lg:px-14">
          <div className="flex items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-foreground text-background">
              <Briefcase aria-hidden size={20} weight="duotone" />
            </div>
            <SectionHeading
              eyebrow="Career deep dive"
              title="상위 세 경로를 실제 일의 형태까지 비교했습니다"
              description="유형 코드만 보고 직업명을 붙인 목록이 아닙니다. 왜 맞는지, 실제로 무슨 일을 하는지, 어떤 버전을 골라야 하는지, 어떻게 작게 시험할지까지 함께 보세요."
            />
          </div>

          <div className="mt-6 grid gap-4">
            {result.careerMatches.map((career, index) => (
              <article key={career.id} className="rounded-[22px] border border-border bg-card p-5 shadow-[0_1px_2px_rgba(16,24,40,0.025)] sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[9px] font-black uppercase tracking-[0.12em] text-primary">
                      Match 0{index + 1}
                    </div>
                    <h3 className="mt-2 text-[19px] font-black tracking-[-0.04em] sm:text-[22px]">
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

                <div className="mt-5 rounded-[16px] bg-primary/[0.045] p-4">
                  <div className="text-[9px] font-black uppercase tracking-[0.1em] text-primary">왜 당신과 맞나</div>
                  <p className="mt-2 text-[12px] font-semibold leading-6 text-foreground/85">
                    {career.whyItFits}
                  </p>
                </div>

                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  <div>
                    <h4 className="text-[11px] font-black tracking-[-0.02em]">실제로 자주 하는 일</h4>
                    <ul className="mt-3 grid gap-2">
                      {career.workExamples.map((work) => (
                        <li key={work} className="flex items-start gap-2 text-[11px] leading-5 text-muted-foreground">
                          <Check aria-hidden size={12} weight="bold" className="mt-1 shrink-0 text-primary" />
                          {work}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-black tracking-[-0.02em]">당신에게 맞는 직무 버전</h4>
                    <p className="mt-3 text-[11px] leading-5 text-muted-foreground">{career.bestVersion}</p>
                  </div>
                </div>

                {career.constraintNotes.length ? (
                  <ul className="mt-5 flex flex-wrap gap-2 border-t border-border/70 pt-5">
                    {career.constraintNotes.map((note) => (
                      <li key={note} className="rounded-full bg-muted px-3 py-2 text-[9px] font-bold text-foreground/72">
                        {note}
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  <div className="rounded-[15px] border border-border p-4">
                    <h4 className="text-[9px] font-black uppercase tracking-[0.1em] text-muted-foreground">진입 경로</h4>
                    <p className="mt-2 text-[10px] leading-5">{career.entryRoute}</p>
                  </div>
                  <div className="rounded-[15px] border border-amber-500/20 bg-amber-500/[0.04] p-4">
                    <h4 className="text-[9px] font-black uppercase tracking-[0.1em] text-amber-700 dark:text-amber-300">확인할 위험</h4>
                    <p className="mt-2 text-[10px] leading-5">{career.riskNote}</p>
                  </div>
                  <div className="rounded-[15px] border border-emerald-500/20 bg-emerald-500/[0.04] p-4">
                    <h4 className="text-[9px] font-black uppercase tracking-[0.1em] text-emerald-700 dark:text-emerald-300">작게 해볼 실험</h4>
                    <p className="mt-2 text-[10px] leading-5">{career.trialAction}</p>
                  </div>
                </div>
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

        <div className="border-t border-border/75 px-6 py-9 sm:px-10 lg:px-14">
          <div className="flex items-start gap-3">
            <div className="grid size-10 shrink-0 place-items-center rounded-2xl bg-primary/8 text-primary">
              <Flag aria-hidden size={20} weight="duotone" />
            </div>
            <SectionHeading
              eyebrow="Next moves · 90-day plan"
              title="읽고 끝내지 않는 3단계 실행 계획"
              description="각 단계에는 할 일뿐 아니라 왜 필요한지와 완료 기준까지 넣었습니다. 세 가지를 동시에 하지 말고 순서대로 진행하세요."
            />
          </div>
          <ol className="mt-6 grid gap-4">
            {result.nextMoves.map((move, index) => (
              <li key={move.title} className="rounded-[20px] border border-border bg-card p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-black text-primary-foreground">
                    0{index + 1}
                  </span>
                  <div>
                    <div className="text-[9px] font-black uppercase tracking-[0.1em] text-primary">{move.horizon}</div>
                    <h3 className="mt-1 text-[15px] font-black tracking-[-0.03em]">{move.title}</h3>
                  </div>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  <div className="rounded-[14px] bg-muted/60 p-4">
                    <div className="text-[9px] font-black uppercase tracking-[0.1em] text-muted-foreground">구체적으로 할 일</div>
                    <p className="mt-2 text-[11px] font-semibold leading-5">{move.action}</p>
                  </div>
                  <div className="rounded-[14px] bg-muted/60 p-4">
                    <div className="text-[9px] font-black uppercase tracking-[0.1em] text-muted-foreground">왜 필요한가</div>
                    <p className="mt-2 text-[11px] leading-5 text-foreground/78">{move.why}</p>
                  </div>
                  <div className="rounded-[14px] border border-emerald-500/20 bg-emerald-500/[0.045] p-4">
                    <div className="text-[9px] font-black uppercase tracking-[0.1em] text-emerald-700 dark:text-emerald-300">완료 기준</div>
                    <p className="mt-2 text-[11px] leading-5 text-foreground/78">{move.doneWhen}</p>
                  </div>
                </div>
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
