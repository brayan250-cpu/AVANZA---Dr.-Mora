import { useState, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/molecules/SectionHeader'
import { TestimonialCard } from '@/components/molecules/TestimonialCard'
import { TESTIMONIALS } from '@/data/content'

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const scrollRef = useRef(null)
  const total = TESTIMONIALS.length

  const scrollTo = useCallback((index) => {
    setCurrent(index)
    if (!scrollRef.current) return
    const container = scrollRef.current
    const child = container.children[index]
    if (child) {
      container.scrollTo({ left: child.offsetLeft, behavior: 'smooth' })
    }
  }, [])

  // Update current dot when user manually scrolls
  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const scrollLeft = container.scrollLeft
    const childWidth = container.children[0]?.offsetWidth + 24 || 1 // 24 = gap
    const index = Math.round(scrollLeft / childWidth)
    setCurrent(Math.min(Math.max(index, 0), total - 1))
  }, [total])

  return (
    <section id="testimonios" style={{ padding: '6rem 0', background: '#0A1628', overflow: 'hidden' }}>
      <div className="container">
        <SectionHeader
          badge="Experiencias reales"
          headline="Pacientes que volvieron a moverse."
          subheadline="Sus palabras son nuestra mayor credencial."
        />

        {/* Carousel */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          style={{
            display: 'flex',
            gap: '1.5rem',
            overflowX: 'auto',
            paddingBottom: '1rem',
            scrollSnapType: 'x mandatory',
            WebkitOverflowScrolling: 'touch',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ scrollSnapAlign: 'start', flexShrink: 0 }}>
              <TestimonialCard {...t} />
            </div>
          ))}
        </div>

        {/* Navigation dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem' }}>
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollTo(i)}
              aria-label={`Ir al testimonio ${i + 1}`}
              style={{
                width: current === i ? 24 : 8,
                height: 8,
                borderRadius: '9999px',
                background: current === i ? '#0057FF' : 'rgba(56,189,248,0.3)',
                border: 'none', cursor: 'pointer',
                transition: 'width 0.3s ease, background 0.3s ease',
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
