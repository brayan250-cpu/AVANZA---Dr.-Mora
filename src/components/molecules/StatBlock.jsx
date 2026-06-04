import { motion } from 'framer-motion'
import { AnimatedCounter } from '@/components/atoms/AnimatedCounter'

export function StatBlock({ value, suffix, label, icon, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      style={{
        textAlign: 'center',
        padding: '2rem 1.5rem',
        position: 'relative',
      }}
    >
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 80% at 50% 50%, rgba(56,189,248,0.07) 0%, transparent 70%)',
        borderRadius: '16px',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }} aria-hidden="true">{icon}</div>

      <div style={{
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
        fontWeight: 800,
        lineHeight: 1,
        marginBottom: '0.75rem',
        background: 'linear-gradient(135deg, #F0F6FF 0%, #38BDF8 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>
        <AnimatedCounter value={value} suffix={suffix} duration={1400} />
      </div>

      <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.5, maxWidth: '160px', margin: '0 auto' }}>
        {label}
      </p>
    </motion.div>
  )
}
