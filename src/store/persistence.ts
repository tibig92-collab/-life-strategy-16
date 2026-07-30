import { z } from "zod";

import type {
  PersistedAssessmentState,
  QuestionAnswer,
} from "@/types/assessment";

export const ASSESSMENT_STORAGE_KEY = "lifeStrategy16StateV2";
export const LEGACY_STORAGE_KEY = "lifeStrategy16State";

const maxDiffAnswerSchema = z
  .object({
    best: z.string().nullable(),
    worst: z.string().nullable(),
  })
  .refine(({ best, worst }) => !best || !worst || best !== worst);

const questionAnswerSchema = z.union([
  z.literal("A"),
  z.literal("B"),
  maxDiffAnswerSchema,
]);

const persistedAssessmentSchema = z.object({
  schemaVersion: z.literal(1),
  screen: z.enum(["intro", "quiz", "result"]),
  index: z.number().int().min(0).max(35),
  answers: z.record(z.string(), questionAnswerSchema),
  constraints: z.object({
    minIncome: z.string(),
    maxHours: z.string(),
    variance: z.string(),
    weekend: z.string(),
  }),
  updatedAt: z.string(),
});

export const createInitialPersistedState = (): PersistedAssessmentState => ({
  schemaVersion: 1,
  screen: "intro",
  index: 0,
  answers: {},
  constraints: {
    minIncome: "",
    maxHours: "",
    variance: "",
    weekend: "",
  },
  updatedAt: new Date(0).toISOString(),
});

export function parsePersistedAssessment(
  value: string | null,
): PersistedAssessmentState | null {
  if (!value) return null;

  try {
    const parsed = persistedAssessmentSchema.safeParse(JSON.parse(value));
    return parsed.success
      ? (parsed.data as PersistedAssessmentState)
      : null;
  } catch {
    return null;
  }
}

export function migrateLegacyAssessment(
  value: string | null,
): PersistedAssessmentState | null {
  if (!value) return null;

  try {
    const legacy = JSON.parse(value) as {
      index?: unknown;
      answers?: unknown;
      constraints?: unknown;
      started?: unknown;
    };
    if (
      !legacy ||
      typeof legacy !== "object" ||
      typeof legacy.index !== "number" ||
      !Number.isInteger(legacy.index) ||
      legacy.index < 0 ||
      legacy.index > 35 ||
      !legacy.answers ||
      typeof legacy.answers !== "object"
    ) {
      return null;
    }

    const answers = Object.fromEntries(
      Object.entries(legacy.answers).filter(([, answer]) =>
        isQuestionAnswer(answer),
      ),
    );
    const legacyConstraints =
      legacy.constraints && typeof legacy.constraints === "object"
        ? (legacy.constraints as Record<string, unknown>)
        : {};
    const constraintValue = (key: string) =>
      typeof legacyConstraints[key] === "string"
        ? legacyConstraints[key]
        : "";
    const answerCount = Object.keys(answers).length;

    return {
      schemaVersion: 1,
      screen:
        legacy.started === true
          ? "quiz"
          : answerCount >= 36
            ? "result"
            : "intro",
      index: legacy.index,
      answers,
      constraints: {
        minIncome: constraintValue("월 최소 필요소득"),
        maxHours: constraintValue("최대 주당 노동시간"),
        variance: constraintValue("소득 변동 허용"),
        weekend: constraintValue("야간·주말 근무"),
      },
      updatedAt: new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function serializePersistedAssessment(
  state: Omit<PersistedAssessmentState, "updatedAt">,
) {
  return JSON.stringify({
    ...state,
    updatedAt: new Date().toISOString(),
  });
}

export function isQuestionAnswer(value: unknown): value is QuestionAnswer {
  return questionAnswerSchema.safeParse(value).success;
}
