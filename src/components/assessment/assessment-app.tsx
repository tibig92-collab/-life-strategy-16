"use client";

import { Warning } from "@phosphor-icons/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";

import { AppHeader } from "@/components/assessment/app-header";
import { IntroScreen } from "@/components/assessment/intro-screen";
import { QuizShell } from "@/components/assessment/quiz-shell";
import { ResultScreen } from "@/components/assessment/result-screen";
import { Button } from "@/components/ui/button";
import { useAssessmentStore } from "@/store/use-assessment-store";

export function AssessmentApp() {
  const store = useAssessmentStore();
  const reducedMotion = useReducedMotion();
  const [showResetDialog, setShowResetDialog] = useState(false);

  if (!store.hydrated) {
    return (
      <div className="min-h-svh">
        <div className="mx-auto flex w-full max-w-[1120px] items-center gap-3 px-4 py-4 sm:px-6 sm:py-6">
          <div className="size-10 animate-pulse rounded-[14px] bg-muted motion-reduce:animate-none" />
          <div className="h-4 w-36 animate-pulse rounded-full bg-muted motion-reduce:animate-none" />
        </div>
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6">
          <div className="h-[620px] animate-pulse rounded-[28px] border border-border bg-panel shadow-panel motion-reduce:animate-none" />
        </div>
      </div>
    );
  }

  const confirmReset = () => {
    store.restart();
    setShowResetDialog(false);
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <div className="min-h-svh">
      <AppHeader
        showReset={store.screen !== "intro"}
        onReset={() => setShowResetDialog(true)}
      />

      <AnimatePresence mode="wait" initial={false}>
        {store.screen === "intro" ? (
          <IntroScreen
            key="intro"
            constraints={store.constraints}
            onConstraintsChange={store.setConstraints}
            onStart={store.start}
          />
        ) : null}

        {store.screen === "quiz" ? (
          <QuizShell
            key="quiz"
            index={store.index}
            answer={store.currentAnswer}
            canProceed={store.canProceed}
            onAnswer={store.answer}
            onBack={store.back}
            onNext={store.next}
            onFinish={store.showResult}
          />
        ) : null}

        {store.screen === "result" ? (
          <ResultScreen
            key="result"
            answers={store.answers}
            constraints={store.constraints}
            onRestart={() => setShowResetDialog(true)}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {showResetDialog ? (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-center bg-background/62 p-4 backdrop-blur-md"
            role="presentation"
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setShowResetDialog(false);
            }}
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="reset-title"
              aria-describedby="reset-description"
              initial={
                reducedMotion ? false : { opacity: 0, scale: 0.97, y: 8 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: 6 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-[420px] rounded-[24px] border border-border bg-card p-6 shadow-[0_32px_100px_-32px_rgba(15,23,42,0.45)]"
            >
              <div className="grid size-11 place-items-center rounded-2xl bg-amber-500/10 text-amber-700 dark:text-amber-300">
                <Warning aria-hidden size={22} weight="duotone" />
              </div>
              <h2
                id="reset-title"
                className="mt-5 text-[20px] font-black tracking-[-0.045em]"
              >
                처음부터 다시 시작할까요?
              </h2>
              <p
                id="reset-description"
                className="mt-2 text-[13px] leading-6 text-muted-foreground"
              >
                이 기기에 저장된 현재 응답과 결과가 모두 지워집니다.
              </p>
              <div className="mt-7 flex justify-end gap-2">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowResetDialog(false)}
                >
                  취소
                </Button>
                <Button type="button" onClick={confirmReset}>
                  다시 시작
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
