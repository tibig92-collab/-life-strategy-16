import { describe, expect, it } from "vitest";

import {
  CONSISTENCY_QUESTIONS,
  MAXDIFF_QUESTIONS,
  PACKAGE_QUESTIONS,
  QUESTION_COUNT,
  QUESTIONS,
} from "@/data/questions";
import { CAREER_CATALOG } from "@/data/careers";
import { CAREER_PLAYBOOKS } from "@/data/career-playbooks";
import { TYPE_PROFILES } from "@/data/types";
import { VALUE_ITEMS } from "@/data/values";
import {
  buildCareerMatches,
  buildRealityPlan,
} from "@/domain/results/type-engine";
import {
  calculateBoundaryAxes,
  calculateConsistency,
  determineType,
  heuristicScoringEngine,
  normalizeAxisScore,
} from "@/domain/scoring/heuristic-engine";
import {
  isQuestionComplete,
  resetMaxDiffAnswer,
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

  it("shows 32 distinct value choices without repeating an option", () => {
    const optionIds = MAXDIFF_QUESTIONS.flatMap(
      (question) => question.optionIds,
    );
    const optionTitles = MAXDIFF_QUESTIONS.flatMap((question) =>
      question.optionIds.map((id) => question.optionCopy[id].title),
    );

    expect(optionIds).toHaveLength(32);
    expect(new Set(optionIds)).toHaveLength(32);
    expect(new Set(optionTitles)).toHaveLength(32);
    expect(optionIds.every((id) => id in VALUE_ITEMS)).toBe(true);
  });

  it("keeps every displayed value title aligned with its scoring value", () => {
    for (const question of MAXDIFF_QUESTIONS) {
      for (const id of question.optionIds) {
        expect(question.optionCopy[id].title).toBe(VALUE_ITEMS[id].title);
        expect(question.optionCopy[id].description).toBe(
          VALUE_ITEMS[id].description,
        );
      }
    }
  });

  it("keeps each value question inside one explicit answer unit", () => {
    expect(
      new Set(MAXDIFF_QUESTIONS.map((question) => question.answerUnit)),
    ).toHaveLength(8);
    expect(
      new Set(MAXDIFF_QUESTIONS.map((question) => question.description)),
    ).toHaveLength(8);

    const [lifeCondition, day, decade, growth, , , , criteria] =
      MAXDIFF_QUESTIONS;

    expect(lifeCondition.answerUnit).toBe("nonnegotiable-life-condition");
    expect(lifeCondition.title).toBe(
      "이상적인 삶에서 가장 놓치고 싶지 않은 조건을 고르세요.",
    );
    expect(
      lifeCondition.optionIds.map(
        (id) => lifeCondition.optionCopy[id].title,
      ),
    ).toEqual([
      "경제적으로 안정된 생활",
      "중요한 결정을 직접 내리는 생활",
      "높은 목표를 이루며 성장하는 생활",
      "장소에 얽매이지 않는 생활",
    ]);
    expect(
      lifeCondition.optionIds.map(
        (id) => lifeCondition.optionCopy[id].description,
      ),
    ).toEqual([
      "수입 공백이 생겨도 원치 않는 선택을 서두르지 않아도 되는 삶",
      "중요한 목표·시간·방식을 남의 승인 없이 스스로 정할 수 있는 삶",
      "도전한 결과가 실력을 증명하고 더 큰 기회로 이어지는 삶",
      "도시·국가·조직이 달라져도 일과 수입을 이어갈 수 있는 삶",
    ]);
    expect(
      lifeCondition.optionIds.every((id) =>
        lifeCondition.optionCopy[id].title.endsWith("생활"),
      ),
    ).toBe(true);
    expect(
      lifeCondition.optionIds.every((id) =>
        lifeCondition.optionCopy[id].description.endsWith("삶"),
      ),
    ).toBe(true);
    expect(
      day.optionIds
        .map((id) => day.optionCopy[id].description)
        .join(" "),
    ).not.toContain("아침");
    expect(
      decade.optionIds.every((id) =>
        decade.optionCopy[id].title.endsWith("선택"),
      ),
    ).toBe(true);
    expect(growth.title).not.toContain("무기");
    expect(growth.optionCopy.support_system).toMatchObject({
      title: "큰 규모의 일을 해보는 성장",
      description:
        "팀·예산·도구가 갖춰진 조직에서 혼자서는 맡기 어려운 문제를 해결하는 경로",
    });
    expect(
      growth.optionIds.every((id) =>
        growth.optionCopy[id].title.endsWith("성장"),
      ),
    ).toBe(true);
    expect(
      criteria.optionIds.every((id) =>
        criteria.optionCopy[id].title.endsWith("것"),
      ),
    ).toBe(true);
  });

  it("makes the growth tradeoff explicit instead of promising faster growth for the same outcome", () => {
    const growthQuestion = PACKAGE_QUESTIONS.find(
      (question) => question.id === "q3",
    );

    expect(growthQuestion?.optionA.attributes).toContain(
      "3년 뒤 예상 가처분소득 600만 원",
    );
    expect(growthQuestion?.optionB.attributes).toContain(
      "3년 뒤 예상 가처분소득 800만 원",
    );
  });

  it("uses direct, neutral questions for the revised choice screens", () => {
    expect(MAXDIFF_QUESTIONS[4].title).toBe(
      "일하는 동안 가장 느끼고 싶은 만족은?",
    );
    expect(MAXDIFF_QUESTIONS[5].title).toBe(
      "시간이 흐를수록 축적하고 싶은 삶의 자산은?",
    );
    expect(PACKAGE_QUESTIONS.find(({ id }) => id === "q1")?.title).toBe(
      "같은 소득과 근무시간이라면, 어떤 방식으로 일하고 싶나요?",
    );
    expect(PACKAGE_QUESTIONS.find(({ id }) => id === "q10")?.title).toBe(
      "생활 기반의 안정과 장소 이동의 자유 중, 어느 쪽을 더 원하나요?",
    );
    expect(PACKAGE_QUESTIONS.find(({ id }) => id === "q12")?.title).toBe(
      "고정된 근무시간과 직접 정하는 근무시간 중, 어느 쪽을 원하나요?",
    );
  });

  it("describes question eight choices as outcomes instead of repeating '기준'", () => {
    const criteriaQuestion = MAXDIFF_QUESTIONS[7];

    expect(
      criteriaQuestion.optionIds.every(
        (id) => !criteriaQuestion.optionCopy[id].description.endsWith("기준"),
      ),
    ).toBe(true);
  });

  it("requires different best and worst values to complete MaxDiff", () => {
    const question = QUESTIONS[0];
    expect(
      isQuestionComplete(question, {
        best: "financial_runway",
        worst: null,
      }),
    ).toBe(false);
    expect(
      isQuestionComplete(question, {
        best: "financial_runway",
        worst: "financial_runway",
      }),
    ).toBe(false);
    expect(
      isQuestionComplete(question, {
        best: "financial_runway",
        worst: "decision_ownership",
      }),
    ).toBe(true);
  });

  it("clears the opposite MaxDiff selection when the same value is picked", () => {
    const current: MaxDiffAnswer = {
      best: "financial_runway",
      worst: "decision_ownership",
    };
    expect(updateMaxDiffAnswer(current, "worst", "financial_runway")).toEqual({
      best: null,
      worst: "financial_runway",
    });
  });

  it("can return to the first MaxDiff step before choosing a worst value", () => {
    expect(resetMaxDiffAnswer()).toEqual({ best: null, worst: null });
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

  it("produces a deterministic reference result", () => {
    const answers: AssessmentAnswers = {
      m1: { best: "financial_runway", worst: "decision_ownership" },
      m2: { best: "slow_morning", worst: "social_impact" },
      m3: { best: "health_reserve", worst: "industry_recognition" },
      m4: { best: "support_system", worst: "cross_domain_range" },
      m5: { best: "quiet_mind", worst: "execution_speed" },
      m6: { best: "home_infrastructure", worst: "multiple_income_streams" },
      m7: { best: "private_space", worst: "deep_problem_solving" },
      m8: { best: "predictable_calendar", worst: "reinvention_capacity" },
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
      SO: 18,
      FA: 15,
      BD: 15,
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

  it("provides a full narrative and valid career catalog for every type", () => {
    for (const profile of Object.values(TYPE_PROFILES)) {
      expect(profile.name.length).toBeGreaterThan(10);
      expect(profile.portrait.length).toBeGreaterThan(50);
      expect(profile.strengths).toHaveLength(3);
      expect(profile.careerIds.length).toBeGreaterThanOrEqual(5);
      expect(profile.lifestyles).toHaveLength(3);
      expect(profile.environments).toHaveLength(3);
      expect(profile.watchouts).toHaveLength(3);
      expect(profile.nextSteps).toHaveLength(3);
      expect(profile.careerIds.every((id) => id in CAREER_CATALOG)).toBe(true);
      expect(profile.careerIds.every((id) => id in CAREER_PLAYBOOKS)).toBe(
        true,
      );
    }
  });

  it("reorders careers when strict reality conditions are entered", () => {
    const matches = buildCareerMatches(TYPE_PROFILES.OABM, {
      minIncome: "500만~700만 원",
      maxHours: "40시간",
      variance: "월별 변동 거의 불가",
      weekend: "정기 근무는 불가",
    });

    expect(matches).toHaveLength(3);
    expect(matches[0].fitScore).toBeGreaterThanOrEqual(matches[1].fitScore);
    expect(matches.some((match) => match.constraintNotes.length > 0)).toBe(
      true,
    );
    expect(matches.every((match) => match.workExamples.length === 2)).toBe(
      true,
    );
  });

  it("labels unfiltered careers as recommendations based on preferences", () => {
    const matches = buildCareerMatches(TYPE_PROFILES.OADM, {
      minIncome: "",
      maxHours: "",
      variance: "",
      weekend: "",
    });

    expect(matches.every((match) => match.fitLabel === "성향 기준 추천")).toBe(
      true,
    );
    expect(CAREER_CATALOG.venture_studio.title).toBe("신사업 기획·검증");
  });

  it("surfaces a tension when high achievement meets a tight hour cap", () => {
    const plan = buildRealityPlan(
      { SO: 70, FA: 70, BD: 75, RM: 55 },
      {
        minIncome: "",
        maxHours: "40시간",
        variance: "",
        weekend: "",
      },
    );

    expect(plan.headline).toContain("장시간 노동보다");
    expect(plan.insights).toContainEqual(
      expect.objectContaining({ tone: "tension", label: "노동시간" }),
    );
  });
});
