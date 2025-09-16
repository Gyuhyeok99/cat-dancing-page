import catImage from '../assets/images/cat.svg'
import '../styles/animations.css'

const DancingCat = ({ isAnimating, danceStyle, onDanceChange }) => {
  const getDanceEmoji = (style) => {
    switch (style) {
      case 'bounce': return '🦘 바운스'
      case 'spin': return '🌪️ 스핀'
      case 'wiggle': return '🐍 흔들흔들'
      case 'wave': return '🌊 웨이브'
      case 'zoom': return '🔍 줌인아웃'
      default: return '🦘 바운스'
    }
  }

  return (
    <div className="dancing-cat-container">
      <div
        className={`dancing-cat ${isAnimating ? danceStyle : ''}`}
        onClick={onDanceChange}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onDanceChange()
          }
        }}
        tabIndex={0}
        role="button"
        aria-label={`고양이 댄싱 애니메이션 - 현재 ${getDanceEmoji(danceStyle)} 스타일. 클릭하여 변경`}
      >
        <img
          src={catImage}
          alt="Dancing Cat"
          className="cat-image"
        />
      </div>
      <p className="dance-instruction">
        🎵 고양이를 클릭해서 춤 스타일을 바꿔보세요! 🎵
      </p>
      <p className="current-dance">
        현재 춤: {getDanceEmoji(danceStyle)}
      </p>
    </div>
  )
}

export default DancingCat