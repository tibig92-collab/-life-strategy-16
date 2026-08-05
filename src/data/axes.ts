import type { AxisKey } from "@/types/assessment";

export interface AxisDefinition {
  key: AxisKey;
  left: string;
  right: string;
  leftCode: string;
  rightCode: string;
  leftDefinition: string;
  rightDefinition: string;
  description: string;
}

export const AXES: Record<AxisKey, AxisDefinition> = {
  SO: {
    key: "SO",
    left: "안정",
    right: "기회",
    leftCode: "S",
    rightCode: "O",
    leftDefinition: "예측 가능한 수입과 생활 기반을 먼저 지킵니다.",
    rightDefinition: "변동을 감수하고 더 큰 가능성과 상한을 선택합니다.",
    description: "예측 가능한 기반과 높은 보상 상한 사이의 선호",
  },
  FA: {
    key: "FA",
    left: "구조",
    right: "자율",
    leftCode: "F",
    rightCode: "A",
    leftDefinition: "명확한 역할·절차·지원 체계 안에서 움직입니다.",
    rightDefinition: "목표·시간·방식을 직접 정하고 결과를 책임집니다.",
    description: "검증된 지원 체계와 직접 결정하는 방식 사이의 선호",
  },
  BD: {
    key: "BD",
    left: "여유",
    right: "성취",
    leftCode: "B",
    rightCode: "D",
    leftDefinition: "회복, 관계, 일 밖의 시간을 충분히 남깁니다.",
    rightDefinition: "높은 목표, 성장 속도와 영향력을 우선합니다.",
    description: "회복 가능한 리듬과 빠른 성장·영향력 사이의 선호",
  },
  RM: {
    key: "RM",
    left: "정착",
    right: "탐색",
    leftCode: "R",
    rightCode: "M",
    leftDefinition: "관계·전문성·생활권을 한 방향으로 오래 이어갑니다.",
    rightDefinition: "도시·분야·역할을 이동하며 선택지를 넓힙니다.",
    description: "오래 이어가는 관계·전문성과 이동하며 넓히는 경험 사이의 선호",
  },
};

export const AXIS_ORDER: AxisKey[] = ["SO", "FA", "BD", "RM"];
