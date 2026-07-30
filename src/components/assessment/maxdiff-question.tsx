import { MaxDiffCard } from "@/components/assessment/maxdiff-card";
import { VALUE_ITEMS } from "@/data/values";
import { updateMaxDiffAnswer } from "@/store/use-assessment-store";
import type {
  MaxDiffAnswer,
  MaxDiffQuestion as MaxDiffQuestionType,
} from "@/types/assessment";

interface MaxDiffQuestionProps {
  question: MaxDiffQuestionType;
  answer: MaxDiffAnswer | undefined;
  onAnswer: (answer: MaxDiffAnswer) => void;
}

export function MaxDiffQuestion({
  question,
  answer,
  onAnswer,
}: MaxDiffQuestionProps) {
  return (
    <div>
      <div className="mb-7">
        <div className="text-[11px] font-bold uppercase tracking-[0.11em] text-muted-foreground">
          가치 비교 · 가장 중요 1개 + 가장 덜 중요 1개
        </div>
        <h2
          id="question-title"
          className="mt-3 max-w-[840px] text-balance text-[clamp(1.75rem,4.2vw,3.25rem)] font-black leading-[1.08] tracking-[-0.06em]"
        >
          {question.title}
        </h2>
        <p className="mt-4 max-w-[760px] text-pretty text-[14px] leading-7 text-muted-foreground sm:text-[15px]">
          {question.description}
        </p>
      </div>

      <div
        className="grid gap-3 md:grid-cols-2"
        role="group"
        aria-labelledby="question-title"
      >
        {question.optionIds.map((valueId) => {
          const value = VALUE_ITEMS[valueId];
          return (
            <MaxDiffCard
              key={value.id}
              value={value}
              isBest={answer?.best === value.id}
              isWorst={answer?.worst === value.id}
              onBest={() =>
                onAnswer(updateMaxDiffAnswer(answer, "best", value.id))
              }
              onWorst={() =>
                onAnswer(updateMaxDiffAnswer(answer, "worst", value.id))
              }
            />
          );
        })}
      </div>
    </div>
  );
}
