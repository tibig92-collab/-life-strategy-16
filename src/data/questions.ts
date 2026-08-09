import { VALUE_ITEMS } from "@/data/values";
import type {
  AssessmentQuestion,
  AxisKey,
  AxisVector,
  Choice,
  ConsistencyQuestion,
  MaxDiffAnswerUnit,
  MaxDiffQuestion,
  PackageQuestion,
  QuestionMetadata,
} from "@/types/assessment";

const sharedMetadata = {
  locale: "ko-KR" as const,
  active: true,
  version: 2,
  dependencies: [] as string[],
};

interface MaxDiffSeed {
  title: string;
  description: string;
  answerUnit: MaxDiffAnswerUnit;
  optionIds: [string, string, string, string];
}

const maxDiffSeeds: MaxDiffSeed[] = [
  {
    title: "이상적인 삶에서 가장 놓치고 싶지 않은 조건을 고르세요.",
    description:
      "지금 가능한지가 아니라, 앞으로 원하는 삶을 기준으로 답하세요.",
    answerUnit: "nonnegotiable-life-condition",
    optionIds: [
      "financial_runway",
      "decision_ownership",
      "earned_breakthrough",
      "restart_anywhere",
    ],
  },
  {
    title: "이상적인 하루를 마쳤을 때, 가장 크게 남고 싶은 만족은?",
    description:
      "네 보기는 모두 하루가 끝난 뒤 마음에 남길 수 있는 서로 다른 만족입니다.",
    answerUnit: "end-of-day-satisfaction",
    optionIds: [
      "slow_morning",
      "trusted_circle",
      "creative_signature",
      "social_impact",
    ],
  },
  {
    title: "10년 뒤 돌아봤을 때, 가장 잘했다고 말하고 싶은 결정은?",
    description:
      "네 보기는 모두 앞으로 10년 동안 내가 직접 내릴 수 있는 결정입니다.",
    answerUnit: "long-term-decision",
    optionIds: [
      "health_reserve",
      "family_proximity",
      "cultural_immersion",
      "industry_recognition",
    ],
  },
  {
    title: "다음 커리어에서 가장 원하는 성장 경로는?",
    description:
      "네 보기는 모두 다음 커리어에서 선택할 수 있는 서로 다른 성장 경로입니다.",
    answerUnit: "career-growth-path",
    optionIds: [
      "support_system",
      "craft_mastery",
      "cross_domain_range",
      "income_ceiling",
    ],
  },
  {
    title: "일하는 동안 가장 느끼고 싶은 만족은?",
    description:
      "네 보기는 모두 일을 하는 과정에서 반복해서 느낄 수 있는 만족입니다.",
    answerUnit: "work-satisfaction",
    optionIds: [
      "execution_speed",
      "quiet_mind",
      "public_contribution",
      "intellectual_stimulation",
    ],
  },
  {
    title: "시간이 흐를수록 축적하고 싶은 삶의 자산은?",
    description:
      "여기서 자산은 돈뿐 아니라 시간이 흐르며 삶에 쌓이는 기반을 뜻합니다.",
    answerUnit: "compounding-life-asset",
    optionIds: [
      "home_infrastructure",
      "long_friendships",
      "body_of_work",
      "multiple_income_streams",
    ],
  },
  {
    title: "좋은 직장을 결정하는 가장 중요한 환경 요소는?",
    description:
      "네 보기는 모두 직장 안에서 실제로 경험하게 되는 서로 다른 환경 요소입니다.",
    answerUnit: "workplace-environment",
    optionIds: [
      "wise_mentor",
      "deep_problem_solving",
      "private_space",
      "mutual_team",
    ],
  },
  {
    title: "다음 기회를 고를 때, 끝까지 지키고 싶은 기준은?",
    description:
      "네 보기는 모두 다음 기회를 선택할 때 양보하거나 지킬 수 있는 기준입니다.",
    answerUnit: "opportunity-nonnegotiable",
    optionIds: [
      "professional_reputation",
      "predictable_calendar",
      "cultural_roots",
      "reinvention_capacity",
    ],
  },
];

