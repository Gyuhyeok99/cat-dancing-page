import DancingCat from './components/DancingCat'
import AnimationControls from './components/AnimationControls'
import { useAnimation } from './hooks/useAnimation'
import './styles/global.css'

function App() {
  const {
    isAnimating,
    speed,
    danceStyle,
    autoChange,
    toggleAnimation,
    changeSpeed,
    changeDanceStyle,
    randomDanceStyle,
    toggleAutoChange
  } = useAnimation()

  return (
    <div className="app">
      <h1 style={{ color: 'white', marginBottom: '2rem', fontSize: '3rem' }}>
        🐱 고양이 댄싱 파티 🐱
      </h1>
      <div className="keyboard-shortcuts" style={{
        color: 'white',
        fontSize: '0.9rem',
        marginBottom: '1rem',
        background: 'rgba(255, 255, 255, 0.1)',
        padding: '0.8rem',
        borderRadius: '10px',
        textAlign: 'center'
      }}>
        🎹 키보드 단축키: 스페이스바(재생/정지) | C(춤 변경) | R(랜덤 춤) | 1,2,3(속도)
      </div>
      <DancingCat
        isAnimating={isAnimating}
        danceStyle={danceStyle}
        onDanceChange={changeDanceStyle}
      />
      <AnimationControls
        isAnimating={isAnimating}
        speed={speed}
        autoChange={autoChange}
        onToggle={toggleAnimation}
        onSpeedChange={changeSpeed}
        onRandomDance={randomDanceStyle}
        onAutoChangeToggle={toggleAutoChange}
      />
    </div>
  )
}

export default App
