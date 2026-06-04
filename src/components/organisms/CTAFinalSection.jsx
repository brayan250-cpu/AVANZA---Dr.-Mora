import { motion } from 'framer-motion'
import { GlowButton } from '@/components/atoms/GlowButton'
import { WhatsAppButton } from '@/components/atoms/WhatsAppButton'
import { CTA_FINAL, BRAND } from '@/data/content'

export function CTAFinalSection() {
  return (
    <section id="cta-final" style={{
      padding: '8rem 0',
      background: '#050D1A',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 70% 70% at 50% 50%, rgba(0,87,255,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      {/* Blob decorations */}
      <div style={{
        position: 'absolute', top: '-30%', left: '-15%',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(0,87,255,0.08) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'morphBlob 12s ease-in-out infinite',
        pointerEvents: 'none',
      }} aria-hidden="true" />
      <div style={{
        position: 'absolute', bottom: '-30%', right: '-15%',
        width: 400, height: 400,
        background: 'radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)',
        borderRadius: '50%',
        animation: 'morphBlob 10s ease-in-out infinite 2s',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: 'clamp(2rem, 5vw, 3.5rem)',
            lineHeight: 1.15,
            letterSpacing: '-0.025em',
            marginBottom: '1.25rem',
            background: 'linear-gradient(135deg, #F0F6FF 0%, #38BDF8 50%, #0057FF 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            {CTA_FINAL.headline}
          </h2>

          <p style={{
            color: '#94A3B8',
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            lineHeight: 1.7,
            maxWidth: 580,
            margin: '0 auto 2.5rem',
          }}>
            {CTA_FINAL.subheadline}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', marginBottom: '1.5rem' }}>
            <GlowButton href={BRAND.scheduleUrl} size="lg">
              {CTA_FINAL.ctaPrimary} →
            </GlowButton>
            <WhatsAppButton message="Hola, quisiera hablar con la secretaria para agendar una cita." />
          </div>

          <p style={{ color: '#475569', fontSize: '0.8rem' }}>{CTA_FINAL.microcopy}</p>
        </motion.div>
      </div>
    </section>
  )
}
