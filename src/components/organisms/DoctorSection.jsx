import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/molecules/SectionHeader'
import { DOCTOR } from '@/data/content'

export function DoctorSection() {
  return (
    <section id="doctor" style={{ padding: '6rem 0', background: '#0A1628', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: '-20%', right: '-10%',
        width: 500, height: 500,
        background: 'radial-gradient(circle, rgba(0,87,255,0.08) 0%, transparent 70%)',
        pointerEvents: 'none', borderRadius: '50%',
      }} aria-hidden="true" />

      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'start',
        }}>
          {/* Photo placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{ position: 'relative' }}
          >
            <div style={{
              width: '100%',
              aspectRatio: '3/4',
              maxHeight: 480,
              background: 'linear-gradient(135deg, #0F2040 0%, #0A1628 100%)',
              borderRadius: '20px',
              border: '1px solid rgba(56,189,248,0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              overflow: 'hidden',
              position: 'relative',
            }}>
              {/* Glow decoration */}
              <div style={{
                position: 'absolute', bottom: '-30%', left: '-20%',
                width: '140%', height: '60%',
                background: 'radial-gradient(ellipse, rgba(56,189,248,0.1) 0%, transparent 70%)',
              }} aria-hidden="true" />

              <div style={{
                width: 100, height: 100, borderRadius: '50%',
                background: 'linear-gradient(135deg, #0057FF, #38BDF8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '2.5rem', position: 'relative', zIndex: 1,
              }} aria-hidden="true">
                👨‍⚕️
              </div>

              <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, padding: '0 1.5rem' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#F0F6FF', fontSize: '1rem', marginBottom: '0.25rem' }}>
                  Dr. Ludwing Edwin Mora Tasayco
                </p>
                <p style={{ color: '#38BDF8', fontSize: '0.8rem' }}>
                  Ortopedia y Traumatología
                </p>
                <p style={{ color: '#475569', fontSize: '0.75rem', fontFamily: 'monospace', marginTop: '0.25rem' }}>
                  CMP 042861
                </p>
              </div>

              <p style={{ color: '#475569', fontSize: '0.72rem', position: 'relative', zIndex: 1 }}>
                Foto pendiente de recibir del cliente
              </p>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeader badge={DOCTOR.badge} headline={DOCTOR.headline} subheadline={DOCTOR.subheadline} align="left" />

            <p style={{ color: '#94A3B8', lineHeight: 1.8, fontSize: '0.975rem', marginBottom: '2rem' }}>
              {DOCTOR.bio}
            </p>

            {/* Credentials */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {DOCTOR.credentials.map((cred, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  style={{
                    display: 'flex', gap: '1rem', alignItems: 'center',
                    padding: '0.85rem 1.1rem',
                    background: '#050D1A',
                    border: '1px solid rgba(56,189,248,0.12)',
                    borderRadius: '12px',
                    transition: 'border-color 0.2s ease, background 0.2s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(56,189,248,0.3)'
                    e.currentTarget.style.background = '#0A1628'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(56,189,248,0.12)'
                    e.currentTarget.style.background = '#050D1A'
                  }}
                >
                  <span style={{ fontSize: '1.3rem', flexShrink: 0 }} aria-hidden="true">{cred.icon}</span>
                  <div>
                    <p style={{ color: '#F0F6FF', fontSize: '0.875rem', fontWeight: 600 }}>{cred.label}</p>
                    <p style={{ color: '#475569', fontSize: '0.78rem' }}>{cred.sub}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quote */}
            <blockquote style={{
              borderLeft: '3px solid #0057FF',
              paddingLeft: '1.25rem',
              color: '#94A3B8',
              fontSize: '1rem',
              fontStyle: 'italic',
              lineHeight: 1.7,
            }}>
              {DOCTOR.quote}
              <cite style={{ display: 'block', marginTop: '0.5rem', color: '#38BDF8', fontStyle: 'normal', fontWeight: 600, fontSize: '0.875rem' }}>
                — Dr. Ludwing Mora
              </cite>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
