import { useState } from 'react'
import { TopicCard } from '../components/TopicCard'
import { CATEGORY_LABEL, topics } from '../data/topics'
import type { TopicCategory } from '../data/topics'
import './Step1Basics.css'

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * 1단계 — 리액트의 세 가지 기초
 *   ① 컴포넌트 + Props  ② useState  ③ .filter().map() 목록 렌더링
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * 10년 넘게 C#/닷넷을 다뤄 온 눈으로 보면 리액트는 이렇게 요약됩니다.
 *
 *   화면 = 컴포넌트(함수)의 반환값
 *   상태(state) = 그 함수가 다시 실행되게 만드는 값
 *
 * 닷넷의 WinForms/WPF는 "컨트롤을 만들어 두고 값을 바꾸면 컨트롤이 스스로 다시 그린다"는
 * 방식이었습니다. 리액트는 반대입니다. 상태가 바뀌면 그 컴포넌트 함수가 처음부터 다시
 * 실행되고, 새로 만들어진 JSX와 이전 결과를 비교해 바뀐 부분만 DOM에 반영합니다.
 * (이 비교 과정을 재조정, reconciliation 이라고 부릅니다.)
 */

/** '전체'까지 포함한 필터 값. C#이라면 enum CategoryFilter { All, Tech, Stock } 에 해당합니다. */
type CategoryFilter = TopicCategory | 'all'

const FILTERS: CategoryFilter[] = ['all', 'tech', 'stock']

/**
 * 순수 함수 하나를 컴포넌트 밖에 두었습니다.
 * 배열을 직접 고치지 않고 "새 배열"을 돌려주는 것이 리액트 상태 갱신의 기본 예절입니다.
 * C#의 List<T>.Remove/Add 는 원본을 바꾸지만, 아래는 원본을 그대로 두고 사본을 만듭니다.
 */
function toggleInList(list: string[], id: string): string[] {
  return list.includes(id) ? list.filter((item) => item !== id) : [...list, id]
}

