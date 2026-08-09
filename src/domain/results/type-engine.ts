import { AXES, AXIS_ORDER } from "@/data/axes";
import { CAREER_CATALOG } from "@/data/careers";
import { CAREER_PLAYBOOKS } from "@/data/career-playbooks";
import { TYPE_PROFILES } from "@/data/types";
import type {
  AxisKey,
  AxisScoreMap,
  CareerPlaybook,
  CareerProfile,
  Constraints,
  ScoringResult,
  TypeProfile,
  ValuePriority,
} from "@/types/assessment";

export interface AxisResult {
  key: AxisKey;
  leftLabel: string;
  rightLabel: string;
  leftCode: string;
  rightCode: string;
  leftScore: number;
  rightScore: number;
  dominantLabel: string;
  strengthLabel: string;
  isBoundary: boolean;
}

export interface CareerMatch extends CareerProfile, CareerPlaybook {
  fitScore: number;
  fitLabel: string;
  constraintNotes: string[];
  bestVersion: string;
  riskNote: string;
}

export interface RealityInsight {
  tone: "fit" | "tension" | "guardrail";
  label: string;
  title: string;
  description: string;
}

export interface RealityPlan {
  headline: string;
  summary: string;
  insights: RealityInsight[];
  enteredCount: number;
}

export interface AssessmentResult {
  profile: TypeProfile;
  axes: AxisResult[];
  topValues: ValuePriority[];
  conflict: string;
  reliabilityText: string;
  careerMatches: CareerMatch[];
  realityPlan: RealityPlan;
  constraints: Constraints;
  scoring: ScoringResult;
}

const strengthLabel = (score: number) => {
  const distance = Math.abs(score - 50);
  if (distance < 8) return "경계";
  if (distance < 18) return "약한 선호";
  if (distance < 30) return "분명한 선호";
  return "매우 강한 선호";
};

export function buildAxisResults(scores: AxisScoreMap): AxisResult[] {
  return AXIS_ORDER.map((key) => {
    const axis = AXES[key];
    const rightScore = scores[key];
    const leftScore = 100 - rightScore;
    return {
      key,
      leftLabel: axis.left,
      rightLabel: axis.right,
      leftCode: axis.leftCode,
      rightCode: axis.rightCode,
      leftScore,
      rightScore,
      dominantLabel: rightScore >= 50 ? axis.right : axis.left,
      strengthLabel: strengthLabel(rightScore),
      isBoundary: Math.abs(rightScore - 50) < 8,
    };
  });
}

export function buildConflict(scores: AxisScoreMap) {
  const stabilityOpportunity = scores.SO;
  const autonomy = scores.FA;
  const achievement = scores.BD;
  const mobility = scores.RM;

  if (autonomy >= 62 && stabilityOpportunity <= 40) {
    return "높은 자율성을 원하지만 안전장치가 약한 환경에서는 선택권이 불안과 운영 부담으로 바뀔 수 있습니다. 반복 고객, 장기 계약, 현금 여유처럼 자유를 지탱하는 기반을 먼저 만드는 편이 좋습니다.";
  }
  if (autonomy >= 62 && stabilityOpportunity >= 60) {
    return "높은 자율성과 높은 안정성을 동시에 원합니다. 두 조건은 자연스럽게 함께 주어지지 않으므로 전문 자격, 장기 고객, 원격 정규직처럼 안정성과 결정권을 연결하는 장치가 필요합니다.";
  }
  if (achievement >= 62 && mobility >= 62) {
    return "큰 성취와 다양한 경험을 동시에 원합니다. 이동할 때마다 처음부터 다시 시작하면 성과가 자산으로 남지 않으므로, 어디서든 이어지는 핵심 전문축 하나를 고정해야 합니다.";
  }
  if (achievement >= 62 && stabilityOpportunity >= 62) {
    return "높은 성취와 큰 보상 상한을 원하면서 실패 비용은 낮추고 싶어 합니다. 단독 도전보다 강한 조직·브랜드·자본을 활용하는 방식이 더 오래 갈 가능성이 큽니다.";
  }
  if (achievement <= 38 && stabilityOpportunity >= 62) {
    return "높은 기회와 보상 상한을 원하지만 생활의 여유도 강하게 지키고 싶어 합니다. 노동시간을 늘리는 성장보다 단가, 시스템, 자본, 디지털 제품을 통한 레버리지가 중요합니다.";
  }
  if (mobility >= 62 && stabilityOpportunity <= 42) {
    return "이동성과 안정성을 동시에 원합니다. 정규 고용의 장소 자유, 장기 원격 계약, 복수 거점처럼 움직여도 수입과 보험이 깨지지 않는 구조를 먼저 확인하세요.";
  }
  if (
    Math.abs(stabilityOpportunity - 50) < 7 &&
    Math.abs(autonomy - 50) < 7
  ) {
    return "안정과 기회, 구조와 자율 사이의 선호가 경계에 가깝습니다. 한 가지 고정 유형보다 시기와 조건에 따라 전략을 바꾸는 편이며, 실제 숫자와 계약 조건이 선택을 크게 좌우합니다.";
  }
  return "선호가 한 방향으로만 치우치기보다 여러 가치를 조정하는 편입니다. 실제 선택에서는 가장 강한 두 축을 필수 조건으로 두고, 나머지는 충분히 좋은 수준으로 낮추는 것이 현실적입니다.";
}

