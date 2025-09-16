import '../styles/controls.css'

const AnimationControls = ({
  isAnimating,
  speed,
  autoChange,
  onToggle,
  onSpeedChange,
  onRandomDance,
  onAutoChangeToggle
}) => {
  return (
    <div className="animation-controls">
      <div className="control-group">
        <button
          className={`control-button ${isAnimating ? 'stop' : 'play'}`}
          onClick={onToggle}
          aria-label={isAnimating ? '애니메이션 멈추기' : '애니메이션 시작하기'}
        >
          {isAnimating ? '⏸️ 멈추기' : '▶️ 춤추기'}
        </button>
      </div>

      <div className="control-group">
        <h3>속도 조절</h3>
        <div className="speed-buttons">
          <button
            className={`speed-button ${speed === 'slow' ? 'active' : ''}`}
            onClick={() => onSpeedChange('slow')}
            aria-label="느린 속도로 설정"
          >
            🐌 느리게
          </button>
          <button
            className={`speed-button ${speed === 'normal' ? 'active' : ''}`}
            onClick={() => onSpeedChange('normal')}
            aria-label="보통 속도로 설정"
          >
            🚶 보통
          </button>
          <button
            className={`speed-button ${speed === 'fast' ? 'active' : ''}`}
            onClick={() => onSpeedChange('fast')}
            aria-label="빠른 속도로 설정"
          >
            🏃 빠르게
          </button>
        </div>
      </div>

      <div className="control-group">
        <h3>고급 기능</h3>
        <div className="advanced-controls">
          <button
            className="control-button random"
            onClick={onRandomDance}
            aria-label="랜덤 춤 스타일로 변경"
          >
            🎲 랜덤 춤
          </button>
          <button
            className={`control-button auto ${autoChange ? 'active' : ''}`}
            onClick={onAutoChangeToggle}
            aria-label={autoChange ? '자동 변경 끄기' : '자동 변경 켜기'}
          >
            {autoChange ? '🔄 자동 변경 ON' : '⏹️ 자동 변경 OFF'}
          </button>
        </div>
      </div>

      <div className="control-group">
        <p className="instructions">
          💡 팁: 고양이를 클릭하거나 키보드 단축키를 사용해보세요!
        </p>
      </div>
    </div>
  )
}

export default AnimationControls