export const MAXDIFF_QUESTIONS: MaxDiffQuestion[] = maxDiffSeeds.map(
  (seed, index) => ({
    ...sharedMetadata,
    id: `m${index + 1}`,
    section: "maxdiff",
    questionType: "maxdiff",
    phase: "가치 우선순위",
    title: seed.title,
    description: seed.description,
    answerUnit: seed.answerUnit,
    optionIds: seed.optionIds,
    optionCopy: Object.fromEntries(
      seed.optionIds.map((id) => {
        const { title, description } = VALUE_ITEMS[id];
        return [id, { title, description }];
      }),
    ),
    axisWeights: {},
    tags: ["maxdiff", "values"],
    difficulty: 2,
    reverseKey: null,
    version: 3,
  }),
);

interface PackageSeed {
  id: string;
  title: string;
  aName: string;
  a: string[];
  aVec: AxisVector;
  bName: string;
  b: string[];
  bVec: AxisVector;
  tags: string[];
  difficulty?: 1 | 2 | 3 | 4 | 5;
}

const packageSeeds: PackageSeed[] = [
  {
    id: "q1",
    title: "같은 소득과 근무시간이라면, 어떤 방식으로 일하고 싶나요?",
    aName: "명확한 구조",
    a: [
      "월 가처분소득 500만 원",
      "주 40시간 근무",
      "목표와 절차는 조직이 정함",
      "실패 책임은 조직이 분담",
    ],
    aVec: { FA: -2.0 },
    bName: "높은 자율",
    b: [
      "월 가처분소득 500만 원",
      "주 40시간 근무",
      "목표와 절차를 직접 정함",
      "결과의 최종 책임도 직접 부담",
    ],
    bVec: { FA: 2.0 },
    tags: ["autonomy", "structure"],
  },
  {
    id: "q2",
    title: "보상 구조가 다르다면?",
    aName: "예측 가능한 보상",
    a: [
      "매달 가처분소득 500만 원 고정",
      "성과에 따른 큰 변동 없음",
      "5년 뒤 생활 수준을 예측하기 쉬움",
    ],
    aVec: { SO: -2.2 },
    bName: "높은 상한",
    b: [
      "월 300만~900만 원 사이로 변동",
      "성과가 크면 보상이 빠르게 증가",
      "부진한 시기에는 생활 수준 조정 필요",
    ],
    bVec: { SO: 2.2 },
    tags: ["stability", "opportunity", "income"],
  },
  {
    id: "q3",
    title: "같은 출발 보상에서 3년 뒤까지 본다면?",
    aName: "지속 가능한 리듬",
    a: [
      "현재 월 가처분소득 500만 원",
      "주 37시간",
      "퇴근 후 운동과 약속 가능",
      "3년 뒤 예상 가처분소득 600만 원",
      "책임과 승진이 단계적으로 증가",
    ],
    aVec: { BD: -2.1 },
    bName: "집중 성장기",
    b: [
      "현재 월 가처분소득 500만 원",
      "주 50시간",
      "퇴근 후 에너지가 적게 남음",
      "3년 뒤 예상 가처분소득 800만 원",
      "더 큰 역할과 책임을 빠르게 맡음",
    ],
    bVec: { BD: 2.1 },
    tags: ["balance", "achievement"],
  },
  {
    id: "q4",
    title: "삶의 기반을 어디에 두겠어요?",
    aName: "한곳에 깊게",
    a: [
      "한 도시에서 5년 이상 생활",
      "관계와 네트워크가 누적",
      "한 분야의 전문성과 자산을 깊게 구축",
    ],
    aVec: { RM: -2.0 },
    bName: "여러 곳을 넓게",
    b: [
      "1~2년마다 도시나 역할 변경 가능",
      "관계는 유동적",
      "여러 환경과 분야를 경험하며 선택지 확대",
    ],
    bVec: { RM: 2.0 },
    tags: ["roots", "mobility"],
  },
  {
    id: "q5",
    title: "자율성을 위해 소득을 교환할 수 있나요?",
    aName: "더 높은 고정소득",
    a: [
      "월 가처분소득 560만 원",
      "일정과 우선순위는 조직이 결정",
      "승인 절차가 많지만 수입은 안정적",
    ],
    aVec: { SO: -0.8, FA: -1.4 },
    bName: "더 낮지만 자유로운 소득",
    b: [
      "월 가처분소득 450만 원",
      "일정과 업무 방식을 직접 결정",
      "결과 책임은 본인이 부담",
    ],
    bVec: { SO: 0.4, FA: 1.8 },
    tags: ["income", "autonomy", "tradeoff"],
    difficulty: 3,
  },
  {
    id: "q6",
    title: "시간을 위해 얼마만큼의 보상을 포기할 수 있나요?",
    aName: "더 빠른 자산 축적",
    a: [
      "월 가처분소득 620만 원",
      "주 50시간",
      "평일 저녁 약속은 주 1회 정도",
    ],
    aVec: { BD: 1.8, SO: -0.3 },
    bName: "더 많은 생활 시간",
    b: [
      "월 가처분소득 470만 원",
      "주 36시간",
      "평일 저녁과 주말을 대부분 자유롭게 사용",
    ],
    bVec: { BD: -2.0, SO: 0.1 },
    tags: ["income", "time", "tradeoff"],
    difficulty: 3,
  },
  {
    id: "q7",
    title: "전문성을 쌓는 방식은?",
    aName: "깊은 축적",
    a: [
      "같은 분야에서 7년 이상",
      "평판과 네트워크가 누적",
      "변화는 적지만 대체하기 어려운 전문가가 됨",
    ],
    aVec: { RM: -1.8, SO: -0.3 },
    bName: "넓은 탐색",
    b: [
      "2~3년마다 분야와 역할 확장",
      "전문성은 분산될 수 있음",
      "새로운 시장에 빠르게 적응",
    ],
    bVec: { RM: 1.9, SO: 0.3 },
    tags: ["career", "roots", "exploration"],
  },
  {
    id: "q8",
    title: "지원 체계와 독립성 중 무엇을 택하겠어요?",
    aName: "조직의 지원",
    a: [
      "전문 팀과 예산을 활용",
      "중요한 결정은 협의 필요",
      "실패 비용을 조직이 흡수",
    ],
    aVec: { FA: -1.7, SO: -0.6 },
    bName: "작은 독립 구조",
    b: [
      "자원과 인력은 제한적",
      "의사결정 속도가 빠름",
      "성과와 실패가 모두 내 몫",
    ],
    bVec: { FA: 1.8, SO: 0.5 },
    tags: ["support", "independence", "risk"],
  },
  {
    id: "q9",
    title: "평온함과 가시적 성취가 충돌한다면?",
    aName: "평온한 일상",
    a: [
      "갈등과 긴급 상황이 드묾",
      "성과는 눈에 크게 띄지 않음",
      "퇴근 후 업무 생각이 거의 남지 않음",
    ],
    aVec: { BD: -1.9 },
    bName: "가시적 성과",
    b: [
      "중요한 의사결정과 갈등이 잦음",
      "성과가 직함과 보상으로 연결",
      "일이 머릿속에 오래 남을 수 있음",
    ],
    bVec: { BD: 1.9 },
    tags: ["calm", "achievement"],
  },
  {
    id: "q10",
    title: "생활 기반의 안정과 장소 이동의 자유 중, 어느 쪽을 더 원하나요?",
    aName: "고정된 좋은 기반",
    a: [
      "서울 한 지역에 장기 거주",
      "주거와 인간관계가 안정적",
      "해외 장기 체류는 어려움",
    ],
    aVec: { RM: -1.9, SO: -0.3 },
    bName: "이동 가능한 생활",
    b: [
      "집과 관계의 안정성은 낮음",
      "매년 2~3개월 다른 도시 체류",
      "생활 기반의 축적 속도는 느림",
    ],
    bVec: { RM: 2.0, SO: 0.2 },
    tags: ["mobility", "roots", "tradeoff"],
  },
  {
    id: "q11",
    title: "성공 확률과 성공 크기 중 무엇을 택하겠어요?",
    aName: "높은 성공 확률",
    a: ["성공 가능성 80%", "성공 시 소득 20% 증가", "실패해도 손실이 작음"],
    aVec: { SO: -2.0 },
    bName: "큰 성공 가능성",
    b: [
      "성공 가능성 35%",
      "성공 시 소득 2배 이상",
      "실패하면 1년 정도 회복 필요",
    ],
    bVec: { SO: 2.0 },
    tags: ["risk", "opportunity"],
  },
  {
    id: "q12",
    title: "고정된 근무시간과 직접 정하는 근무시간 중, 어느 쪽을 원하나요?",
    aName: "고정된 예측 가능성",
    a: ["매일 9시~18시", "일정 변경은 거의 없음", "시간을 직접 정할 수는 없음"],
    aVec: { FA: -1.4, SO: -0.4 },
    bName: "자유롭지만 유동적",
    b: [
      "근무시간을 직접 정함",
      "업무량에 따라 일정이 흔들림",
      "갑자기 바쁜 주가 생길 수 있음",
    ],
    bVec: { FA: 1.6, SO: 0.3 },
    tags: ["schedule", "autonomy", "stability"],
  },
  {
    id: "q13",
    title: "지금의 만족과 미래의 도약 중 무엇을 택하겠어요?",
    aName: "현재의 충분함",
    a: [
      "현재 생활에 만족할 여유",
      "주 4일 또는 짧은 근무",
      "5년 뒤 소득 증가는 제한적",
    ],
    aVec: { BD: -2.0, SO: -0.2 },
    bName: "미래의 도약",
    b: [
      "3년간 높은 업무 밀도",
      "생활의 여유가 크게 줄어듦",
      "성공 시 선택권과 자산이 빠르게 증가",
    ],
    bVec: { BD: 1.8, SO: 0.6 },
    tags: ["balance", "achievement", "future"],
    difficulty: 3,
  },
  {
    id: "q14",
    title: "관계의 형태를 고른다면?",
    aName: "오래된 소수 관계",
    a: [
      "같은 동료·친구와 깊은 관계",
      "새로운 사람은 적게 만남",
      "소속감과 신뢰가 큼",
    ],
    aVec: { RM: -1.6 },
    bName: "넓고 유동적인 관계",
    b: [
      "다양한 도시와 업계의 사람을 만남",
      "관계가 자주 바뀜",
      "새로운 기회와 자극이 많음",
    ],
    bVec: { RM: 1.6 },
    tags: ["relationship", "roots", "exploration"],
  },
  {
    id: "q15",
    title: "책임을 줄이면 영향력도 줄어듭니다.",
    aName: "제한된 책임",
    a: [
      "정해진 범위에서 높은 완성도",
      "최종 의사결정은 리더가 담당",
      "실패가 개인에게 집중되지 않음",
    ],
    aVec: { FA: -1.5, BD: -0.4 },
    bName: "큰 영향력",
    b: [
      "방향과 자원을 직접 결정",
      "결과에 대한 최종 책임",
      "성과가 크면 권한도 빠르게 확대",
    ],
    bVec: { FA: 1.4, BD: 0.8 },
    tags: ["responsibility", "impact", "autonomy"],
  },
  {
    id: "q16",
    title: "도시 생활의 방식은?",
    aName: "익숙한 중심지",
    a: [
      "익숙한 문화와 인프라",
      "높은 주거비를 감수",
      "커리어와 관계를 한곳에 축적",
    ],
    aVec: { RM: -1.9 },
    bName: "새로운 도시들",
    b: [
      "주거 수준과 환경이 자주 달라짐",
      "정착 자산은 늦게 쌓임",
      "여러 도시에서 장기간 살아봄",
    ],
    bVec: { RM: 1.9 },
    tags: ["city", "roots", "mobility"],
  },
  {
    id: "q17",
    title: "소득이 같다면 어떤 일을 원하나요?",
    aName: "명확하고 익숙한 일",
    a: ["업무 범위가 안정적", "숙련으로 실수가 줄어듦", "새로운 문제는 드묾"],
    aVec: { SO: -0.6, RM: -1.1 },
    bName: "계속 새로운 일",
    b: [
      "매번 다른 문제 해결",
      "학습과 시행착오가 많음",
      "역할 경계가 자주 바뀜",
    ],
    bVec: { SO: 0.4, RM: 1.3 },
    tags: ["work", "learning", "exploration"],
  },
  {
    id: "q18",
    title: "업무 종료 후 어떤 상태가 남아야 하나요?",
    aName: "에너지가 남는 하루",
    a: [
      "업무 난도와 책임이 보통",
      "퇴근 후 운동·사교 가능",
      "성취감은 적당함",
    ],
    aVec: { BD: -2.0 },
    bName: "모두 쓴 하루",
    b: [
      "어려운 문제를 깊게 해결",
      "퇴근 후 회복이 필요",
      "강한 성취감과 몰입",
    ],
    bVec: { BD: 2.0 },
    tags: ["energy", "balance", "achievement"],
  },
  {
    id: "q19",
    title: "실패했을 때의 대가를 어떻게 볼까요?",
    aName: "작은 실패",
    a: [
      "실패해도 경력과 자산 손실이 작음",
      "대신 큰 도약도 제한",
      "생활 수준을 안정적으로 유지",
    ],
    aVec: { SO: -2.1 },
    bName: "회복 가능한 큰 도전",
    b: [
      "실패 시 1~2년의 손실 가능",
      "성공하면 삶의 선택권이 크게 증가",
      "위험을 직접 관리",
    ],
    bVec: { SO: 2.1 },
    tags: ["risk", "stability", "opportunity"],
  },
  {
    id: "q20",
    title: "일을 쉬는 방식도 선택입니다.",
    aName: "정해진 휴식",
    a: [
      "매주 같은 날 휴무",
      "장기 휴가는 승인 필요",
      "업무가 쉬는 날 침범하지 않음",
    ],
    aVec: { FA: -1.5, SO: -0.3 },
    bName: "직접 조정하는 휴식",
    b: [
      "한가할 때 길게 쉴 수 있음",
      "바쁠 때 휴무가 밀릴 수 있음",
      "휴식 계획도 본인이 책임",
    ],
    bVec: { FA: 1.6, SO: 0.2 },
    tags: ["rest", "autonomy", "structure"],
  },
  {
    id: "q21",
    title: "한 분야의 이름과 여러 삶의 경험 중에서는?",
    aName: "한 분야의 이름",
    a: [
      "분명한 직업 정체성",
      "업계에서 높은 인지도",
      "다른 분야로 이동하기는 어려움",
    ],
    aVec: { RM: -1.6, BD: 0.5 },
    bName: "여러 역할의 경험",
    b: [
      "정체성은 한 단어로 설명하기 어려움",
      "다양한 분야와 프로젝트",
      "이동성과 적응력이 높음",
    ],
    bVec: { RM: 1.7, BD: -0.1 },
    tags: ["identity", "career", "exploration"],
  },
  {
    id: "q22",
    title: "규칙과 속도가 충돌한다면?",
    aName: "검증된 절차",
    a: [
      "의사결정이 느리지만 실수 위험이 낮음",
      "역할과 책임이 명확",
      "개인의 재량은 제한적",
    ],
    aVec: { FA: -1.5, SO: -0.5 },
    bName: "빠른 실행",
    b: [
      "불완전해도 먼저 시도",
      "역할 경계가 유동적",
      "실수와 수정 비용을 감수",
    ],
    bVec: { FA: 1.2, SO: 0.6 },
    tags: ["process", "speed", "risk"],
  },
  {
    id: "q23",
    title: "성취를 인정받는 방식은?",
    aName: "조용한 만족",
    a: [
      "외부에서 크게 드러나지 않음",
      "내 기준으로 충분한 완성도",
      "경쟁과 비교가 적음",
    ],
    aVec: { BD: -1.7 },
    bName: "명확한 승부",
    b: [
      "순위와 성과가 공개",
      "보상과 지위가 결과에 연결",
      "경쟁 압박을 감수",
    ],
    bVec: { BD: 1.7 },
    tags: ["recognition", "competition", "achievement"],
  },
  {
    id: "q24",
    title: "좋은 동료와 독립성 중 무엇을 먼저 지키나요?",
    aName: "좋은 팀과 함께",
    a: [
      "신뢰하는 동료와 장기 협업",
      "일정과 기준은 팀에 맞춤",
      "큰 프로젝트를 함께 수행",
    ],
    aVec: { FA: -1.1, RM: -0.5 },
    bName: "혼자 결정",
    b: [
      "협업 자원은 제한적",
      "일정과 기준을 스스로 결정",
      "작지만 내 방식대로 완결",
    ],
    bVec: { FA: 1.4, RM: 0.2 },
    tags: ["team", "independence", "autonomy"],
  },
];

