import { describe, expect, it } from "vitest";

import {
  createInitialPersistedState,
  migrateLegacyAssessment,
  parsePersistedAssessment,
  serializePersistedAssessment,
} from "@/store/persistence";

describe("assessment persistence", () => {
  it("restores a valid saved response", () => {
    const initial = createInitialPersistedState();
    const serialized = serializePersistedAssessment({
      ...initial,
      screen: "quiz",
      index: 4,
      answers: {
        m1: { best: "income_stability", worst: "autonomy" },
      },
    });

    expect(parsePersistedAssessment(serialized)).toMatchObject({
      schemaVersion: 1,
      screen: "quiz",
      index: 4,
      answers: {
        m1: { best: "income_stability", worst: "autonomy" },
      },
    });
  });

  it("rejects malformed or incompatible saved responses", () => {
    expect(parsePersistedAssessment("{not-json")).toBeNull();
    expect(
      parsePersistedAssessment(
        JSON.stringify({ schemaVersion: 99, answers: {} }),
      ),
    ).toBeNull();
  });

  it("migrates the inherited localStorage shape", () => {
    const legacyAnswers = Object.fromEntries(
      Array.from({ length: 36 }, (_, index) => [`answer-${index}`, "A"]),
    );
    const migrated = migrateLegacyAssessment(
      JSON.stringify({
        index: 35,
        started: false,
        answers: legacyAnswers,
        constraints: {
          "월 최소 필요소득": "350만~500만 원",
        },
      }),
    );

    expect(migrated).toMatchObject({
      schemaVersion: 1,
      screen: "result",
      index: 35,
      constraints: {
        minIncome: "350만~500만 원",
      },
    });
  });
});
