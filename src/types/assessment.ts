export const AXIS_KEYS = ["SO", "FA", "BD", "RM"] as const;

export type AxisKey = (typeof AXIS_KEYS)[number];
export type Choice = "A" | "B";
export type Locale = "ko-KR";
export type QuestionSection = "maxdiff" | "package" | "consistency";
export type QuestionType = "maxdiff" | "package" | "consistency";
export type MaxDiffAnswerUnit =
  | "nonnegotiable-life-condition"
  | "end-of-day-satisfaction"
  | "long-term-decision"
  | "career-growth-path"
  | "work-satisfaction"
  | "compounding-life-asset"
  | "workplace-environment"
  | "opportunity-nonnegotiable";
export type TypeCode =
  | "SFBR"
  | "SFBM"
  | "SFDR"
  | "SFDM"
  | "SABR"
  | "SABM"
  | "SADR"
  | "SADM"
  | "OFBR"
  | "OFBM"
  | "OFDR"
  | "OFDM"
  | "OABR"
  | "OABM"
  | "OADR"
  | "OADM";

export type AxisVector = Partial<Record<AxisKey, number>>;
export type AxisScoreMap = Record<AxisKey, number>;

export interface QuestionMetadata {
  id: string;
  section: QuestionSection;
  questionType: QuestionType;
  title: string;
  description: string;
  phase: string;
  axisWeights: AxisVector;
  tags: string[];
  difficulty: 1 | 2 | 3 | 4 | 5;
  reverseKey: string | null;
  dependencies: string[];
  locale: Locale;
  active: boolean;
  version: number;
}

export interface MaxDiffQuestion extends QuestionMetadata {
  questionType: "maxdiff";
  section: "maxdiff";
  answerUnit: MaxDiffAnswerUnit;
  optionIds: string[];
  optionCopy: Record<string, Pick<ValueItem, "title" | "description">>;
}

export interface LifePackage {
  id: string;
  title: string;
  attributes: string[];
  axisVector: AxisVector;
}

export interface PackageQuestion extends QuestionMetadata {
  questionType: "package";
  section: "package";
  optionA: LifePackage;
  optionB: LifePackage;
}

export interface ConsistencyQuestion extends QuestionMetadata {
  questionType: "consistency";
  section: "consistency";
  optionA: LifePackage;
  optionB: LifePackage;
  mirrorOf: string;
  mirrorMap: Record<Choice, Choice>;
  consistencyAxis: AxisKey;
}

export type AssessmentQuestion =
  | MaxDiffQuestion
  | PackageQuestion
  | ConsistencyQuestion;

export interface ValueItem {
  id: string;
  title: string;
  description: string;
  axisVector: AxisVector;
  tags: string[];
  locale: Locale;
  active: boolean;
  version: number;
}

export interface MaxDiffAnswer {
  best: string | null;
  worst: string | null;
}

export type QuestionAnswer = MaxDiffAnswer | Choice;
export type AssessmentAnswers = Record<string, QuestionAnswer>;

export interface Constraints {
  minIncome: string;
  maxHours: string;
  variance: string;
  weekend: string;
}

export interface ValuePriority extends ValueItem {
  score: number;
}

export interface ConsistencyScore {
  matched: number;
  total: number;
  percentage: number;
}

export interface ScoringResult {
  rawAxisScores: AxisScoreMap;
  normalizedAxisScores: AxisScoreMap;
  valuePriorities: ValuePriority[];
  consistency: ConsistencyScore;
  typeCode: TypeCode;
  boundaryAxes: AxisKey[];
}

export interface TypeProfile {
  code: TypeCode;
  name: string;
  kicker: string;
  summary: string;
  portrait: string;
  strengths: string[];
  careerIds: string[];
  lifestyles: string[];
  environments: string[];
  watchouts: string[];
  nextSteps: string[];
}

export type CareerEarningPotential = "medium" | "high" | "very-high";
export type CareerHoursPattern = "bounded" | "flexible" | "demanding";
export type CareerIncomeVariance = "stable" | "mixed" | "variable";
export type CareerWeekendDemand = "rare" | "occasional" | "common";

export interface CareerProfile {
  id: string;
  title: string;
  description: string;
  earningPotential: CareerEarningPotential;
  hoursPattern: CareerHoursPattern;
  incomeVariance: CareerIncomeVariance;
  weekendDemand: CareerWeekendDemand;
}

export interface CareerPlaybook {
  whyItFits: string;
  workExamples: [string, string];
  entryRoute: string;
  trialAction: string;
}

export type AssessmentScreen = "intro" | "quiz" | "result";

export interface PersistedAssessmentState {
  schemaVersion: 8;
  screen: AssessmentScreen;
  index: number;
  answers: AssessmentAnswers;
  constraints: Constraints;
  updatedAt: string;
}