export function getReliabilityText(percentage: number) {
  if (percentage >= 75) return "응답 방향이 비교적 일관적입니다.";
  if (percentage >= 50) return "일부 축은 상황에 따라 달라집니다.";
  return "선호가 유동적이거나 문항 조건에 민감합니다.";
}

const minIncomeRank: Record<string, number> = {
  "250만 원 미만": 1,
  "250만~350만 원": 2,
  "350만~500만 원": 3,
  "500만~700만 원": 4,
  "700만 원 이상": 5,
};

const maxHoursValue: Record<string, number> = {
  "35시간 이하": 35,
  "40시간": 40,
  "45시간": 45,
  "50시간": 50,
  "55시간 이상도 가능": 55,
};

function scoreCareerForConstraints(
  career: CareerProfile,
  playbook: CareerPlaybook,
  profile: TypeProfile,
  constraints: Constraints,
): CareerMatch {
  let fitScore = 10;
  const constraintNotes: string[] = [];
  const hasConstraints = Object.values(constraints).some(Boolean);
  const incomeRank = minIncomeRank[constraints.minIncome] ?? 0;
  const maxHours = maxHoursValue[constraints.maxHours] ?? 0;

  if (incomeRank >= 4) {
    if (career.earningPotential === "very-high") fitScore += 3;
    if (career.earningPotential === "medium") fitScore -= incomeRank === 5 ? 6 : 4;
    constraintNotes.push(
      career.earningPotential === "very-high"
        ? "높은 소득 하한을 만들 잠재력이 큼"
        : career.earningPotential === "high"
          ? "경력·단가에 따라 소득 하한 충족 가능"
          : "입력한 소득 하한과 별도 검토 필요",
    );
  }

  if (maxHours && maxHours <= 40) {
    if (career.hoursPattern === "bounded") fitScore += 3;
    if (career.hoursPattern === "flexible") fitScore -= 1;
    if (career.hoursPattern === "demanding") fitScore -= 6;
    constraintNotes.push(
      career.hoursPattern === "bounded"
        ? `${maxHours}시간 상한과 비교적 잘 맞음`
        : career.hoursPattern === "demanding"
          ? `${maxHours}시간 상한과 충돌 가능성이 큼`
          : "프로젝트별 업무량 확인 필요",
    );
  } else if (maxHours === 45 && career.hoursPattern === "demanding") {
    fitScore -= 2;
    constraintNotes.push("성수기 노동시간을 계약 전에 확인해야 함");
  }

  if (
    constraints.variance === "월별 변동 거의 불가" ||
    constraints.variance === "±10% 내외"
  ) {
    if (career.incomeVariance === "stable") fitScore += 3;
    if (career.incomeVariance === "mixed") fitScore -= 1;
    if (career.incomeVariance === "variable") fitScore -= 6;
    constraintNotes.push(
      career.incomeVariance === "stable"
        ? "허용한 소득 변동 범위와 잘 맞음"
        : career.incomeVariance === "variable"
          ? "고정급·장기 계약 없이는 변동 허용치를 넘을 수 있음"
          : "기본급과 성과급 비중 확인 필요",
    );
  } else if (
    constraints.variance === "±50%도 가능" ||
    constraints.variance === "상한이 높다면 큰 변동도 가능"
  ) {
    if (career.incomeVariance === "variable") fitScore += 2;
  }

  if (constraints.weekend === "정기 근무는 불가") {
    if (career.weekendDemand === "rare") fitScore += 2;
    if (career.weekendDemand === "occasional") fitScore -= 2;
    if (career.weekendDemand === "common") fitScore -= 6;
    constraintNotes.push(
      career.weekendDemand === "rare"
        ? "정기 주말 근무 가능성이 낮음"
        : "주말·야간 대응 빈도 확인 필요",
    );
  } else if (
    constraints.weekend === "월 1~2회 가능" &&
    career.weekendDemand === "common"
  ) {
    fitScore -= 2;
  }

  const tightHours = maxHours > 0 && maxHours <= 40;
  const lowVariance =
    constraints.variance === "월별 변동 거의 불가" ||
    constraints.variance === "±10% 내외";
  const noWeekend = constraints.weekend === "정기 근무는 불가";

  let bestVersion = profile.code[1] === "A"
    ? "방법과 우선순위는 직접 정하되 결과 기준과 권한 범위가 명확한 자리"
    : "역할·평가 기준과 지원 자원이 문서로 분명한 조직 안의 자리";
  if (lowVariance && career.incomeVariance !== "stable") {
    bestVersion = "순수 성과형보다 고정급·리테이너·장기 계약 비중이 높은 버전";
  } else if (tightHours && career.hoursPattern === "demanding") {
    bestVersion = "관리 책임보다 전문 기여 비중이 높고 성수기 상한이 명확한 버전";
  } else if (noWeekend && career.weekendDemand === "common") {
    bestVersion = "긴급 운영을 별도 팀이 맡고 야간·주말 대응 규칙이 계약된 버전";
  }

  let riskNote = "같은 직업명이라도 팀·경력 단계에 따라 권한과 노동 강도가 크게 달라집니다.";
  if (tightHours && career.hoursPattern === "demanding") {
    riskNote = `${maxHours}시간 상한과 고성과 시즌이 충돌할 수 있어 실제 팀의 최근 3개월 시간을 확인해야 합니다.`;
  } else if (lowVariance && career.incomeVariance === "variable") {
    riskNote = "초기 고객 확보 기간과 월별 현금흐름이 허용한 변동 폭을 넘을 수 있습니다.";
  } else if (noWeekend && career.weekendDemand !== "rare") {
    riskNote = "마감·고객·시차 때문에 주말 대응이 생길 수 있어 대체휴무보다 발생 빈도를 먼저 물어야 합니다.";
  }

  return {
    ...career,
    ...playbook,
    fitScore,
    fitLabel:
      !hasConstraints
        ? "성향 기준 추천"
        : fitScore >= 14
          ? "현실 조건과 잘 맞음"
          : fitScore >= 9
            ? "조건 확인 후 유망"
            : "충돌 조건 먼저 조정",
    constraintNotes: constraintNotes.slice(0, 2),
    bestVersion,
    riskNote,
  };
}

