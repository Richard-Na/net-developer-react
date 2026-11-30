/**
 * 학습용 샘플 데이터입니다. (실제 뉴스·시세가 아니라 화면과 타입을 익히기 위한 예시입니다.)
 *
 * ── .NET/C# 개발자를 위한 안내 ─────────────────────────────────────────────
 * 아래 `export type Topic = { ... }` 은 C#의 record / class 정의와 같은 역할입니다.
 *   C#  : public record Topic(string Id, string Title, ... );
 *   TS  : export type Topic = { id: string; title: string; ... }
 *
 * 다른 점 하나: C#은 런타임에도 타입 정보가 남지만, TypeScript의 타입은 컴파일할 때만
 * 검사하고 실제 JS 파일에서는 지워집니다. 그래서 타입은 '약속'이고, 데이터는 그냥 객체입니다.
 */

/** 카테고리는 두 가지뿐이라 문자열 유니언으로 좁혔습니다. C#의 enum과 비슷한 쓰임새입니다. */
export type TopicCategory = 'tech' | 'stock'

export type Topic = {
  /** 목록에서 항목을 구분하는 고유값. 나중에 React의 key로 씁니다. */
  id: string
  title: string
  summary: string
  category: TopicCategory
  tags: string[]
  /** ISO 형식 문자열(YYYY-MM-DD). C#은 DateTime을 쓰지만, JSON으로 주고받을 땐 문자열이 흔합니다. */
  date: string
  readMinutes: number
  likes: number
}

/**
 * 라벨 조회용 표입니다.
 * `Record<키, 값>` 은 C#의 `Dictionary<키, 값>` 과 같은 의미의 타입입니다.
 *   C#  : Dictionary<string, string> CategoryLabel
 *   TS  : Record<'all' | TopicCategory, string>
 */
export const CATEGORY_LABEL: Record<TopicCategory | 'all', string> = {
  all: '전체',
  tech: '기술',
  stock: '증시',
}

/**
 * 목록 데이터입니다. C#이라면 `static readonly List<Topic>` 나 DB에서 읽어 온 컬렉션에 해당합니다.
 * 여기서는 서버 없이 화면을 익히는 단계라 파일 안에 상수로 두었습니다.
 */
export const topics: Topic[] = [
  {
    id: 'react-form-actions',
    title: 'React 19 이후 달라진 폼 처리 방식',
    summary:
      'useActionState와 서버 액션을 폼 제출에 붙이는 기본 패턴을 정리했습니다. 이벤트 핸들러로 직접 상태를 관리하던 방식과 비교합니다.',
    category: 'tech',
    tags: ['React', '폼', '상태'],
    date: '2026-11-28',
    readMinutes: 6,
    likes: 24,
  },
  {
    id: 'semiconductor-earnings',
    title: '반도체 3사 실적 시즌, 무엇을 먼저 볼까',
    summary:
      '실적 발표에서 매출 숫자보다 먼저 확인할 항목과 컨센서스 비교 순서를 정리했습니다. 재고와 가이던스의 의미도 함께 봅니다.',
    category: 'stock',
    tags: ['반도체', '실적', '미국증시'],
    date: '2026-11-26',
    readMinutes: 8,
    likes: 41,
  },
  {
    id: 'vite-why-fast',
    title: 'Vite 개발 서버가 빠른 이유',
    summary:
      '사전 번들링과 네이티브 ESM 로딩이 만드는 차이를 설명합니다. 기존 번들러가 개발 중에 하던 일을 어디로 미뤘는지가 핵심입니다.',
    category: 'tech',
    tags: ['Vite', '번들러'],
    date: '2026-11-22',
    readMinutes: 5,
    likes: 17,
  },
  {
    id: 'rate-day-order',
    title: '금리 발표일, 자금이 움직이는 순서',
    summary:
      '기준금리 결정 이후 채권과 주식이 반응하는 시간대를 순서대로 정리했습니다. 발표 직후와 다음 날의 성격 차이도 다룹니다.',
    category: 'stock',
    tags: ['금리', '매크로'],
    date: '2026-11-19',
    readMinutes: 7,
    likes: 12,
  },
  {
    id: 'ts-narrowing',
    title: 'TypeScript 타입 좁히기 한 장 정리',
    summary:
      'typeof, in, 사용자 정의 타입 가드로 유니언 타입을 좁히는 방법을 예제와 함께 정리했습니다. C#의 is 패턴 매칭과 비교해 봅니다.',
    category: 'tech',
    tags: ['TypeScript', '타입'],
    date: '2026-11-14',
    readMinutes: 6,
    likes: 29,
  },
  {
    id: 'dividend-calendar',
    title: '분기 배당 일정과 배당락일 계산',
    summary:
      '배당락일과 지급일 사이에 가격이 어떻게 달라지는지, 내 배당 캘린더에 어떤 날짜를 적어야 하는지 정리했습니다.',
    category: 'stock',
    tags: ['배당', '포트폴리오'],
    date: '2026-11-10',
    readMinutes: 4,
    likes: 9,
  },
]
