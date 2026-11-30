import type { Topic } from '../data/topics'
import { CATEGORY_LABEL } from '../data/topics'

/**
 * ── 개념 1: 컴포넌트 + Props ───────────────────────────────────────────────
 *
 * 리액트 컴포넌트는 "props를 받아서 JSX(화면 구조)를 돌려주는 함수"입니다.
 * C#에서 견줄 만한 것:
 *   - Blazor: [Parameter] public Topic Topic { get; set; } 를 가진 .razor 컴포넌트
 *   - ASP.NET Core: 모델을 받아 View를 반환하는 액션 메서드
 *
 * 그래서 props의 모양을 먼저 interface로 선언합니다.
 * C#이라면 record TopicCardProps(...) 를 선언해 두는 것과 같습니다.
 *
 *   C#  : public record TopicCardProps(Topic Topic, bool Liked, int LikeCount, ...);
 *   TS  : export interface TopicCardProps { topic: Topic; liked: boolean; ... }
 *
 * 중요한 규칙 두 가지:
 *   1. props는 읽기 전용입니다. 자식은 부모가 준 값을 고쳐 쓸 수 없습니다.
 *      C#에서 record를 복사해 넘기고, 바꿀 일이 있으면 새 값을 만들어 돌려주는 방식과 비슷합니다.
 *   2. 그래서 값을 바꿔야 할 때는 함수(onToggleLike)를 props로 받아 부모에게 부탁합니다.
 *      (이벤트 핸들러 / Action 대리자를 넘기는 것과 같습니다)
 */
export interface TopicCardProps {
  /** 화면에 그릴 데이터 한 건 (부모 → 자식, 단방향) */
  topic: Topic
  /** 내가 좋아요를 눌렀는지 */
  liked: boolean
  /** 화면에 보여 줄 좋아요 수 */
  likeCount: number
  /** 내가 북마크했는지 */
  bookmarked: boolean
  /** 자식의 클릭을 부모에게 알리는 콜백 — C#의 Action<string> 과 같은 모양 */
  onToggleLike: (id: string) => void
  onToggleBookmark: (id: string) => void
}

/**
 * props를 구조 분해(destructuring)해서 받습니다.
 * C#처럼 `props.Topic` 이라고 계속 쓰지 않고, 필요한 이름만 꺼내 쓰는 문법입니다.
 */
export function TopicCard({
  topic,
  liked,
  likeCount,
  bookmarked,
  onToggleLike,
  onToggleBookmark,
}: TopicCardProps) {
  return (
    <article
      className={`s1-card s1-card--${topic.category}${bookmarked ? ' is-bookmarked' : ''}`}
    >
      <div className="s1-card__top">
        <span className={`s1-badge s1-badge--${topic.category}`}>
          {CATEGORY_LABEL[topic.category]}
        </span>

        {/* aria-pressed 는 "이 버튼이 켜진 상태인가"를 화면 낭독기에 알려 줍니다. */}
        <button
          type="button"
          className={`s1-star${bookmarked ? ' is-on' : ''}`}
          aria-pressed={bookmarked}
          aria-label={bookmarked ? '북마크 해제' : '북마크'}
          onClick={() => onToggleBookmark(topic.id)}
        >
          {bookmarked ? '★' : '☆'}
        </button>
      </div>

      <h3 className="s1-card__title">{topic.title}</h3>
      <p className="s1-card__summary">{topic.summary}</p>

      <ul className="s1-tags">
        {/* .map()으로 배열 → JSX 배열 변환 (아래 3번 개념과 같은 원리) */}
        {topic.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>

      <div className="s1-card__foot">
        <span className="s1-meta">
          {topic.date} · {topic.readMinutes}분
        </span>
        <button
          type="button"
          className={`s1-like${liked ? ' is-on' : ''}`}
          aria-pressed={liked}
          onClick={() => onToggleLike(topic.id)}
        >
          <span aria-hidden="true">{liked ? '♥' : '♡'}</span>
          <span>{likeCount}</span>
          <span className="s1-sr">{liked ? '좋아요 취소' : '좋아요'}</span>
        </button>
      </div>
    </article>
  )
}