export function buildCareerMatches(
  profile: TypeProfile,
  constraints: Constraints,
): CareerMatch[] {
  return profile.careerIds
    .flatMap((id) => {
      const careerProfile = CAREER_CATALOG[id];
      const playbook = CAREER_PLAYBOOKS[id];
      return careerProfile && playbook
        ? [scoreCareerForConstraints(careerProfile, playbook, profile, constraints)]
        : [];
    })
    .sort((first, second) => second.fitScore - first.fitScore)
    .slice(0, 3);
}

export function buildRealityPlan(
  scores: AxisScoreMap,
  constraints: Constraints,
): RealityPlan {
  const enteredCount = Object.values(constraints).filter(Boolean).length;
  const insights: RealityInsight[] = [];
  const incomeRank = minIncomeRank[constraints.minIncome] ?? 0;
  const maxHours = maxHoursValue[constraints.maxHours] ?? 0;
  const opportunity = scores.SO >= 58;
  const autonomy = scores.FA >= 58;
  const achievement = scores.BD >= 58;
  const balance = scores.BD <= 42;

  if (constraints.minIncome) {
    insights.push({
      tone: incomeRank >= 4 ? "guardrail" : "fit",
      label: "월 소득 하한",
      title:
        incomeRank >= 4
          ? opportunity
            ? "높은 소득 하한과 성장 상한을 함께 만족해야 합니다"
            : "높은 소득 하한을 충족할 경력 단계가 필요합니다"
          : "입력한 소득 하한은 후보를 크게 좁히지 않습니다",
      description:
        incomeRank >= 4
          ? opportunity
            ? "순수 변동형 수입보다 높은 기본급에 성과급·지분을 더하는 구조가 현실적입니다."
            : "전문 자격, 시니어 트랙, 규제 산업처럼 높은 고정 보상을 만들 수 있는 경로를 우선하세요."
          : "초기 보상만으로 후보를 좁히기보다 성장 경로와 생활비 구조를 함께 비교할 수 있습니다.",
    });
  }

  if (constraints.maxHours) {
    const tightHours = maxHours <= 40;
    insights.push({
      tone: tightHours && achievement ? "tension" : "fit",
      label: "노동시간",
      title:
        tightHours && achievement
          ? "입력한 시간 상한과 높은 성취 선호가 충돌할 수 있습니다"
          : balance
            ? "입력한 시간 상한과 여유 선호가 잘 맞습니다"
            : "평균 노동시간만으로는 조건 충족을 판단하기 어렵습니다",
      description:
        tightHours && achievement
          ? "고단가 전문직, 자동화, 제품, 자본처럼 시간당 영향력이 커지는 경로가 필요합니다."
          : maxHours >= 50 && balance
            ? "감당할 수 있는 시간과 실제로 원하는 시간은 다릅니다. 장시간 노동을 기본값으로 삼지 마세요."
            : "평균 시간뿐 아니라 야간 연락, 성수기, 이동 시간을 포함해 비교해야 합니다.",
    });
  }

  if (constraints.variance) {
    const lowVariance =
      constraints.variance === "월별 변동 거의 불가" ||
      constraints.variance === "±10% 내외";
    insights.push({
      tone: lowVariance && opportunity ? "tension" : "fit",
      label: "소득 변동",
      title:
        lowVariance && opportunity
          ? "낮은 소득 변동과 큰 기회 선호가 충돌합니다"
          : lowVariance
            ? "낮은 소득 변동 조건과 안정 선호가 잘 맞습니다"
            : "소득이 변동하는 경로도 후보에 남습니다",
      description:
        lowVariance && opportunity
          ? "사내벤처, 안정적 기본급+인센티브, 부업 실험처럼 안전한 바닥 위에 상한을 얹는 방식이 맞습니다."
          : autonomy && lowVariance
            ? "장기 계약이나 반복 고객을 먼저 만든 뒤 자율성을 넓히는 순서가 안전합니다."
            : "허용 가능한 최대 손실 기간과 비상자금 규모를 함께 정하면 선택이 선명해집니다.",
    });
  }

  if (constraints.weekend) {
    const noWeekend = constraints.weekend === "정기 근무는 불가";
    insights.push({
      tone: noWeekend ? "guardrail" : "fit",
      label: "야간·주말",
      title: noWeekend
        ? "야간·주말 제한은 직무보다 팀 문화에서 갈립니다"
        : "야간·주말 근무가 있는 경로도 후보에 남습니다",
      description: noWeekend
        ? "채용 공고의 주 40시간만 보지 말고 온콜, 글로벌 시차 회의, 고객 피크 시간을 질문하세요."
        : "추가 근무의 빈도, 보상, 대체 휴무가 계약과 제도로 보장되는지 확인하세요.",
    });
  }

  let headline = "현실 조건을 입력하면 추천 순서와 위험 경고가 달라집니다";
  let summary =
    "현재는 유형과 가치 응답만으로 커리어를 추천했습니다. 소득·시간·변동·야간·주말 조건을 입력하면 같은 유형 안에서도 추천 결과가 달라집니다.";

  if (enteredCount) {
    if (maxHours && maxHours <= 40 && achievement) {
      headline = "장시간 노동보다 단가와 영향력이 커지는 경로가 필요합니다";
    } else if (
      opportunity &&
      (constraints.variance === "월별 변동 거의 불가" ||
        constraints.variance === "±10% 내외")
    ) {
      headline = "안정적 기본급을 지키면서 성장 상한이 열린 경로가 필요합니다";
    } else if (autonomy && incomeRank >= 4) {
      headline = "높은 소득과 자율성을 함께 만들 전문성이 필요합니다";
    } else if (balance && maxHours && maxHours <= 40) {
      headline = "정해둔 시간 안에서 생활 리듬을 지킬 수 있는 경로가 맞습니다";
    } else {
      headline = "입력한 조건을 충족하는 후보를 먼저 배치했습니다";
    }
    summary = `입력한 ${enteredCount}개 조건으로 추천 순서와 위험 경고를 조정했습니다. 유형 점수는 바뀌지 않습니다.`;
  }

  return { headline, summary, insights, enteredCount };
}

