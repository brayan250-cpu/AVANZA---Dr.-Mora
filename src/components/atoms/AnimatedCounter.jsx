import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter'

export function AnimatedCounter({ value, suffix = '', prefix = '', duration = 1400 }) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.5 })
  const count = useAnimatedCounter(value, duration, isVisible)

  return (
    <span ref={ref} style={{ fontFamily: 'var(--font-display)', fontWeight: 800 }}>
      {prefix}{count}{suffix}
    </span>
  )
}
