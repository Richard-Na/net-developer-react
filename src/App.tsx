import { useState } from 'react'
import './App.css'

const projects = [
  { name: 'HOMEROOM', type: 'Brand system', color: 'coral', mark: 'H' },
  { name: 'MORNING NOTE', type: 'Editorial design', color: 'blue', mark: 'M' },
  { name: 'LAYERED', type: 'Digital experience', color: 'lime', mark: 'L' },
]

function App() {
  const [notice, setNotice] = useState('새로운 프로젝트를 함께 시작해 볼까요?')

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

export default App
