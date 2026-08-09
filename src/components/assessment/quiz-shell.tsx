"use client";

import { ArrowLeft, ArrowRight, Check } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect } from "react";

import { MaxDiffQuestion } from "@/components/assessment/maxdiff-question";
import { PackageQuestion } from "@/components/assessment/package-question";
import { Progress } from "@/components/assessment/progress";
import { Button } from "@/components/ui/button";
import { QUESTIONS } from "@/data/questions";
import type {
  Choice,
  MaxDiffAnswer,
  QuestionAnswer,
} from "@/types/assessment";

interface QuizShellProps {
  index: number;
  answer: QuestionAnswer | undefined;
  canProceed: boolean;
  onAnswer: (questionId: string, answer: QuestionAnswer) => void;
  onBack: () => void;
  onNext: () => void;
  onFinish: () => void;
}

export function QuizShell({
  index,
  answer,
  canProceed,
  onAnswer,
  onBack,
  onNext,
  onFinish,
}: QuizShellProps) {
  const question = QUESTIONS[index];
  const isLast = index === QUESTIONS.length - 1;
  const reducedMotion = useReducedMotion();
  const isWaitingForWorstValue =
    question.questionType === "maxdiff" &&
    answer !== undefined &&
    typeof answer !== "string" &&
    Boolean((answer as MaxDiffAnswer).best) &&
    !(answer as MaxDiffAnswer).worst;

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [index, reducedMotion]);

  const handleContinue = () => {
    if (!canProceed) return;
    if (isLast) onFinish();
    else onNext();
  };

  return (
    <main className="mx-auto w-full max-w-[1120px] px-3 pb-10 sm:px-6 sm:pb-16">
      <section className="overflow-hidden rounded-[26px] border border-white/70 bg-panel shadow-panel backdrop-blur-2xl dark:border-white/8">
        <Progress index={index} total={QUESTIONS.length} phase={question.phase} />

        <div className="min-h-[560px] px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
          <div aria-live="polite" className="sr-only">
            {QUESTIONS.length}문항 중 {index + 1}번째, {question.phase}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={question.id}
              initial={
                reducedMotion ? false : { opacity: 0, x: 18, filter: "blur(3px)" }
              }
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: -12, filter: "blur(2px)" }
              }
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              {question.questionType === "maxdiff" ? (
                <MaxDiffQuestion
                  question={question}
                  answer={
                    answer && typeof answer !== "string"
                      ? (answer as MaxDiffAnswer)
                      : undefined
                  }
                  onAnswer={(nextAnswer) =>
                    onAnswer(question.id, nextAnswer)
                  }
                />
              ) : (
                <PackageQuestion
                  question={question}
                  answer={
                    answer === "A" || answer === "B"
                      ? (answer as Choice)
                      : undefined
                  }
                  onAnswer={(nextAnswer) =>
                    onAnswer(question.id, nextAnswer)
                  }
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </section>

      <footer className="mt-3 flex items-center justify-between gap-3 rounded-[22px] border border-border/75 bg-panel/94 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 shadow-panel backdrop-blur-2xl sm:px-8">
        <Button
          type="button"
          variant="ghost"
          onClick={onBack}
          disabled={index === 0}
        >
          <ArrowLeft aria-hidden size={18} weight="bold" />
          이전
        </Button>

        <div
          className="hidden text-center text-[11px] font-medium text-muted-foreground sm:block"
          aria-live="polite"
        >
          {canProceed
            ? "선택이 저장됐습니다"
            : question.questionType === "maxdiff"
              ? "두 항목을 모두 선택하세요"
              : "원하는 패키지를 선택하세요"}
        </div>

        <Button
          type="button"
          variant={canProceed ? "default" : "secondary"}
          onClick={handleContinue}
          disabled={!canProceed}
        >
          {isWaitingForWorstValue
            ? "포기할 가치 선택 필요"
            : isLast
              ? "결과 보기"
              : "다음"}
          {isWaitingForWorstValue ? null : isLast ? (
            <Check aria-hidden size={18} weight="bold" />
          ) : (
            <ArrowRight aria-hidden size={18} weight="bold" />
          )}
        </Button>
      </footer>
    </main>
  );
}
