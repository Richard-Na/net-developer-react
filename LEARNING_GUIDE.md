# 1단계 학습 가이드 — 리액트의 세 가지 기초

C#/닷넷 경력을 가진 사람이 리액트를 "읽고 고칠 수 있는 수준"까지 가는 것을 목표로 쓴 1단계입니다.
화면을 예쁘게 만드는 것이 목적이 아니라, **왜 이렇게 쓰는지**를 닷넷 경험에 붙여 설명하는 것이 목적입니다.

---

## 0. 먼저 실행해 보기

```bash
npm install
npm run dev
```

브라우저에서 안내되는 주소(보통 http://localhost:5173)를 열면 **1단계 학습** 화면이 나옵니다.

해 볼 것:

1. `전체 / 기술 / 증시` 를 번갈아 눌러 본다 → 목록이 즉시 걸러진다.
2. 글 카드의 `☆` 를 눌러 북마크하고, `북마크만 보기` 를 켠다.
3. 하트를 눌러 숫자가 1 늘고 다시 누르면 줄어드는지 본다.
4. 페이지 아래 `지금 이 순간의 state` 패널을 보면서 위 동작을 반복한다 → 버튼을 누를 때마다 값이 바뀌는 것이 그대로 보인다.
5. 상단 탭에서 `기존 작업물 · Serein` 을 눌러 원래 만들던 페이지가 그대로 남아 있는지 확인한다.

> 데이터는 모두 `src/data/topics.ts` 안의 학습용 샘플입니다. 서버가 없어서 파일 안에 상수로 두었습니다.

---

## 1. 한 문장 요약

> **화면은 컴포넌트(함수)의 반환값이고, state는 그 함수를 다시 실행시키는 값이다.**

닷넷과 가장 크게 갈리는 지점입니다.

| | WPF / WinForms | React |
| --- | --- | --- |
| 화면 요소 | 미리 만들어 둔 컨트롤 객체 | 렌더링할 때마다 새로 계산되는 JSX |
| 값이 바뀌면 | 컨트롤이 `PropertyChanged` 를 받아 스스로 갱신 | 컴포넌트 **함수가 처음부터 다시 실행**됨 |
| 상태 보관 위치 | 컨트롤/뷰모델 필드 | 리액트 내부 저장소(`useState` 훅) |
| 화면 갱신 | 변경된 컨트롤만 | 새로 만든 결과와 이전 결과를 비교해 **바뀐 DOM만** 반영 |

그래서 컴포넌트 함수 안의 `const temp = 0` 같은 지역 변수는 **다시 실행될 때마다 초기화**되고,
`useState` 로 만든 값만 렌더링 사이에 살아남습니다. 이 한 가지가 1단계의 뿌리입니다.

---

## 2. 파일을 읽는 순서

아래 순서대로 보면 의존 관계가 끊기지 않습니다.

| 순서 | 파일 | 여기서 확인할 것 |
| --- | --- | --- |
| 1 | `src/data/topics.ts` | `type`/`interface` 로 데이터 모양을 먼저 정하는 습관. `Record<K,V>` = C# `Dictionary<K,V>` |
| 2 | `src/components/TopicCard.tsx` | **① 컴포넌트 + Props.** props 인터페이스, 구조 분해, 읽기 전용 규칙, 콜백으로 부모에게 알리기 |
| 3 | `src/steps/Step1Basics.tsx` | **② `useState`** (여러 개의 상태), **③ `.filter().map()` + `key`** (목록 렌더링), 화면 조립 |
| 4 | `src/App.tsx` | 조건부 렌더링 — state 값에 따라 다른 컴포넌트를 그리는 법 (탭 전환) |
| 5 | `src/steps/Step1Basics.css` | 클래스 이름으로 스타일을 입히는 방식 (`s1-` 접두사로 기존 페이지와 분리) |
| 6 | `src/portfolio/PortfolioSite.tsx` | 기존에 만든 페이지. 같은 `useState`/`useEffect` 가 실제로 어떻게 쓰였는지 비교 |

각 파일에는 `// ── 개념 N ──` 주석으로 해당 부분이 표시되어 있습니다. 주석을 먼저 읽고 코드를 보세요.

---

## 3. 세 가지 개념을 C#에 붙여 보기

### ① 컴포넌트 + Props — `TopicCard`

```tsx
export interface TopicCardProps {
  topic: Topic
  liked: boolean
  onToggleLike: (id: string) => void
}

export function TopicCard({ topic, liked, onToggleLike }: TopicCardProps) {
  return <article>{topic.title}</article>
}
```

- 컴포넌트는 **props를 받아 JSX를 돌려주는 함수**입니다. 클래스도, 상속도 없습니다.
- C# 대응: Blazor의 `[Parameter] public Topic Topic { get; set; }`, 또는 모델을 받아 View를 반환하는 액션 메서드.
- `interface` 는 C#의 `record` 선언에 해당합니다. 다만 타입은 컴파일할 때만 검사되고 JS 파일에는 남지 않습니다.
- **props는 읽기 전용**입니다. 자식이 부모 값을 고칠 수 없고, 바꿀 일이 있으면 `onToggleLike` 같은 **콜백**으로 부모에게 부탁합니다 (C#의 `Action<string>` 대리자를 넘기는 모양).

```tsx
// 부모가 호출 — 이것이 사실상 "함수 호출"입니다
<TopicCard
  key={topic.id}
  topic={topic}
  liked={likedIds.includes(topic.id)}
  likeCount={likeCounts[topic.id]}
  bookmarked={bookmarks.includes(topic.id)}
  onToggleLike={toggleLike}
  onToggleBookmark={toggleBookmark}
/>
```

### ② `useState` — 다시 실행돼도 남는 값

```tsx
const [category, setCategory] = useState<CategoryFilter>('all')

setCategory('tech')                                  // 새 값으로 교체
setBookmarks((prev) => toggleInList(prev, id))        // 이전 값 기반 갱신
setLikeCounts((prev) => ({ ...prev, [id]: prev[id] + 1 }))  // 새 객체로 교체
```

- `useState` 는 **값 + 그 값을 바꾸는 함수** 한 쌍을 돌려줍니다.
- `set...` 을 호출하면 이 컴포넌트 함수가 다시 실행되고, 새로 만들어진 JSX가 화면에 반영됩니다.
- WPF의 `INotifyPropertyChanged` 와 목적은 같지만 방향이 반대입니다. 속성이 알리는 대신, **값을 바꾸는 함수가 다시 그리라는 신호**입니다.
- 배열·객체는 **직접 고치지 않고 사본을 만듭니다**. `push`/`= ` 로 원본을 바꾸면 리액트가 "바뀌었다"고 알아채지 못합니다. C#의 `with` 식과 비슷한 발상입니다.
- `prev => ...` 형태는 연속 클릭에도 안전합니다. 리액트가 갱신을 한 줄로 세워 처리하기 때문에 C#의 `lock` 은 필요 없습니다.

**중요:** `visibleTopics` 처럼 **state로부터 계산되는 값은 state로 또 만들지 않습니다.** 매 렌더링마다 계산하면 두 값이 어긋날 일이 없습니다.

### ③ `.filter().map()` + `key` — LINQ와 거의 같다

```tsx
const visibleTopics = topics
  .filter((topic) => category === 'all' || topic.category === category)
  .filter((topic) => !onlyBookmarked || bookmarks.includes(topic.id))

{visibleTopics.map((topic) => (
  <TopicCard key={topic.id} topic={topic} />
))}
```

| JS | C# LINQ |
| --- | --- |
| `arr.filter(f)` | `seq.Where(f)` |
| `arr.map(f)` | `seq.Select(f)` |
| `arr.reduce(f, init)` | `seq.Aggregate(init, f)` |
| `arr.includes(x)` | `seq.Contains(x)` |

- 다른 점은 **평가 시점**: JS 배열 메서드는 호출 즉시 새 배열을 만들고(즉시 평가), LINQ는 `foreach` 로 열거할 때 계산합니다(지연 평가).
- `key` 는 리액트가 목록 항목을 알아보는 **식별자**입니다. 항목이 추가·삭제·정렬될 때 DOM을 재사용할 기준이 됩니다.
- `key` 는 컴포넌트의 props로 **전달되지 않습니다**(예약된 prop). 그래서 `TopicCard` 안에서 `key` 를 읽을 수 없고, 필요하면 `id` 같은 값을 따로 넘깁니다.

---

## 4. 직접 해 볼 연습 (추천 순서)

1. **정렬 추가하기** — `useState<'latest' | 'popular'>` 를 하나 만들고, `visibleTopics` 를 `[...].sort((a, b) => b.likes - a.likes)` 로 바꿔 보세요.
   힌트: `sort` 는 원본을 바꾸므로 스프레드로 사본을 먼저 만듭니다.
2. **검색어 필터** — `<input>` 하나와 `keyword` state를 추가하고 `.filter((t) => t.title.includes(keyword))` 를 붙여 보세요.
   `onChange={(e) => setKeyword(e.target.value)}` 의 `e` 는 C#의 이벤트 인자입니다.
3. **컴포넌트 쪼개기** — 지금 `Step1Basics.tsx` 에 있는 필터 버튼 묶음을 `CategoryFilter` 컴포넌트로 빼 보세요. props는 `value` 와 `onChange` 두 개면 충분합니다.
4. **`key` 실험** — `key={topic.id}` 를 `key={index}` 로 바꾸고 정렬을 추가해 보세요. 카드가 엉뚱하게 바뀌는 것을 눈으로 확인하는 것이 이 실습의 목적입니다.

---

## 5. 다음 단계 예고

- **2단계 `useEffect`** — 화면이 처음 나타날 때 데이터를 가져오기(지금 `src/portfolio/PortfolioSite.tsx` 의 시스템 모니터가 이미 `useEffect` + `fetch` + `setInterval` 예제입니다), 정리(cleanup) 함수로 타이머 끄기.
- **3단계 컴포넌트 분리와 합성** — `children`, 레이아웃 컴포넌트, 목록/상세 구조.
- **4단계 서버 데이터** — 실제 기술·증시 정보 API를 붙이고, 로딩·에러 상태를 다루기.
- **5단계 배포** — Cloudflare Pages에 올려 개인 사이트로 공개.

---

## 6. 자주 걸리는 곳 (닷넷 개발자 기준)

- **`{}` 는 코드, JSX는 값** — JSX 안에서 C#처럼 문장을 쓰려 하면 막힙니다. `{조건 && <div/>}` 처럼 **식**만 넣습니다. `if` 문이 필요하면 JSX 밖에서 쓰거나 삼항 연산자를 씁니다.
- **`className`, `htmlFor`** — C#/HTML의 `class`, `for` 는 JS 예약어라 이름이 다릅니다.
- **`onClick={fn}` vs `onClick={fn()}`** — 후자는 렌더링 중에 실행됩니다. C#에서 `button.Click += Handler` 와 `button.Click += Handler()` 의 차이와 같습니다.
- **state를 직접 고치지 않기** — `bookmarks.push(id)` 는 화면을 바꾸지 않습니다. 반드시 `setBookmarks(...)` 에 새 배열을 넘깁니다.
- **`key` 누락** — `map` 으로 JSX를 만들 때 `key` 가 없으면 콘솔 경고가 나고, 목록 갱신이 어긋날 수 있습니다.
