import { useState, useEffect, useCallback } from 'react'

export const useAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(true)
  const [speed, setSpeed] = useState('normal')
  const [danceStyle, setDanceStyle] = useState('bounce')

  const danceStyles = ['bounce', 'spin', 'wiggle', 'wave', 'zoom']

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev)
  }, [])

  const changeSpeed = useCallback((newSpeed) => {
    setSpeed(newSpeed)
    const speedValue = newSpeed === 'slow' ? '3s' : newSpeed === 'fast' ? '0.5s' : '1s'
    document.documentElement.style.setProperty('--animation-speed', speedValue)
  }, [])

  const changeDanceStyle = useCallback(() => {
    setDanceStyle(prev => {
      const currentIndex = danceStyles.indexOf(prev)
      const nextIndex = (currentIndex + 1) % danceStyles.length
      return danceStyles[nextIndex]
    })
  }, [danceStyles])

  const randomDanceStyle = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * danceStyles.length)
    setDanceStyle(danceStyles[randomIndex])
  }, [danceStyles])

  // 키보드 이벤트 핸들러
  useEffect(() => {
    const handleKeyPress = (event) => {
      switch (event.key.toLowerCase()) {
        case ' ':
        case 'spacebar':
          event.preventDefault()
          toggleAnimation()
          break
        case 'c':
          changeDanceStyle()
          break
        case 'r':
          randomDanceStyle()
          break
        case '1':
          changeSpeed('slow')
          break
        case '2':
          changeSpeed('normal')
          break
        case '3':
          changeSpeed('fast')
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [toggleAnimation, changeDanceStyle, randomDanceStyle, changeSpeed])

  // 자동 춤 스타일 변경 (옵션)
  const [autoChange, setAutoChange] = useState(false)

  useEffect(() => {
    if (!autoChange || !isAnimating) return

    const interval = setInterval(() => {
      changeDanceStyle()
    }, 5000) // 5초마다 춤 스타일 변경

    return () => clearInterval(interval)
  }, [autoChange, isAnimating, changeDanceStyle])

  const toggleAutoChange = useCallback(() => {
    setAutoChange(prev => !prev)
  }, [])

  return {
    isAnimating,
    speed,
    danceStyle,
    danceStyles,
    autoChange,
    toggleAnimation,
    changeSpeed,
    changeDanceStyle,
    randomDanceStyle,
    toggleAutoChange
  }
}