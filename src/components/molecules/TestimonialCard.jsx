import { motion } from 'framer-motion'

export function TestimonialCard({ quote, author, age, zone, rating = 5 }) {
  return (
    <div style={{
      background: 'rgba(10,22,40,0.8)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(56,189,248,0.15)',
      borderRadius: '20px',
      padding: '2rem',
      minWidth: 300,
      maxWidth: 380,
      flexShrink: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '1.25rem',
    }}>
      <div style={{ display: 'flex', gap: '4px' }} aria-label={`${rating} de 5 estrellas`}>
        {Array.from({ length: rating }).map((_, i) => (
          <span key={i} style={{ color: '#F59E0B', fontSize: '1rem' }} aria-hidden="true">★</span>
        ))}
      </div>
      <p style={{
        color: '#F0F6FF',
        fontSize: '0.975rem',
        lineHeight: 1.7,
        fontStyle: 'italic',
      }}>
        "{quote}"
      </p>
      <div>
        <p style={{ fontWeight: 700, color: '#38BDF8', fontSize: '0.9rem', fontFamily: 'var(--font-display)' }}>
          {author}, {age} años
        </p>
        <p style={{ color: '#475569', fontSize: '0.8rem' }}>{zone}</p>
      </div>
    </div>
  )
}
