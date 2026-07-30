import type { AxisKey } from "@/types/assessment";

export interface AxisDefinition {
  key: AxisKey;
  left: string;
  right: string;
  leftCode: string;
  rightCode: string;
  description: string;
}

export const AXES: Record<AxisKey, AxisDefinition> = {
  SO: {
    key: "SO",
    left: "안정",
    right: "기회",
    leftCode: "S",
    rightCode: "O",
    description: "예측 가능한 기반과 높은 보상 상한 사이의 선호",
  },
  FA: {
    key: "FA",
    left: "구조",
    right: "자율",
    leftCode: "F",
    rightCode: "A",
    description: "검증된 지원 체계와 직접 결정하는 방식 사이의 선호",
  },
  BD: {
    key: "BD",
    left: "여유",
    right: "성취",
    leftCode: "B",
    rightCode: "D",
    description: "회복 가능한 리듬과 빠른 성장·영향력 사이의 선호",
  },
  RM: {
    key: "RM",
    left: "정착",
    right: "탐색",
    leftCode: "R",
    rightCode: "M",
    description: "한곳에 깊게 쌓는 기반과 이동하며 넓히는 경험 사이의 선호",
  },
};

export const AXIS_ORDER: AxisKey[] = ["SO", "FA", "BD", "RM"];
