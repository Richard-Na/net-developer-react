# net-developer-react

C#/닷넷 개발자가 리액트를 직접 만들면서 익히는 학습 저장소입니다.
최종 목표는 **기술·증시 정보를 올리는 개인 사이트**이고, 그 사이트를 한 단계씩 키워 갑니다.

- 스택: React 19 + TypeScript + Vite
- 1단계(현재): 컴포넌트·Props / useState / `.filter().map()` 목록 렌더링
- 화면 상단 탭에서 **1단계 학습** 화면과 **기존 작업물(Serein 소개 페이지)** 을 오갈 수 있습니다.

## 실행 방법

```bash
npm install      # 처음 한 번만
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 타입 검사(tsc -b) + 배포용 빌드
npm run lint     # ESLint 검사
```

Node 20 이상이 필요합니다.

## 폴더 구조

```text
src/
  App.tsx                     화면 전환 껍데기 (탭: 1단계 / 기존 작업물)
  AppShell.css                상단 탭 스타일
  steps/
    Step1Basics.tsx           1단계 학습 화면 — 이번 단계의 본문
    Step1Basics.css           1단계 화면 스타일 (s1- 접두사로 격리)
  components/
    TopicCard.tsx             글 카드 컴포넌트 (컴포넌트 + Props 예제)
  data/
    topics.ts                 타입 정의와 샘플 데이터
  portfolio/
    PortfolioSite.tsx         기존에 만든 Serein 소개 페이지 (내용 그대로 보존)
    PortfolioSite.css
    Monitor.css
  assets/ · index.css · main.tsx
```

## 학습 안내

개념 설명, 파일을 읽는 순서, 직접 해 볼 연습 문제는 **[LEARNING_GUIDE.md](./LEARNING_GUIDE.md)** 에 정리했습니다.
1단계의 핵심만 먼저 보면 이렇습니다.

| 리액트 | 이 저장소의 예 | C#/닷넷에서 견줄 만한 것 |
| --- | --- | --- |
| 컴포넌트 + Props | `TopicCard` 가 `topic`, `onToggleLike` 를 받아 그림 | Blazor `[Parameter]`, `record` 매개변수 |
| `useState` | `category`, `bookmarks`, `likedIds`, `likeCounts` | `INotifyPropertyChanged` (목적은 같고 방향은 반대) |
| `.filter().map()` + `key` | `visibleTopics` 를 걸러 카드 목록으로 변환 | LINQ `Where()` / `Select()` |

> `src/data/topics.ts` 의 글 데이터는 화면과 타입을 익히기 위한 **학습용 샘플**입니다. 실제 뉴스나 시세가 아닙니다.

## 참고: Vite 템플릿 정보

이 프로젝트는 Vite의 React + TypeScript 템플릿에서 시작했습니다.

- 공식 React 플러그인: `@vitejs/plugin-react` (Oxc 기반)
- React Compiler는 기본으로 켜져 있지 않습니다. 필요하면 [설치 안내](https://react.dev/learn/react-compiler/installation)를 따르세요.
- 타입 인식 lint 규칙(`recommendedTypeChecked` 등)을 쓰려면 `eslint.config.js` 의 `extends` 를 확장하면 됩니다. 자세한 예시는 [typescript-eslint](https://typescript-eslint.io/getting-started/typed-linting) 문서에 있습니다.
