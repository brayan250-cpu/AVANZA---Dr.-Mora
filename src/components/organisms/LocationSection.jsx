import { motion } from 'framer-motion'
import { SectionHeader } from '@/components/molecules/SectionHeader'
import { BRAND } from '@/data/content'

export function LocationSection() {
  return (
    <section id="contacto" style={{ padding: '6rem 0', background: '#0A1628' }}>
      <div className="container">
        <SectionHeader
          badge="Visítanos"
          headline="Estamos en San Juan de Miraflores."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '3rem',
          alignItems: 'start',
        }}>
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{
                padding: '1.5rem',
                background: '#050D1A',
                border: '1px solid rgba(56,189,248,0.12)',
                borderRadius: '16px',
              }}>
                <p style={{ color: '#38BDF8', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  📍 Dirección
                </p>
                <p style={{ color: '#F0F6FF', fontWeight: 600, marginBottom: '0.25rem' }}>
                  {BRAND.address}
                </p>
                <a
                  href={BRAND.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#38BDF8', fontSize: '0.875rem', textDecoration: 'none' }}
                >
                  Ver en Google Maps →
                </a>
              </div>

              <div style={{
                padding: '1.5rem',
                background: '#050D1A',
                border: '1px solid rgba(56,189,248,0.12)',
                borderRadius: '16px',
              }}>
                <p style={{ color: '#38BDF8', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  ⏰ Horarios
                </p>
                <p style={{ color: '#94A3B8', fontSize: '0.9rem', lineHeight: 1.7 }}>
                  Lunes a Viernes<br/>
                  <span style={{ color: '#F0F6FF', fontWeight: 600 }}>Abierto — cierra a las 6:00 p.m.</span><br/>
                  <span style={{ color: '#475569', fontSize: '0.82rem' }}>Sábados y domingos: consultar disponibilidad</span>
                </p>
              </div>

              <div style={{
                padding: '1.5rem',
                background: '#050D1A',
                border: '1px solid rgba(56,189,248,0.12)',
                borderRadius: '16px',
              }}>
                <p style={{ color: '#38BDF8', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  � Teléfono
                </p>
                <a
                  href="tel:+51964055706"
                  style={{ color: '#F0F6FF', fontWeight: 600, textDecoration: 'none', fontSize: '0.95rem' }}
                >
                  {BRAND.whatsappDisplay}
                </a>
              </div>

              <div style={{
                padding: '1.5rem',
                background: '#050D1A',
                border: '1px solid rgba(56,189,248,0.12)',
                borderRadius: '16px',
              }}>
                <p style={{ color: '#38BDF8', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                  �📱 WhatsApp
                </p>
                <a
                  href={`https://wa.me/${BRAND.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#25D366', fontWeight: 600, textDecoration: 'none', fontSize: '0.95rem' }}
                >
                  Chatear ahora →
                </a>
              </div>
            </div>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              border: '1px solid rgba(56,189,248,0.15)',
              height: 380,
              background: '#050D1A',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'column',
              gap: '1rem',
            }}>
              <iframe
                title="Mapa de AVANZA TRAUMATOLOGÍA — Maximiliano Carranza 1193, San Juan de Miraflores"
                src="https://maps.google.com/maps?q=Maximiliano+Carranza+1193+San+Juan+de+Miraflores+Lima+Peru&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.7)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
