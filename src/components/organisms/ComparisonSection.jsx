import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/molecules/SectionHeader'
import { COMPARISON } from '@/data/content'

export function ComparisonSection() {
  const headers = ['Opción', 'Costo', 'Tus datos', 'Disponibilidad', 'Personalización']
  const keys    = ['option', 'cost', 'dataOwner', 'availability', 'customization']

  return (
    <section id="plataforma" style={{ padding: '6rem 0', background: '#050D1A' }}>
      <div className="container">
        <SectionHeader
          badge="Por qué elegirnos"
          headline="Tus pacientes son tuyos. No de Doctoralia."
          subheadline="La diferencia entre pagar comisión para siempre y tener tu propio sistema."
        />

        <div style={{ overflowX: 'auto' }}>
          <table style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '0.9rem',
          }}>
            <thead>
              <tr>
                {headers.map(h => (
                  <th key={h} style={{
                    textAlign: 'left',
                    padding: '0.75rem 1rem',
                    color: '#475569',
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    borderBottom: '1px solid rgba(56,189,248,0.1)',
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map((row, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  style={{
                    background: row.isHighlighted
                      ? 'linear-gradient(90deg, rgba(0,87,255,0.12) 0%, rgba(56,189,248,0.06) 100%)'
                      : 'transparent',
                    borderBottom: '1px solid rgba(56,189,248,0.07)',
                  }}
                >
                  {keys.map(k => (
                    <td key={k} style={{
                      padding: '1rem',
                      color: row.isHighlighted ? '#F0F6FF' : '#94A3B8',
                      fontWeight: row.isHighlighted ? 700 : 400,
                      fontFamily: row.isHighlighted && k === 'option' ? 'var(--font-display)' : 'var(--font-body)',
                    }}>
                      {row.isHighlighted && k === 'option' && (
                        <span style={{
                          display: 'inline-block',
                          marginRight: '0.5rem',
                          background: '#0057FF',
                          color: 'white',
                          fontSize: '0.65rem',
                          padding: '2px 6px',
                          borderRadius: '4px',
                          fontWeight: 700,
                        }}>
                          ★
                        </span>
                      )}
                      {row[k]}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
