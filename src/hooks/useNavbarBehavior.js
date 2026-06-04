import { useState, useEffect, useCallback, useRef } from 'react'

export function useNavbarBehavior() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [activeSection, setActiveSection] = useState('')
  const lastScrollY = useRef(0)

  const handleScroll = useCallback(() => {
    const y = window.scrollY
    setIsScrolled(y > 60)
    setIsVisible(y < lastScrollY.current || y < 100)
    lastScrollY.current = y
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  return { isScrolled, isVisible, activeSection }
}