const combineAxisWeights = (
  optionA: AxisVector,
  optionB: AxisVector,
): AxisVector => {
  const keys: AxisKey[] = ["SO", "FA", "BD", "RM"];
  return Object.fromEntries(
    keys.map((key) => [
      key,
      Math.max(Math.abs(optionA[key] ?? 0), Math.abs(optionB[key] ?? 0)),
    ]),
  ) as AxisVector;
};

export const PACKAGE_QUESTIONS: PackageQuestion[] = packageSeeds.map(
  (seed) => ({
    ...sharedMetadata,
    id: seed.id,
    section: "package",
    questionType: "package",
    phase: "현실적 트레이드오프",
    title: seed.title,
    description:
      "현재 가능한 선택이 아니라, 두 조건 중 어느 삶을 더 원하게 될지를 기준으로 답하세요.",
    optionA: {
      id: `${seed.id}-a`,
      title: seed.aName,
      attributes: seed.a,
      axisVector: seed.aVec,
    },
    optionB: {
      id: `${seed.id}-b`,
      title: seed.bName,
      attributes: seed.b,
      axisVector: seed.bVec,
    },
    axisWeights: combineAxisWeights(seed.aVec, seed.bVec),
    tags: ["package", ...seed.tags],
    difficulty: seed.difficulty ?? 2,
    reverseKey: null,
  }),
);

