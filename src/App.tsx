import { useState } from 'react'
import { PortfolioSite } from './portfolio/PortfolioSite'
import { Step1Basics } from './steps/Step1Basics'
import './AppShell.css'

/**
 * App 은 "화면을 고르는 껍데기"입니다.
 *
 * 여기서도 1단계에서 배운 useState를 그대로 씁니다.
 *   const [screen, setScreen] = useState<Screen>('step1')
 * 버튼을 누르면 setScreen이 호출되고, 이 컴포넌트가 다시 실행되면서
 * 아래 조건식이 다른 컴포넌트를 골라 그립니다.
 *
 * 이렇게 조건에 따라 컴포넌트를 바꿔 끼우는 것을 조건부 렌더링이라고 합니다.
 * C#에서 화면(UserControl)을 패널에 갈아 끼우는 것과 결과는 같습니다.
 */
type Screen = 'step1' | 'portfolio'

const TABS: { id: Screen; label: string }[] = [
  { id: 'step1', label: '1단계 학습' },
  { id: 'portfolio', label: '기존 작업물 · Serein' },
]

function App() {
  const [screen, setScreen] = useState<Screen>('step1')

  return (
    <div className="app-shell">
      <nav className="app-tabs" aria-label="화면 선택">
        <span className="app-tabs__label">net-developer-react</span>
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={`app-tab${screen === tab.id ? ' is-active' : ''}`}
            aria-pressed={screen === tab.id}
            onClick={() => setScreen(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {screen === 'step1' ? <Step1Basics /> : <PortfolioSite />}
    </div>
  )
}

export default App
