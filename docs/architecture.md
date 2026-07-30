# 서비스 아키텍처

## 설계 원칙

화면은 질문이 어떤 계산 모델을 사용하는지 알지 못한다. 질문 데이터, 응답 상태, 점수 계산, 결과 해석, 표현 컴포넌트를 독립적으로 교체할 수 있게 분리한다.

## 주요 경계

```text
src/data
  질문, 가치, 축, 16개 타입의 버전 관리 데이터

src/store
  검사 진행 상태와 버전 검증이 있는 localStorage 저장

src/domain/scoring
  ScoringEngine 인터페이스와 HeuristicScoringEngine

src/domain/results
  타입 프로필, 축 강도, 경계축, 내적 충돌 해석

src/components/assessment
  데이터와 엔진을 소비하는 화면 컴포넌트
```

## 질문 데이터

모든 질문은 다음 운영 메타데이터를 가진다.

- `id`
- `section`
- `questionType`
- `axisWeights`
- `tags`
- `difficulty`
- `reverseKey`
- `dependencies`
- `locale`
- `active`
- `version`

MaxDiff는 `optionIds`, 패키지는 `optionA`와 `optionB`, 일관성 질문은 추가로 `mirrorOf`, `mirrorMap`, `consistencyAxis`를 가진다.

관리자 페이지나 원격 질문 DB를 추가할 때 UI 컴포넌트 대신 `AssessmentQuestion` 계약을 구현하면 된다.

## 점수 엔진

`ScoringEngine`은 다음 입력과 출력만 계약으로 가진다.

```text
answers + questions + values
  → rawAxisScores
  → normalizedAxisScores
  → valuePriorities
  → consistency
  → typeCode
  → boundaryAxes
```

현재 `HeuristicScoringEngine`은 레거시와 같은 MaxDiff ±0.9, 패키지 벡터 합산, `tanh(raw / 15)` 정규화를 사용한다. Bradley-Terry, Thurstone, IRT, Conjoint, Hierarchical Bayes 엔진은 이 인터페이스 뒤에 추가한다.

## 저장

- v2 키: `lifeStrategy16StateV2`
- 레거시 키: `lifeStrategy16State`
- 현재 스키마 버전: `1`

저장 데이터는 Zod로 검증한다. v2 데이터가 없으면 기존 정적 프로토타입의 응답과 현실 조건을 한 번 마이그레이션한다. 결과 화면도 새로고침 뒤 복구한다.

## 결과 확장

현재 결과 엔진은 타입, 축 강도, 경계축, 핵심 가치, 내적 충돌, 응답 품질만 만든다. 커리어, 조직, 창업, 국가, 도시, 라이프스타일 추천은 독립적인 후속 모듈로 추가하고, 검증되지 않은 추천은 기본 결과에 넣지 않는다.

## PWA

Web App Manifest, standalone 표시, `viewport-fit=cover`, Apple web-app 메타데이터와 safe-area UI를 적용했다. 설치 아이콘과 오프라인 서비스 워커는 브랜드 자산과 캐시 무효화 정책이 정해진 뒤 추가한다.