interface ConsistencySeed {
  id: string;
  title: string;
  aName: string;
  a: string[];
  aVec: AxisVector;
  bName: string;
  b: string[];
  bVec: AxisVector;
  mirrorOf: string;
  mirrorMap: Record<Choice, Choice>;
  consistencyAxis: AxisKey;
}

const consistencySeeds: ConsistencySeed[] = [
  {
    id: "c1",
    title: "일하는 방식만 놓고 다시 고른다면?",
    aName: "내가 정하는 방식",
    a: [
      "업무 목표와 순서를 직접 설정",
      "필요한 기준도 스스로 만듦",
      "잘못된 판단의 책임도 직접 부담",
    ],
    aVec: { FA: 1.8 },
    bName: "검증된 방식",
    b: [
      "목표와 기준이 이미 명확함",
      "지원과 피드백을 빠르게 받음",
      "재량은 제한적",
    ],
    bVec: { FA: -1.8 },
    mirrorOf: "q1",
    mirrorMap: { A: "B", B: "A" },
    consistencyAxis: "FA",
  },
  {
    id: "c2",
    title: "같은 내용을 다른 표현으로 묻습니다.",
    aName: "큰 가능성",
    a: [
      "결과가 좋으면 보상이 크게 증가",
      "부진한 달의 수입 감소",
      "미래 생활 수준을 예측하기 어려움",
    ],
    aVec: { SO: 2.0 },
    bName: "확실한 기반",
    b: [
      "보상 증가 폭은 제한적",
      "매달 비슷한 생활 수준",
      "장기 계획을 세우기 쉬움",
    ],
    bVec: { SO: -2.0 },
    mirrorOf: "q2",
    mirrorMap: { A: "B", B: "A" },
    consistencyAxis: "SO",
  },
  {
    id: "c3",
    title: "성과와 회복 중 다시 하나를 택하세요.",
    aName: "빠른 성장",
    a: [
      "업무 밀도가 높음",
      "성과와 권한이 빠르게 증가",
      "일 밖의 에너지는 적게 남음",
    ],
    aVec: { BD: 2.0 },
    bName: "회복 가능한 속도",
    b: [
      "성장 속도는 보통",
      "퇴근 후 생활을 유지",
      "장기간 같은 리듬으로 지속",
    ],
    bVec: { BD: -2.0 },
    mirrorOf: "q3",
    mirrorMap: { A: "B", B: "A" },
    consistencyAxis: "BD",
  },
  {
    id: "c4",
    title: "생활 기반의 형태를 다시 고른다면?",
    aName: "이동하며 확장",
    a: [
      "새로운 도시와 환경",
      "관계와 자산은 분산될 수 있음",
      "경험과 선택지가 넓어짐",
    ],
    aVec: { RM: 2.0 },
    bName: "정착하며 축적",
    b: [
      "한 지역에 깊은 기반",
      "관계와 자산이 오래 누적",
      "환경 변화는 적음",
    ],
    bVec: { RM: -2.0 },
    mirrorOf: "q4",
    mirrorMap: { A: "B", B: "A" },
    consistencyAxis: "RM",
  },
];