export function Step1Basics() {
  // ── 개념 2: useState ─────────────────────────────────────────────────────
  //
  //   const [값, 값을_바꾸는_함수] = useState(초기값)
  //
  //   C#  : private string _category = "all";
  //   TS  : const [category, setCategory] = useState<CategoryFilter>('all')
  //
  // WPF의 INotifyPropertyChanged와 목적은 같습니다("값이 바뀌면 화면도 바뀌게").
  // 다만 방식이 정반대입니다.
  //   WPF  : 속성이 setter에서 PropertyChanged를 쏘고, 바인딩된 컨트롤 하나가 갱신된다.
  //   React: setState가 "이 컴포넌트를 다시 실행하라"는 신호가 되고, 함수 전체가 다시 돈다.
  //          값 자체는 컴포넌트 밖(리액트 내부 저장소)에 보관되므로 다시 실행돼도 남아 있다.
  //
  // 그래서 컴포넌트 안에서 `let count = 0` 처럼 만든 지역 변수는 다시 실행될 때마다 초기화되고,
  // useState로 만든 값만 렌더링 사이에 유지됩니다.

  /** 선택된 카테고리 — '전체' | '기술' | '증시' */
  const [category, setCategory] = useState<CategoryFilter>('all')

  /** 북마크한 항목만 보기 (체크박스 하나에 대응하는 boolean 상태) */
  const [onlyBookmarked, setOnlyBookmarked] = useState(false)

  /** 북마크한 글 id 목록 */
  const [bookmarks, setBookmarks] = useState<string[]>([])

  /** 내가 좋아요를 누른 글 id 목록 */
  const [likedIds, setLikedIds] = useState<string[]>([])

  /**
   * 글별 좋아요 수. C#의 Dictionary<string, int> 자리에 해당합니다.
   * 초기값을 함수로 넘기면 첫 렌더링 때 한 번만 실행됩니다(지연 초기화) —
   * C#에서 필드 초기화자를 한 번만 도는 것과 같은 이유로 씁니다.
   */
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(() =>
    Object.fromEntries(topics.map((topic) => [topic.id, topic.likes])),
  )

  const toggleBookmark = (id: string) => {
    // 이전 값을 인자로 받는 형태(prev => ...)는 연속 클릭에도 안전합니다.
    // C#의 lock 없이도 안전한 이유: 리액트가 갱신을 한 줄로 세워 처리하기 때문입니다.
    setBookmarks((prev) => toggleInList(prev, id))
  }

  const toggleLike = (id: string) => {
    const willLike = !likedIds.includes(id)
    setLikedIds((prev) => toggleInList(prev, id))
    // 객체를 직접 고치지 않고 스프레드로 새 객체를 만듭니다. (C#의 with 식과 비슷한 느낌)
    setLikeCounts((prev) => ({ ...prev, [id]: prev[id] + (willLike ? 1 : -1) }))
  }

  // ── 개념 3: .filter().map() ─────────────────────────────────────────────
  //
  //   C# LINQ : topics.Where(t => ...).Where(t => ...).Select(t => ...)
  //   JS      : topics.filter(t => ...).filter(t => ...).map(t => ...)
  //
  // 거의 1:1로 대응합니다. 다른 점은 평가 시점입니다.
  //   LINQ   : 지연 평가 — foreach로 실제 열거할 때 계산된다.
  //   JS 배열: 즉시 평가 — filter/map을 호출하는 순간 새 배열이 만들어진다.
  //
  // 아래 visibleTopics는 state가 아니라 "state로부터 계산해 낸 값"입니다.
  // 별도의 useState로 또 들고 있으면 두 값이 어긋날 수 있으므로, 매 렌더링마다 계산합니다.
  // (C#에서도 조회 결과를 필드에 캐싱하기보다 매번 LINQ로 뽑는 편이 안전한 것과 같습니다.)
  const visibleTopics = topics
    .filter((topic) => category === 'all' || topic.category === category)
    .filter((topic) => !onlyBookmarked || bookmarks.includes(topic.id))

  const bookmarkedCount = bookmarks.length

  return (
    <div className="s1-page">
      <header className="s1-hero">
        <p className="s1-eyebrow">Step 1 · React 기초</p>
        <h1 className="s1-title">
          컴포넌트, 상태, 그리고 <em>목록</em>
        </h1>
        <p className="s1-lead">
          C#/닷넷 개발자의 눈으로 리액트의 첫 세 가지를 익히는 화면입니다. 카테고리를 눌러
          걸러 보고, 별표와 하트를 눌러 상태가 어떻게 화면을 다시 그리는지 확인해 보세요.
          모든 데이터는 학습용 샘플입니다.
        </p>
      </header>

      <section className="s1-concepts" aria-label="이번 단계에서 배우는 세 가지">
        <article className="s1-concept">
          <span className="s1-concept__no">01</span>
          <h2>컴포넌트 + Props</h2>
          <p>
            <code>&lt;TopicCard topic=&#123;t&#125; /&gt;</code> 는 함수 호출입니다. props는 그
            함수의 인자이고, 모양은 <code>interface</code>로 먼저 정합니다.
          </p>
          <p className="s1-concept__cs">
            C# ↔ Blazor의 <code>[Parameter]</code>, 그리고 <code>record</code> 매개변수
          </p>
        </article>

        <article className="s1-concept">
          <span className="s1-concept__no">02</span>
          <h2>useState</h2>
          <p>
            <code>const [v, setV] = useState(초기값)</code>. 값이 바뀌면 컴포넌트 함수가 처음부터
            다시 실행되고, 값은 그 사이에도 남아 있습니다.
          </p>
          <p className="s1-concept__cs">
            C# ↔ <code>INotifyPropertyChanged</code>와 목적은 같고 방향은 반대
          </p>
        </article>

        <article className="s1-concept">
          <span className="s1-concept__no">03</span>
          <h2>.filter().map()</h2>
          <p>
            걸러서(<code>filter</code>) 다른 모양으로 바꾸고(<code>map</code>) 화면에 늘어놓습니다.
            각 항목에는 <code>key</code>가 필요합니다.
          </p>
          <p className="s1-concept__cs">
            C# ↔ LINQ의 <code>Where()</code> / <code>Select()</code>
          </p>
        </article>
      </section>

      <section className="s1-board" aria-label="글 목록">
        <div className="s1-controls">
          <div className="s1-chips" role="group" aria-label="카테고리 필터">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                className="s1-chip"
                aria-pressed={category === filter}
                onClick={() => setCategory(filter)}
              >
                {CATEGORY_LABEL[filter]}
              </button>
            ))}
          </div>

          <label className="s1-switch">
            <input
              type="checkbox"
              checked={onlyBookmarked}
              onChange={(event) => setOnlyBookmarked(event.target.checked)}
            />
            <span>북마크만 보기</span>
            <b className="s1-switch__count">{bookmarkedCount}</b>
          </label>
        </div>

        <p className="s1-count" aria-live="polite">
          전체 {topics.length}건 중 <b>{visibleTopics.length}건</b> 표시
          {category !== 'all' && ` · ${CATEGORY_LABEL[category]}`}
          {onlyBookmarked && ' · 북마크'}
        </p>

        {visibleTopics.length > 0 ? (
          <div className="s1-grid">
            {visibleTopics.map((topic) => (
              // key: 목록에서 항목을 알아보는 식별자입니다. React는 이 값으로
              // "이전 렌더링의 카드와 지금 카드가 같은 것인지" 판단해 DOM을 재사용합니다.
              // key는 TopicCard 안의 props로 전달되지 않습니다(props와 별개의 예약 prop).
              <TopicCard
                key={topic.id}
                topic={topic}
                liked={likedIds.includes(topic.id)}
                likeCount={likeCounts[topic.id]}
                bookmarked={bookmarks.includes(topic.id)}
                onToggleLike={toggleLike}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        ) : (
          <div className="s1-empty">
            <p>조건에 맞는 글이 없습니다.</p>
            <button
              type="button"
              className="s1-reset"
              onClick={() => {
                setCategory('all')
                setOnlyBookmarked(false)
              }}
            >
              필터 초기화
            </button>
          </div>
        )}
      </section>

      <section className="s1-inspector" aria-label="현재 상태 값">
        <div className="s1-inspector__head">
          <h2>지금 이 순간의 state</h2>
          <p>
            버튼을 누를 때마다 아래 값이 바뀌고, 그때마다 이 컴포넌트 함수가 통째로 다시
            실행됩니다. C#에서 디버거로 필드를 들여다보는 자리라고 생각하면 됩니다.
          </p>
        </div>
        <pre className="s1-code">
          {JSON.stringify(
            {
              category,
              onlyBookmarked,
              bookmarks,
              likedIds,
              likeCount: { 'semiconductor-earnings': likeCounts['semiconductor-earnings'] },
            },
            null,
            2,
          )}
        </pre>
      </section>

      <section className="s1-notes" aria-label="코드로 다시 보기">
        <h2>코드로 다시 보기</h2>

        <details open>
          <summary>① 컴포넌트와 Props — 함수와 인자</summary>
          <pre className="s1-code">{`// 자식: 받은 props로 JSX를 만들어 돌려준다 (읽기 전용)
export function TopicCard({ topic, liked, onToggleLike }: TopicCardProps) {
  return <article>{topic.title}</article>
}

// 부모: props를 넘겨 호출한다
<TopicCard topic={topic} liked={likedIds.includes(topic.id)} onToggleLike={toggleLike} />`}</pre>
          <p className="s1-note">
            C# 비교 — Blazor 컴포넌트의 <code>[Parameter]</code> 프로퍼티에 값을 넣어 호출하는
            것과 같습니다. 차이는 props를 자식이 바꿀 수 없다는 점이고, 그래서 바꿀 일은
            콜백(<code>onToggleLike</code>)으로 부모에게 부탁합니다. C#의{' '}
            <code>Action&lt;string&gt;</code> 대리자를 넘기는 모양입니다.
          </p>
        </details>

        <details>
          <summary>② useState — 다시 실행돼도 남는 값</summary>
          <pre className="s1-code">{`const [category, setCategory] = useState<CategoryFilter>('all')

// 값을 바꾸는 두 가지 예절
setCategory('tech')                       // 새 값으로 교체
setBookmarks((prev) => toggleInList(prev, id))   // 이전 값 기반 갱신

// 배열/객체는 직접 고치지 않고 사본을 만든다
setLikeCounts((prev) => ({ ...prev, [id]: prev[id] + 1 }))`}</pre>
          <p className="s1-note">
            C# 비교 — WPF의 <code>INotifyPropertyChanged</code>는 속성이 스스로 변경을 알립니다.
            리액트에서는 <code>setState</code>가 "이 함수를 다시 실행하라"는 신호이고, 값은
            리액트 내부 저장소에 남아 있습니다. 그래서 <code>setBookmarks(prev =&gt; ...)</code>{' '}
            처럼 이전 값을 받아 계산하는 형태가 안전합니다.
          </p>
        </details>

        <details>
          <summary>③ filter / map / key — LINQ와 거의 같다</summary>
          <pre className="s1-code">{`const visibleTopics = topics
  .filter((topic) => category === 'all' || topic.category === category)
  .filter((topic) => !onlyBookmarked || bookmarks.includes(topic.id))

{visibleTopics.map((topic) => (
  <TopicCard key={topic.id} topic={topic} /* ... */ />
))}`}</pre>
          <p className="s1-note">
            C# 비교 — <code>topics.Where(...).Select(...)</code> 와 사실상 같습니다. JS는 호출
            즉시 새 배열을 만들고(즉시 평가), LINQ는 열거할 때 계산합니다(지연 평가).{' '}
            <code>key</code>는 리액트가 항목을 알아보는 식별자로, C#의{' '}
            <code>Dictionary</code> 키처럼 DOM을 재사용할 기준이 됩니다. <code>key</code> 값은
            자식 컴포넌트의 props로 넘어가지 않습니다.
          </p>
        </details>
      </section>
    </div>
  )
}
