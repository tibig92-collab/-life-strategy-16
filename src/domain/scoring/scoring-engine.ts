import type {
  AssessmentAnswers,
  AssessmentQuestion,
  ScoringResult,
  ValueItem,
} from "@/types/assessment";

export interface ScoringEngine {
  readonly id: string;
  readonly version: number;
  scoreAssessment(
    answers: AssessmentAnswers,
    questions: AssessmentQuestion[],
    values: Record<string, ValueItem>,
  ): ScoringResult;
}