export const CONSISTENCY_QUESTIONS: ConsistencyQuestion[] =
  consistencySeeds.map((seed) => ({
    ...sharedMetadata,
    id: seed.id,
    section: "consistency",
    questionType: "consistency",
    phase: "일관성 확인",
    title: seed.title,
    description:
      "현재 가능한 선택이 아니라, 두 조건 중 어느 삶을 더 원하게 될지를 기준으로 답하세요.",
    optionA: {
      id: `${seed.id}-a`,
      title: seed.aName,
      attributes: seed.a,
      axisVector: seed.aVec,
    },
    optionB: {
      id: `${seed.id}-b`,
      title: seed.bName,
      attributes: seed.b,
      axisVector: seed.bVec,
    },
    mirrorOf: seed.mirrorOf,
    mirrorMap: seed.mirrorMap,
    consistencyAxis: seed.consistencyAxis,
    axisWeights: combineAxisWeights(seed.aVec, seed.bVec),
    tags: ["consistency", seed.consistencyAxis.toLowerCase()],
    difficulty: 2,
    reverseKey: seed.mirrorOf,
  }));

export const QUESTIONS: AssessmentQuestion[] = [
  ...MAXDIFF_QUESTIONS,
  ...PACKAGE_QUESTIONS,
  ...CONSISTENCY_QUESTIONS,
].filter((question) => question.active);

export const QUESTION_COUNT = QUESTIONS.length;

export const getQuestionById = (id: string) =>
  QUESTIONS.find((question) => question.id === id);

export const getQuestionMetadata = (
  question: AssessmentQuestion,
): QuestionMetadata => question;
