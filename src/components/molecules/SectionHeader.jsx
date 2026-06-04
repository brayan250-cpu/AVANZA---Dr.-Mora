import { SectionBadge } from '@/components/atoms/SectionBadge'

export function SectionHeader({ badge, headline, subheadline, align = 'center' }) {
  const textAlign = align === 'center' ? 'center' : 'left'
  return (
    <div style={{ textAlign, marginBottom: '3rem' }}>
      {badge && (
        <div style={{ marginBottom: '1rem' }}>
          <SectionBadge label={badge} />
        </div>
      )}
      <h2 style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 800,
        fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
        lineHeight: 1.15,
        letterSpacing: '-0.02em',
        marginBottom: subheadline ? '1rem' : 0,
        background: 'linear-gradient(135deg, #F0F6FF 0%, #38BDF8 60%, #0057FF 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
      }}>
        {headline}
      </h2>
      {subheadline && (
        <p style={{
          color: '#94A3B8',
          fontSize: 'clamp(1rem, 2vw, 1.15rem)',
          lineHeight: 1.7,
          maxWidth: align === 'center' ? '600px' : 'none',
          margin: align === 'center' ? '0 auto' : '0',
        }}>
          {subheadline}
        </p>
      )}
    </div>
  )
}
