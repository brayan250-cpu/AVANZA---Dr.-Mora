import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/molecules/SectionHeader'
import { HOW_IT_WORKS } from '@/data/content'

export function HowItWorksSection() {
  return (
    <section id="como-funciona" style={{ padding: '6rem 0', background: '#0A1628' }}>
      <div className="container">
        <SectionHeader
          badge="Así de simple"
          headline="Tu cita, lista en 3 pasos."
          subheadline="Sin llamadas, sin espera, sin complicaciones."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '2rem',
          position: 'relative',
        }}>
          {HOW_IT_WORKS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              style={{
                textAlign: 'center',
                padding: '2.5rem 1.75rem',
                background: '#050D1A',
                border: '1px solid rgba(56,189,248,0.12)',
                borderRadius: '20px',
                position: 'relative',
              }}
            >
              {/* Step number */}
              <div style={{
                position: 'absolute',
                top: '-1rem',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 32, height: 32,
                borderRadius: '50%',
                background: '#0057FF',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'var(--font-display)',
                fontWeight: 800, fontSize: '0.85rem', color: 'white',
                boxShadow: '0 0 20px rgba(0,87,255,0.5)',
              }}>
                {item.step}
              </div>

              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }} aria-hidden="true">{item.icon}</div>

              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                color: '#F0F6FF',
                fontSize: '1.1rem',
                marginBottom: '0.75rem',
              }}>
                {item.title}
              </h3>

              <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.6 }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', color: '#475569', marginTop: '2rem', fontSize: '0.875rem' }}
        >
          Disponible las 24 horas, los 7 días de la semana.
        </motion.p>
      </div>
    </section>
  )
}