function rankTopValues(
  priorities: ValuePriority[],
  scores: AxisScoreMap,
): ValuePriority[] {
  const direction = Object.fromEntries(
    AXIS_ORDER.map((axis) => [axis, (scores[axis] - 50) / 50]),
  ) as AxisScoreMap;

  return [...priorities]
    .filter((value) => value.score > 0)
    .sort((first, second) => {
      const alignment = (value: ValuePriority) =>
        AXIS_ORDER.reduce(
          (total, axis) =>
            total + (value.axisVector[axis] ?? 0) * direction[axis],
          value.score * 10,
        );
      return alignment(second) - alignment(first);
    })
    .slice(0, 4);
}

export function createAssessmentResult(
  scoring: ScoringResult,
  constraints: Constraints,
): AssessmentResult {
  const profile = TYPE_PROFILES[scoring.typeCode];
  const axes = buildAxisResults(scoring.normalizedAxisScores);
  const careerMatches = buildCareerMatches(profile, constraints);

  return {
    profile,
    axes,
    topValues: rankTopValues(
      scoring.valuePriorities,
      scoring.normalizedAxisScores,
    ),
    conflict: buildConflict(scoring.normalizedAxisScores),
    reliabilityText: getReliabilityText(scoring.consistency.percentage),
    careerMatches,
    realityPlan: buildRealityPlan(scoring.normalizedAxisScores, constraints),
    constraints,
    scoring,
  };
}
