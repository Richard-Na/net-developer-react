import { useEffect, useState } from 'react'
import './PortfolioSite.css'
import './Monitor.css'

const projects = [
  { name: 'HOMEROOM', type: 'Brand system', color: 'coral', mark: 'H' },
  { name: 'MORNING NOTE', type: 'Editorial design', color: 'blue', mark: 'M' },
  { name: 'LAYERED', type: 'Digital experience', color: 'lime', mark: 'L' },
]

type SystemStats = { cpu: number; memory: number; memoryUsed: number; memoryTotal: number }

const formatGb = (bytes: number) => `${(bytes / 1024 ** 3).toFixed(1)} GB`

function UsageChart({ values, color }: { values: number[]; color: string }) {
  const points = values.map((value, index) => `${(index / 29) * 100},${100 - value}`).join(' ')
  return <svg className="usage-chart" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <polyline points={`0,100 ${points} 100,100`} fill={color} opacity=".15" />
    <polyline points={points} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
  </svg>
}

/**
 * 기존에 직접 만들어 둔 Serein 스튜디오 소개 페이지입니다.
 * 1단계 학습 화면과 섞이지 않도록 App.tsx에서 분리해 옮겼고, 내용은 그대로 두었습니다.
 */
export function PortfolioSite() {
  const [notice, setNotice] = useState('새로운 프로젝트를 함께 시작해 볼까요?')
  const [stats, setStats] = useState<SystemStats | null>(null)
  const [cpuHistory, setCpuHistory] = useState<number[]>([])
  const [memoryHistory, setMemoryHistory] = useState<number[]>([])

  useEffect(() => {
    let active = true
    const pollStats = async () => {
      try {
        const response = await fetch('/api/system-stats')
        if (!response.ok) throw new Error('System stats are unavailable')
        const nextStats: SystemStats = await response.json()
        if (!active) return
        setStats(nextStats)
        setCpuHistory((history) => [...history, nextStats.cpu].slice(-30))
        setMemoryHistory((history) => [...history, nextStats.memory].slice(-30))
      } catch {
        // The feature is available only while the local Vite server is running.
      }
    }
    void pollStats()
    const timer = window.setInterval(() => void pollStats(), 1000)
    return () => { active = false; window.clearInterval(timer) }
  }, [])

  const scrollToWork = () => {
    document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })
    setNotice('작업물을 둘러보고 마음에 드는 방향을 찾아보세요.')
  }

  return (
    <main>
      <nav className="nav" aria-label="주요 메뉴">
        <a className="brand" href="#top" aria-label="Serein home">SEREIN<span>®</span></a>
        <div className="nav-links">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <button className="menu-button" onClick={scrollToWork}>Explore <span>↘</span></button>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Independent creative studio · Seoul</p>
          <h1>좋은 생각이<br /><em>오래 머무는</em><br />장면을 만듭니다.</h1>
          <p className="intro">Serein은 브랜드의 본질을 발견하고, 사람들의 일상 속에서 자연스럽게 기억되는 경험을 디자인합니다.</p>
          <button className="round-link" onClick={scrollToWork}>최근 작업 보기 <span>↓</span></button>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="sun" />
          <div className="arch arch-one" />
          <div className="arch arch-two" />
          <p>EVERYDAY<br />WONDER</p>
          <div className="orb" />
          <span className="art-caption">01 — EST. 2024</span>
        </div>
      </section>

      <section className="statement" id="about">
        <p className="section-label">Our point of view</p>
        <div>
          <h2>낯선 것보다,<br />새롭게 <i>발견되는</i> 것을<br />좋아합니다.</h2>
          <p>복잡한 이야기를 선명하게 다듬고, 작은 디테일에 온기를 더합니다. 전략부터 아이덴티티, 디지털 경험까지 브랜드가 자신다운 목소리를 갖도록 돕습니다.</p>
        </div>
      </section>

      <section className="work-section" id="work">
        <div className="section-head">
          <p className="section-label">Selected work</p>
          <span>(2023—2025)</span>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card ${project.color}`} key={project.name}>
              <div className="project-number">0{index + 1}</div>
              <div className="project-mark">{project.mark}</div>
              <div className="project-info"><h3>{project.name}</h3><p>{project.type}</p></div>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="system-monitor" aria-labelledby="monitor-title">
        <div className="monitor-heading">
          <p className="section-label">Local system monitor</p>
          <h2 id="monitor-title">내 PC의 현재<br /><i>리듬을 읽는 중</i></h2>
          <p>이 컴퓨터에서 실행 중인 로컬 서버의 CPU와 메모리 사용량을 1초마다 갱신합니다.</p>
        </div>
        <div className="monitor-cards">
          <article className="metric-card cpu-metric">
            <div><span>CPU usage</span><b>{stats ? `${stats.cpu}%` : '—'}</b></div>
            <UsageChart values={cpuHistory} color="#ff714f" />
            <small>지난 30초 · 전체 프로세서</small>
          </article>
          <article className="metric-card memory-metric">
            <div><span>Memory usage</span><b>{stats ? `${stats.memory}%` : '—'}</b></div>
            <UsageChart values={memoryHistory} color="#7099b8" />
            <small>{stats ? `${formatGb(stats.memoryUsed)} / ${formatGb(stats.memoryTotal)}` : '측정 준비 중'}</small>
          </article>
        </div>
      </section>

      <section className="contact" id="contact">
        <p className="section-label">A new beginning</p>
        <h2>다음 장면을<br />함께 만들까요?</h2>
        <p className="notice" aria-live="polite">{notice}</p>
        <a className="email" href="mailto:hello@serein.studio">hello@serein.studio <span>↗</span></a>
      </section>

      <footer><span>© 2025 Serein Studio</span><span>Built with care in Seoul</span><a href="#top">Back to top ↑</a></footer>
    </main>
  )
}
