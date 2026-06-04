import { motion } from 'framer-motion'
import { GlowButton } from '@/components/atoms/GlowButton'
import { SERVICE_TYPE_LABELS, BRAND } from '@/data/content'

export function ServiceCard({ title, headline, description, type, icon, cta, index = 0 }) {
  const typeInfo = SERVICE_TYPE_LABELS[type] || { label: type, color: '#38BDF8' }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      style={{
        background: '#0A1628',
        border: '1px solid rgba(56,189,248,0.15)',
        borderRadius: '20px',
        padding: '1.75rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
        cursor: 'default',
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = 'rgba(56,189,248,0.4)'
        e.currentTarget.style.boxShadow = '0 8px 40px rgba(0,87,255,0.2)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(56,189,248,0.15)'
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontSize: '2rem' }} aria-hidden="true">{icon}</span>
        <span style={{
          fontSize: '0.7rem',
          fontWeight: 600,
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: typeInfo.color,
          background: `${typeInfo.color}20`,
          padding: '3px 10px',
          borderRadius: '9999px',
          border: `1px solid ${typeInfo.color}40`,
        }}>
          {typeInfo.label}
        </span>
      </div>

      <div>
        <h3 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '1.1rem',
          color: '#F0F6FF',
          marginBottom: '0.35rem',
          lineHeight: 1.3,
        }}>
          {headline}
        </h3>
        <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.6 }}>{description}</p>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <a
          href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(`Hola, quisiera agendar: ${title}`)}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.375rem',
            color: '#38BDF8',
            fontSize: '0.875rem',
            fontWeight: 600,
            textDecoration: 'none',
            transition: 'gap 0.2s ease',
          }}
          aria-label={`${cta} — ${title}`}
        >
          {cta} →
        </a>
      </div>
    </motion.div>
  )
}
