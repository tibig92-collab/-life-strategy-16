"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useSyncExternalStore,
} from "react";

import { QUESTIONS } from "@/data/questions";
import {
  ASSESSMENT_STORAGE_KEY,
  LEGACY_STORAGE_KEY,
  createInitialPersistedState,
  migrateLegacyAssessment,
  parsePersistedAssessment,
  serializePersistedAssessment,
} from "@/store/persistence";
import type {
  AssessmentAnswers,
  AssessmentQuestion,
  AssessmentScreen,
  Constraints,
  MaxDiffAnswer,
  PersistedAssessmentState,
  QuestionAnswer,
} from "@/types/assessment";

type StoreState = Omit<PersistedAssessmentState, "updatedAt">;

type StoreAction =
  | { type: "hydrate"; payload: StoreState }
  | { type: "set-constraints"; payload: Constraints }
  | { type: "start" }
  | { type: "answer"; questionId: string; answer: QuestionAnswer }
  | { type: "next" }
  | { type: "back" }
  | { type: "show-result" }
  | { type: "restart" };

const withoutUpdatedAt = (
  persisted: PersistedAssessmentState,
): StoreState => ({
  schemaVersion: persisted.schemaVersion,
  screen: persisted.screen,
  index: persisted.index,
  answers: persisted.answers,
  constraints: persisted.constraints,
});

const initialState = withoutUpdatedAt(createInitialPersistedState());

const createStoreInitialState = () => {
  if (typeof window === "undefined") return initialState;
  const restored = parsePersistedAssessment(
    window.localStorage.getItem(ASSESSMENT_STORAGE_KEY),
  );
  if (restored) return withoutUpdatedAt(restored);

  const migrated = migrateLegacyAssessment(
    window.localStorage.getItem(LEGACY_STORAGE_KEY),
  );
  return migrated ? withoutUpdatedAt(migrated) : initialState;
};

function reducer(state: StoreState, action: StoreAction): StoreState {
  switch (action.type) {
    case "hydrate":
      return action.payload;
    case "set-constraints":
      return { ...state, constraints: action.payload };
    case "start":
      return {
        ...state,
        screen: "quiz",
        index: 0,
        answers: {},
      };
    case "answer":
      return {
        ...state,
        answers: {
          ...state.answers,
          [action.questionId]: action.answer,
        },
      };
    case "next":
      return {
        ...state,
        index: Math.min(QUESTIONS.length - 1, state.index + 1),
      };
    case "back":
      return { ...state, index: Math.max(0, state.index - 1) };
    case "show-result":
      return { ...state, screen: "result" };
    case "restart":
      return initialState;
  }
}

export function isQuestionComplete(
  question: AssessmentQuestion,
  answer: QuestionAnswer | undefined,
) {
  if (question.questionType === "maxdiff") {
    if (!answer || typeof answer === "string") return false;
    return Boolean(
      answer.best &&
        answer.worst &&
        answer.best !== answer.worst &&
        question.optionIds.includes(answer.best) &&
        question.optionIds.includes(answer.worst),
    );
  }
  return answer === "A" || answer === "B";
}

export function updateMaxDiffAnswer(
  current: MaxDiffAnswer | undefined,
  action: "best" | "worst",
  valueId: string,
): MaxDiffAnswer {
  const next = current
    ? { ...current }
    : { best: null, worst: null };

  if (action === "best") {
    next.best = next.best === valueId ? null : valueId;
    if (next.worst === valueId) next.worst = null;
  } else {
    next.worst = next.worst === valueId ? null : valueId;
    if (next.best === valueId) next.best = null;
  }

  return next;
}

export function resetMaxDiffAnswer(): MaxDiffAnswer {
  return { best: null, worst: null };
}

export interface AssessmentStore {
  hydrated: boolean;
  screen: AssessmentScreen;
  index: number;
  answers: AssessmentAnswers;
  constraints: Constraints;
  currentQuestion: AssessmentQuestion;
  currentAnswer: QuestionAnswer | undefined;
  canProceed: boolean;
  answeredCount: number;
  setConstraints: (constraints: Constraints) => void;
  start: () => void;
  answer: (questionId: string, answer: QuestionAnswer) => void;
  next: () => void;
  back: () => void;
  showResult: () => void;
  restart: () => void;
}

export function useAssessmentStore(): AssessmentStore {
  const [state, dispatch] = useReducer(
    reducer,
    undefined,
    createStoreInitialState,
  );
  const hydrated = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(
      ASSESSMENT_STORAGE_KEY,
      serializePersistedAssessment(state),
    );
  }, [hydrated, state]);

  const currentQuestion = QUESTIONS[state.index];
  const currentAnswer = state.answers[currentQuestion.id];

  const setConstraints = useCallback(
    (constraints: Constraints) =>
      dispatch({ type: "set-constraints", payload: constraints }),
    [],
  );
  const start = useCallback(() => dispatch({ type: "start" }), []);
  const answer = useCallback(
    (questionId: string, value: QuestionAnswer) =>
      dispatch({ type: "answer", questionId, answer: value }),
    [],
  );
  const next = useCallback(() => dispatch({ type: "next" }), []);
  const back = useCallback(() => dispatch({ type: "back" }), []);
  const showResult = useCallback(
    () => dispatch({ type: "show-result" }),
    [],
  );
  const restart = useCallback(() => {
    window.localStorage.removeItem(ASSESSMENT_STORAGE_KEY);
    dispatch({ type: "restart" });
  }, []);

  return useMemo(
    () => ({
      hydrated,
      screen: state.screen,
      index: state.index,
      answers: state.answers,
      constraints: state.constraints,
      currentQuestion,
      currentAnswer,
      canProceed: isQuestionComplete(currentQuestion, currentAnswer),
      answeredCount: QUESTIONS.filter((question) =>
        isQuestionComplete(question, state.answers[question.id]),
      ).length,
      setConstraints,
      start,
      answer,
      next,
      back,
      showResult,
      restart,
    }),
    [
      hydrated,
      state,
      currentQuestion,
      currentAnswer,
      setConstraints,
      start,
      answer,
      next,
      back,
      showResult,
      restart,
    ],
  );
}
