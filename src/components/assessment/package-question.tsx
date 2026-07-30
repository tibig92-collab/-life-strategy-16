import { PackageCard } from "@/components/assessment/package-card";
import type {
  Choice,
  ConsistencyQuestion,
  PackageQuestion as PackageQuestionType,
} from "@/types/assessment";

interface PackageQuestionProps {
  question: PackageQuestionType | ConsistencyQuestion;
  answer: Choice | undefined;
  onAnswer: (answer: Choice) => void;
}

export function PackageQuestion({
  question,
  answer,
  onAnswer,
}: PackageQuestionProps) {
  return (
    <div>
      <div className="mb-7">
        <div className="text-[11px] font-bold uppercase tracking-[0.11em] text-muted-foreground">
          {question.phase} · 더 원하는 삶 하나를 선택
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
        <PackageCard
          choice="A"
          lifePackage={question.optionA}
          selected={answer === "A"}
          onSelect={() => onAnswer("A")}
        />
        <PackageCard
          choice="B"
          lifePackage={question.optionB}
          selected={answer === "B"}
          onSelect={() => onAnswer("B")}
        />
      </div>
    </div>
  );
}
