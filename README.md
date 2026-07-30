# Life Strategy 16

성격이 아니라 **이상적으로 원하는 삶의 형태**를 측정하는 36문항 선택형 검사입니다.

현재 저장소에는 두 기준점이 있습니다.

- `index.html`: 브라우저에서 바로 실행되는 v2 정적 프로토타입
- `legacy/life_strategy_16_prototype_v2.html`: 전달받은 원본의 변경 없는 백업
- `src/`: Next.js 서비스 전환본

## 검사 구조

| 구간 | 문항 수 | 역할 |
| --- | ---: | --- |
| 현실 조건 | 점수 미반영 | 최소 소득, 노동시간, 변동성, 야간·주말 근무 필터 |
| MaxDiff | 8 | 네 가지 좋은 가치 중 가장 중요/덜 중요한 가치 선택 |
| Life Package | 24 | 서로 다른 장단점을 가진 삶의 패키지 선택 |
| Consistency | 4 | 같은 축을 다른 표현과 순서로 재확인 |

결과는 네 양극축을 조합한 16가지 타입과 연속 점수, 핵심 가치, 내적 충돌, 응답 일관성을 함께 보여줍니다.

- 안정(S) ↔ 기회(O)
- 구조(F) ↔ 자율(A)
- 여유(B) ↔ 성취(D)
- 정착(R) ↔ 탐색(M)

## Next.js 서비스 실행

Node.js 20.9 이상이 필요합니다.

```bash
npm install
npm run dev
```

기본 개발 주소는 `http://localhost:3000/`입니다.

```bash
npm test
npm run typecheck
npm run lint
npm run build
```

## 정적 기준점 실행

```bash
python3 -m http.server 4180
```

브라우저에서 `http://127.0.0.1:4180/`을 엽니다.

## 원본 무결성

전달받은 원본, 루트 기준점, 레거시 백업의 SHA-256은 모두 다음과 같습니다.

```text
94259c01fa2e6bd8ac728a1952c8c005fe82bcc8698562894374834b78fb1b17
```

## 문서

- [레거시 구조와 계산 흐름](docs/legacy-analysis.md)
- [확인된 한계](docs/known-limitations.md)
- [서비스 아키텍처](docs/architecture.md)
- [디자인 QA](design-qa.md)

## 서비스 전환본의 특징

- 질문 문구와 메타데이터를 `src/data`에 분리
- 교체 가능한 `ScoringEngine` 인터페이스와 v1 휴리스틱 엔진
- 타입, 축 강도, 핵심 가치, 내적 충돌을 분리한 결과 엔진
- Zod 스키마 검증과 레거시 localStorage 마이그레이션
- 모바일 고정 진행 컨트롤과 safe-area 대응
- 라이트/다크 모드, 모션 감소, 명시적인 선택 상태
- Web App Manifest와 Apple web-app 메타데이터
- 문항·점수·저장 계약에 대한 단위 테스트

## 상태

현재 계산은 제품 동작을 검증하기 위한 휴리스틱입니다. 심리측정적으로 검증된 최종 모형이라고 주장하지 않으며, 서비스화 전 표본 수집·문항 분석·요인 구조 검토·문항 보정이 필요합니다.
