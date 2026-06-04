import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/molecules/SectionHeader'
import { PROBLEM } from '@/data/content'

export function ProblemSection() {
  return (
    <section id="problema" style={{ padding: '6rem 0', background: '#050D1A', position: 'relative' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 40% at 50% 100%, rgba(0,87,255,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem',
          alignItems: 'center',
        }}>
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <SectionHeader badge={PROBLEM.badge} headline={PROBLEM.headline} align="left" />
            <p style={{ color: '#94A3B8', lineHeight: 1.8, marginBottom: '2rem', fontSize: '1.05rem' }}>
              {PROBLEM.body}
            </p>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
              {PROBLEM.painPoints.map((pt, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  style={{
                    display: 'flex', alignItems: 'flex-start', gap: '0.75rem',
                    color: '#94A3B8', fontSize: '0.95rem',
                  }}
                >
                  <span style={{ color: '#EF4444', fontWeight: 700, flexShrink: 0 }}>✗</span>
                  {pt}
                </motion.li>
              ))}
            </ul>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '1.2rem',
                background: 'linear-gradient(135deg, #38BDF8, #0057FF)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              {PROBLEM.transition}
            </motion.p>
          </motion.div>

          {/* Visual side — flow diagram */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <FlowDiagram />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function FlowDiagram() {
  const before = ['Paciente busca en Google', 'Encuentra Facebook estático', 'WhatsApp sin respuesta', 'Busca otro traumatólogo']
  const after  = ['Paciente busca en Google', 'Encuentra la web oficial', 'Ve horarios, agenda', '¡Cita confirmada en 3 min!']

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
      {/* Before */}
      <div>
        <p style={{ color: '#EF4444', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem' }}>
          Antes
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {before.map((step, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{
                width: '100%', padding: '0.6rem 0.75rem',
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.2)',
                borderRadius: '10px',
                fontSize: '0.78rem', color: '#94A3B8', textAlign: 'center',
              }}>
                {step}
              </div>
              {i < before.length - 1 && (
                <span style={{ color: '#EF4444', fontSize: '0.9rem' }}>↓</span>
              )}
            </div>
          ))}
          <div style={{
            padding: '0.6rem', background: 'rgba(239,68,68,0.15)',
            border: '1px solid rgba(239,68,68,0.4)', borderRadius: '10px',
            fontSize: '0.75rem', color: '#EF4444', textAlign: 'center', fontWeight: 700,
          }}>
            PACIENTE PERDIDO
          </div>
        </div>
      </div>

      {/* After */}
      <div>
        <p style={{ color: '#10B981', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem' }}>
          Con AVANZA
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {after.map((step, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
              <div style={{
                width: '100%', padding: '0.6rem 0.75rem',
                background: 'rgba(16,185,129,0.08)',
                border: '1px solid rgba(16,185,129,0.2)',
                borderRadius: '10px',
                fontSize: '0.78rem', color: '#94A3B8', textAlign: 'center',
              }}>
                {step}
              </div>
              {i < after.length - 1 && (
                <span style={{ color: '#10B981', fontSize: '0.9rem' }}>↓</span>
              )}
            </div>
          ))}
          <div style={{
            padding: '0.6rem', background: 'rgba(16,185,129,0.15)',
            border: '1px solid rgba(16,185,129,0.4)', borderRadius: '10px',
            fontSize: '0.75rem', color: '#10B981', textAlign: 'center', fontWeight: 700,
          }}>
            PACIENTE CAPTADO 24/7
          </div>
        </div>
      </div>
    </div>
  )
}
