import { z } from "zod";

import type {
  PersistedAssessmentState,
  QuestionAnswer,
} from "@/types/assessment";

export const ASSESSMENT_STORAGE_KEY = "lifeStrategy16StateV10";
export const LEGACY_STORAGE_KEY = "lifeStrategy16StateV9";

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
  schemaVersion: z.literal(9),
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
  schemaVersion: 9,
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

    const legacyConstraints =
      legacy.constraints && typeof legacy.constraints === "object"
        ? (legacy.constraints as Record<string, unknown>)
        : {};
    const constraintValue = (currentKey: string, inheritedKey: string) => {
      const value =
        legacyConstraints[currentKey] ?? legacyConstraints[inheritedKey];
      return typeof value === "string" ? value : "";
    };

    return {
      schemaVersion: 9,
      screen: "intro",
      index: 0,
      answers: {},
      constraints: {
        minIncome: constraintValue("minIncome", "월 최소 필요소득"),
        maxHours: constraintValue("maxHours", "최대 주당 노동시간"),
        variance: constraintValue("variance", "소득 변동 허용"),
        weekend: constraintValue("weekend", "야간·주말 근무"),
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
