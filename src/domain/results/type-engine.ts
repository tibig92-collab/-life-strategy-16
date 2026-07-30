import { AXES, AXIS_ORDER } from "@/data/axes";
import { TYPE_PROFILES } from "@/data/types";
import type {
  AxisKey,
  AxisScoreMap,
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

export interface AssessmentResult {
  profile: TypeProfile;
  axes: AxisResult[];
  topValues: ValuePriority[];
  conflict: string;
  reliabilityText: string;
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
    return "높은 자율성과 기회를 강하게 원합니다. 반면 안전장치가 약한 환경에서는 선택권이 오히려 불안과 과부하로 바뀔 수 있으므로, 현금흐름이나 장기 고객 같은 최소 기반이 중요합니다.";
  }
  if (autonomy >= 62 && stabilityOpportunity < 50) {
    return "스스로 결정하고 싶어 하지만 경제적 변동도 어느 정도 감수하는 편입니다. 자율성을 확보한 뒤 책임과 운영 부담이 예상보다 커지지 않도록 구조화가 필요합니다.";
  }
  if (autonomy >= 62 && stabilityOpportunity >= 60) {
    return "높은 자율성과 높은 안정성을 동시에 원합니다. 두 조건은 자연스럽게 함께 주어지지 않으므로, 안정적 계약·전문 자격·반복 고객처럼 ‘자율성을 지탱하는 기반’을 먼저 만들어야 합니다.";
  }
  if (achievement >= 62 && mobility >= 62) {
    return "큰 성취와 다양한 경험을 동시에 원합니다. 하나를 깊게 축적하는 시간이 부족해질 수 있으므로, 이동하더라도 계속 누적되는 핵심 전문축 하나가 필요합니다.";
  }
  if (achievement >= 62 && stabilityOpportunity >= 62) {
    return "높은 성취를 원하면서 실패 비용은 낮추고 싶어 합니다. 큰 도전 자체보다 강한 조직·브랜드·자본을 활용하는 방식이 더 잘 맞을 가능성이 큽니다.";
  }
  if (achievement <= 38 && stabilityOpportunity >= 62) {
    return "높은 기회와 보상 상한을 원하지만 생활의 여유도 강하게 지키고 싶어 합니다. 노동시간을 늘리는 성장보다 시스템, 자본, 전문 단가를 통한 레버리지가 중요합니다.";
  }
  if (mobility >= 62 && stabilityOpportunity >= 62) {
    return "이동성과 안정성을 동시에 원합니다. 정규 고용의 장소 자유, 장기 원격 계약, 복수 지역 기반처럼 ‘움직여도 깨지지 않는 구조’를 설계해야 합니다.";
  }
  if (
    Math.abs(stabilityOpportunity - 50) < 7 &&
    Math.abs(autonomy - 50) < 7
  ) {
    return "안정과 기회, 구조와 자율 사이의 선호가 모두 경계에 가깝습니다. 하나의 고정 유형보다 시기와 조건에 따라 전략을 바꾸는 편이며, 결과값보다 실제 조건의 구체성이 선택을 좌우합니다.";
  }
  return "뚜렷하게 충돌하는 한 쌍보다는 여러 가치를 비교적 균형 있게 조정하는 편입니다. 다만 실제 선택에서는 가장 강한 두 축을 먼저 지키고, 나머지는 충분점 수준으로 낮추는 편이 현실적입니다.";
}

export function getReliabilityText(percentage: number) {
  if (percentage >= 75) return "응답 방향이 비교적 일관적입니다.";
  if (percentage >= 50) return "일부 축은 상황에 따라 달라집니다.";
  return "선호가 유동적이거나 문항 조건에 민감합니다.";
}

export function createAssessmentResult(
  scoring: ScoringResult,
  constraints: Constraints,
): AssessmentResult {
  const positiveValues = scoring.valuePriorities.filter(
    (value) => value.score > 0,
  );

  return {
    profile: TYPE_PROFILES[scoring.typeCode],
    axes: buildAxisResults(scoring.normalizedAxisScores),
    topValues: (
      positiveValues.length ? positiveValues : scoring.valuePriorities
    ).slice(0, 3),
    conflict: buildConflict(scoring.normalizedAxisScores),
    reliabilityText: getReliabilityText(scoring.consistency.percentage),
    constraints,
    scoring,
  };
}
