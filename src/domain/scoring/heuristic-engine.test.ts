import { describe, expect, it } from "vitest";

import {
  CONSISTENCY_QUESTIONS,
  PACKAGE_QUESTIONS,
  QUESTION_COUNT,
  QUESTIONS,
} from "@/data/questions";
import { TYPE_PROFILES } from "@/data/types";
import { VALUE_ITEMS } from "@/data/values";
import {
  calculateBoundaryAxes,
  calculateConsistency,
  determineType,
  heuristicScoringEngine,
  normalizeAxisScore,
} from "@/domain/scoring/heuristic-engine";
import {
  isQuestionComplete,
  updateMaxDiffAnswer,
} from "@/store/use-assessment-store";
import type {
  AssessmentAnswers,
  AxisScoreMap,
  MaxDiffAnswer,
} from "@/types/assessment";

describe("assessment contracts", () => {
  it("keeps the inherited 36-question structure", () => {
    expect(QUESTION_COUNT).toBe(36);
    expect(QUESTIONS.filter((q) => q.questionType === "maxdiff")).toHaveLength(
      8,
    );
    expect(PACKAGE_QUESTIONS).toHaveLength(24);
    expect(CONSISTENCY_QUESTIONS).toHaveLength(4);
  });

  it("requires different best and worst values to complete MaxDiff", () => {
    const question = QUESTIONS[0];
    expect(
      isQuestionComplete(question, {
        best: "income_stability",
        worst: null,
      }),
    ).toBe(false);
    expect(
      isQuestionComplete(question, {
        best: "income_stability",
        worst: "income_stability",
      }),
    ).toBe(false);
    expect(
      isQuestionComplete(question, {
        best: "income_stability",
        worst: "autonomy",
      }),
    ).toBe(true);
  });

  it("clears the opposite MaxDiff selection when the same value is picked", () => {
    const current: MaxDiffAnswer = {
      best: "income_stability",
      worst: "autonomy",
    };
    expect(updateMaxDiffAnswer(current, "worst", "income_stability")).toEqual({
      best: null,
      worst: "income_stability",
    });
  });

  it("accepts exactly one package choice", () => {
    const question = PACKAGE_QUESTIONS[0];
    expect(isQuestionComplete(question, "A")).toBe(true);
    expect(isQuestionComplete(question, "B")).toBe(true);
    expect(isQuestionComplete(question, undefined)).toBe(false);
  });
});

describe("heuristic scoring", () => {
  it("calculates raw package vectors without UI knowledge", () => {
    const result = heuristicScoringEngine.scoreAssessment(
      { q1: "A" },
      QUESTIONS,
      VALUE_ITEMS,
    );
    expect(result.rawAxisScores).toEqual({ SO: 0, FA: -2, BD: 0, RM: 0 });
  });

  it("normalizes all raw scores into the inherited 5–95 range", () => {
    expect(normalizeAxisScore(-1000)).toBe(5);
    expect(normalizeAxisScore(0)).toBe(50);
    expect(normalizeAxisScore(1000)).toBe(95);
  });

  it("uses 50 as the right-side type boundary", () => {
    const middle: AxisScoreMap = { SO: 50, FA: 50, BD: 50, RM: 50 };
    const below: AxisScoreMap = { SO: 49, FA: 49, BD: 49, RM: 49 };
    expect(determineType(middle)).toBe("OADM");
    expect(determineType(below)).toBe("SFBR");
  });

  it("flags scores within eight points of 50 as boundary axes", () => {
    expect(
      calculateBoundaryAxes({ SO: 43, FA: 42, BD: 57, RM: 58 }),
    ).toEqual(["SO", "BD"]);
  });

  it("calculates consistency through each mirror map", () => {
    expect(
      calculateConsistency(
        { q1: "A", c1: "B" },
        CONSISTENCY_QUESTIONS,
      ),
    ).toEqual({ matched: 1, total: 1, percentage: 100 });
  });

  it("reproduces the legacy browser reference result", () => {
    const answers: AssessmentAnswers = {
      m1: { best: "income_stability", worst: "autonomy" },
      m2: { best: "time", worst: "upside" },
      m3: { best: "structure", worst: "calm" },
      m4: { best: "income_stability", worst: "time" },
      m5: { best: "upside", worst: "autonomy" },
      m6: { best: "structure", worst: "recognition" },
      m7: { best: "belonging", worst: "mobility" },
      m8: { best: "upside", worst: "autonomy" },
    };

    for (const question of [
      ...PACKAGE_QUESTIONS,
      ...CONSISTENCY_QUESTIONS,
    ]) {
      answers[question.id] = "A";
    }

    const result = heuristicScoringEngine.scoreAssessment(
      answers,
      QUESTIONS,
      VALUE_ITEMS,
    );

    expect(result.typeCode).toBe("SFBR");
    expect(result.normalizedAxisScores).toEqual({
      SO: 20,
      FA: 12,
      BD: 32,
      RM: 17,
    });
    expect(result.consistency.percentage).toBe(0);
  });
});

describe("type catalog", () => {
  it("contains every possible four-axis type code", () => {
    expect(Object.keys(TYPE_PROFILES).sort()).toEqual(
      [
        "SFBR",
        "SFBM",
        "SFDR",
        "SFDM",
        "SABR",
        "SABM",
        "SADR",
        "SADM",
        "OFBR",
        "OFBM",
        "OFDR",
        "OFDM",
        "OABR",
        "OABM",
        "OADR",
        "OADM",
      ].sort(),
    );
  });
});
