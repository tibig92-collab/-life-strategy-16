import { AXES, AXIS_ORDER } from "@/data/axes";
import { TYPE_PROFILES } from "@/data/types";
import type { ScoringEngine } from "@/domain/scoring/scoring-engine";
import type {
  AssessmentAnswers,
  AssessmentQuestion,
  AxisKey,
  AxisScoreMap,
  AxisVector,
  Choice,
  ConsistencyQuestion,
  MaxDiffAnswer,
  ScoringResult,
  TypeCode,
  ValueItem,
  ValuePriority,
} from "@/types/assessment";

export const NORMALIZATION_SCALE = 15;
export const MAXDIFF_MULTIPLIER = 0.9;
export const BOUNDARY_DISTANCE = 8;

export const emptyAxisScores = (): AxisScoreMap => ({
  SO: 0,
  FA: 0,
  BD: 0,
  RM: 0,
});

export function addVector(
  target: AxisScoreMap,
  vector: AxisVector,
  multiplier = 1,
) {
  for (const axis of AXIS_ORDER) {
    target[axis] += (vector[axis] ?? 0) * multiplier;
  }
}

export function normalizeAxisScore(raw: number) {
  return Math.round(
    50 + Math.tanh(raw / NORMALIZATION_SCALE) * 45,
  );
}

export function normalizeAxisScores(raw: AxisScoreMap): AxisScoreMap {
  return Object.fromEntries(
    AXIS_ORDER.map((axis) => [axis, normalizeAxisScore(raw[axis])]),
  ) as AxisScoreMap;
}

export function determineType(scores: AxisScoreMap): TypeCode {
  const code = AXIS_ORDER.map((axis) =>
    scores[axis] >= 50 ? AXES[axis].rightCode : AXES[axis].leftCode,
  ).join("") as TypeCode;

  if (!(code in TYPE_PROFILES)) {
    throw new Error(`Unknown Life Strategy type code: ${code}`);
  }

  return code;
}

export function calculateBoundaryAxes(scores: AxisScoreMap): AxisKey[] {
  return AXIS_ORDER.filter(
    (axis) => Math.abs(scores[axis] - 50) < BOUNDARY_DISTANCE,
  );
}

export function calculateConsistency(
  answers: AssessmentAnswers,
  questions: ConsistencyQuestion[],
) {
  let matched = 0;
  let total = 0;

  for (const question of questions) {
    const base = answers[question.mirrorOf];
    const current = answers[question.id];
    if ((base !== "A" && base !== "B") || (current !== "A" && current !== "B")) {
      continue;
    }
    total += 1;
    if (question.mirrorMap[current] === base) {
      matched += 1;
    }
  }

  return {
    matched,
    total,
    percentage: total ? Math.round((matched / total) * 100) : 0,
  };
}

const isMaxDiffAnswer = (value: unknown): value is MaxDiffAnswer =>
  Boolean(
    value &&
      typeof value === "object" &&
      "best" in value &&
      "worst" in value,
  );

const isChoice = (value: unknown): value is Choice =>
  value === "A" || value === "B";

export class HeuristicScoringEngine implements ScoringEngine {
  readonly id = "heuristic-v1";
  readonly version = 1;

  scoreAssessment(
    answers: AssessmentAnswers,
    questions: AssessmentQuestion[],
    values: Record<string, ValueItem>,
  ): ScoringResult {
    const rawAxisScores = emptyAxisScores();
    const valueScores: Record<string, number> = {};

    for (const question of questions) {
      const answer = answers[question.id];

      if (question.questionType === "maxdiff") {
        if (
          !isMaxDiffAnswer(answer) ||
          !answer.best ||
          !answer.worst ||
          answer.best === answer.worst
        ) {
          continue;
        }

        const best = values[answer.best];
        const worst = values[answer.worst];
        if (!best || !worst) {
          continue;
        }

        addVector(rawAxisScores, best.axisVector, MAXDIFF_MULTIPLIER);
        addVector(rawAxisScores, worst.axisVector, -MAXDIFF_MULTIPLIER);
        valueScores[answer.best] = (valueScores[answer.best] ?? 0) + 2;
        valueScores[answer.worst] = (valueScores[answer.worst] ?? 0) - 2;
        continue;
      }

      if (!isChoice(answer)) {
        continue;
      }

      const vector =
        answer === "A"
          ? question.optionA.axisVector
          : question.optionB.axisVector;
      addVector(rawAxisScores, vector);
    }

    const normalizedAxisScores = normalizeAxisScores(rawAxisScores);
    const consistencyQuestions = questions.filter(
      (question): question is ConsistencyQuestion =>
        question.questionType === "consistency",
    );
    const valuePriorities = Object.entries(valueScores)
      .sort(([, first], [, second]) => second - first)
      .flatMap(([id, score]): ValuePriority[] => {
        const value = values[id];
        return value ? [{ ...value, score }] : [];
      });

    return {
      rawAxisScores,
      normalizedAxisScores,
      valuePriorities,
      consistency: calculateConsistency(answers, consistencyQuestions),
      typeCode: determineType(normalizedAxisScores),
      boundaryAxes: calculateBoundaryAxes(normalizedAxisScores),
    };
  }
}

export const heuristicScoringEngine = new HeuristicScoringEngine();
