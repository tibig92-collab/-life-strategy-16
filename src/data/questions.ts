import type {
  AssessmentQuestion,
  AxisKey,
  AxisVector,
  Choice,
  ConsistencyQuestion,
  MaxDiffQuestion,
  PackageQuestion,
  QuestionMetadata,
} from "@/types/assessment";

const sharedMetadata = {
  locale: "ko-KR" as const,
  active: true,
  version: 1,
  dependencies: [] as string[],
};

interface MaxDiffSeed {
  title: string;
  options: Array<{
    id: string;
    title: string;
    description: string;
  }>;
}

const maxDiffSeeds: MaxDiffSeed[] = [
  {
    title: "삶의 기반이 흔들릴 때, 무엇부터 지키겠어요?",
    options: [
      {
        id: "income_stability",
        title: "안정적인 월 소득",
        description: "생활 수준이 크게 흔들리지 않는 경제 기반",
      },
      {
        id: "autonomy",
        title: "내 방식대로 결정",
        description: "시간, 목표와 일하는 방식을 직접 선택하는 권한",
      },
      {
        id: "achievement",
        title: "높은 목표를 달성",
        description: "어려운 결과를 만들며 빠르게 성장하는 경험",
      },
      {
        id: "mobility",
        title: "사는 곳을 바꿀 자유",
        description: "도시와 국가를 옮기며 삶의 선택지를 넓히는 가능성",
      },
    ],
  },
  {
    title: "좋은 일상이 유지되려면 무엇이 가장 중요할까요?",
    options: [
      {
        id: "time",
        title: "일 밖의 충분한 시간",
        description: "회복, 취미와 관계에 쓸 수 있는 시간과 에너지",
      },
      {
        id: "autonomy",
        title: "업무 순서를 주도",
        description: "해야 할 일의 우선순위와 진행 방식을 직접 결정",
      },
      {
        id: "roots",
        title: "한곳에 쌓이는 기반",
        description: "관계, 전문성과 자산이 오래 누적되는 생활",
      },
      {
        id: "recognition",
        title: "인정받는 영향력",
        description: "내 성과가 보이고 더 큰 결정에 영향을 미치는 위치",
      },
    ],
  },
  {
    title: "시간과 관계, 경험 사이에서 우선순위를 정해보세요.",
    options: [
      {
        id: "time",
        title: "회복을 위한 여백",
        description: "일을 마친 뒤에도 나와 사람들에게 쓸 힘이 남는 삶",
      },
      {
        id: "calm",
        title: "평온한 생활 리듬",
        description: "긴장과 갈등이 적고 마음이 오래 소모되지 않는 상태",
      },
      {
        id: "mobility",
        title: "여러 도시에서의 경험",
        description: "낯선 환경에 머물며 새로운 가능성을 발견하는 생활",
      },
      {
        id: "belonging",
        title: "오래 함께할 사람들",
        description: "신뢰하는 관계와 공동체 안에서 느끼는 깊은 소속감",
      },
    ],
  },
  {
    title: "성장 경로를 설계할 때 먼저 확보할 것은 무엇인가요?",
    options: [
      {
        id: "upside",
        title: "큰 보상 가능성",
        description: "변동을 감수하더라도 소득과 기회가 크게 커질 상한",
      },
      {
        id: "structure",
        title: "명확한 역할과 지원",
        description: "검증된 절차와 필요한 자원을 제공받는 환경",
      },
      {
        id: "roots",
        title: "한 분야의 깊은 기반",
        description: "전문성, 평판과 자산이 한 방향으로 누적되는 경로",
      },
      {
        id: "mobility",
        title: "새로운 분야로 이동",
        description: "역할과 시장을 바꾸며 경험의 폭을 넓히는 경로",
      },
    ],
  },
  {
    title: "가능성이 모두 열려 있다면 무엇을 선택의 기준으로 삼나요?",
    options: [
      {
        id: "upside",
        title: "빠르게 커지는 가능성",
        description: "위험이 있어도 성공했을 때 삶의 선택권이 크게 증가",
      },
      {
        id: "autonomy",
        title: "목표와 일정의 결정권",
        description: "남의 승인보다 내 판단을 기준으로 움직이는 방식",
      },
      {
        id: "calm",
        title: "정신적으로 편안한 일상",
        description: "긴급 상황과 갈등에 끌려다니지 않는 생활",
      },
      {
        id: "creativity",
        title: "내 취향이 남는 창작",
        description: "판단과 감각이 결과물에 분명하게 드러나는 일",
      },
    ],
  },
  {
    title: "오래 남기고 싶은 삶의 자산은 무엇인가요?",
    options: [
      {
        id: "income_stability",
        title: "흔들리지 않는 생활비",
        description: "예상 가능한 수입으로 장기 계획을 세우는 기반",
      },
      {
        id: "roots",
        title: "한 지역에 쌓이는 자산",
        description: "집, 관계와 생활 인프라가 오랫동안 누적되는 상태",
      },
      {
        id: "belonging",
        title: "깊은 신뢰 관계",
        description: "어려울 때 서로 의지할 수 있는 사람들과의 연결",
      },
      {
        id: "creativity",
        title: "내 생각이 담긴 결과물",
        description: "시간이 지나도 나의 관점과 표현이 남는 창작",
      },
    ],
  },
  {
    title: "일의 질을 결정하는 핵심 조건은 무엇인가요?",
    options: [
      {
        id: "time",
        title: "여유로운 저녁과 주말",
        description: "업무 밖에서도 건강과 관계를 유지할 수 있는 리듬",
      },
      {
        id: "structure",
        title: "분명한 기준과 지원 체계",
        description: "기대 역할을 알고 필요한 피드백과 자원을 받는 환경",
      },
      {
        id: "achievement",
        title: "큰 성취와 빠른 성장",
        description: "높은 난도의 목표를 해결하며 역량을 확장하는 경험",
      },
      {
        id: "creativity",
        title: "새로운 것을 만드는 자유",
        description: "정해진 답보다 나만의 해법을 시도할 수 있는 여지",
      },
    ],
  },
  {
    title: "지속 가능한 성공을 위해 먼저 필요한 것은 무엇인가요?",
    options: [
      {
        id: "income_stability",
        title: "계획 가능한 수입",
        description: "미래의 지출과 생활 수준을 안정적으로 설계할 기반",
      },
      {
        id: "structure",
        title: "역할과 절차가 분명한 환경",
        description: "책임 범위와 의사결정 기준을 예측할 수 있는 체계",
      },
      {
        id: "calm",
        title: "과도한 긴장 없는 삶",
        description: "성과를 내면서도 마음의 평온을 잃지 않는 상태",
      },
      {
        id: "recognition",
        title: "밖으로 드러나는 영향력",
        description: "성과가 인정과 권한으로 이어지는 위치",
      },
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
    description:
      "네 가치 모두 바람직합니다. 표현이 달라도 같은 핵심 가치가 다른 조합에 다시 등장할 수 있습니다.",
    optionIds: seed.options.map((option) => option.id),
    optionCopy: Object.fromEntries(
      seed.options.map(({ id, title, description }) => [
        id,
        { title, description },
      ]),
    ),
    axisWeights: {},
    tags: ["maxdiff", "values"],
    difficulty: 2,
    reverseKey: null,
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
    title: "결정권과 책임이 함께 움직인다면?",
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
    title: "같은 보상이라면 어떤 속도를 택하겠어요?",
    aName: "지속 가능한 리듬",
    a: [
      "주 37시간",
      "퇴근 후 운동과 약속 가능",
      "성장 속도는 완만함",
      "큰 경쟁 없이 오래 지속",
    ],
    aVec: { BD: -2.1 },
    bName: "집중 성장기",
    b: [
      "주 50시간",
      "퇴근 후 에너지가 적게 남음",
      "3년간 빠른 성장",
      "성과와 책임이 크게 증가",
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
    title: "장소 자유를 위해 기반 축적을 늦출 수 있나요?",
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
    title: "일정의 자유와 예측 가능성은 다릅니다.",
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
