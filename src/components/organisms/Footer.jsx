import { BRAND, NAV_LINKS, SERVICES } from '@/data/content'

export function Footer() {
  return (
    <footer style={{
      background: '#030912',
      borderTop: '1px solid rgba(56,189,248,0.1)',
      padding: '4rem 0 2rem',
    }} role="contentinfo">
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.1rem', color: '#F0F6FF' }}>
                AVANZA<br/>
                <span style={{ color: '#38BDF8', fontWeight: 500, fontSize: '0.75rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>Traumatología</span>
              </p>
            </div>
            <p style={{ color: '#475569', fontSize: '0.875rem', lineHeight: 1.6, marginBottom: '1rem' }}>
              {BRAND.tagline}
            </p>
            <p style={{ color: '#475569', fontSize: '0.8rem' }}>
              {BRAND.address}
            </p>
          </div>

          {/* Servicios */}
          <div>
            <h3 style={{ color: '#94A3B8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
              Tratamientos
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {SERVICES.slice(0, 5).map(s => (
                <li key={s.id}>
                  <a href="#servicios" style={{ color: '#475569', textDecoration: 'none', fontSize: '0.875rem',
                    transition: 'color 0.2s' }}
                    onMouseEnter={e => e.target.style.color = '#94A3B8'}
                    onMouseLeave={e => e.target.style.color = '#475569'}>
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div>
            <h3 style={{ color: '#94A3B8', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1rem' }}>
              Contacto
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer"
                style={{ color: '#25D366', textDecoration: 'none', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                📱 WhatsApp
              </a>
              <a href={BRAND.facebook} target="_blank" rel="noopener noreferrer"
                style={{ color: '#475569', textDecoration: 'none', fontSize: '0.875rem',
                  transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#94A3B8'}
                onMouseLeave={e => e.target.style.color = '#475569'}>
                Facebook
              </a>
              <a href={BRAND.mapsLink} target="_blank" rel="noopener noreferrer"
                style={{ color: '#475569', textDecoration: 'none', fontSize: '0.875rem',
                  transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#94A3B8'}
                onMouseLeave={e => e.target.style.color = '#475569'}>
                Ver en Maps →
              </a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(56,189,248,0.08)', paddingTop: '1.5rem',
          display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ color: '#475569', fontSize: '0.8rem' }}>
            © 2025 AVANZA TRAUMATOLOGÍA · {BRAND.doctorName} · CMP {BRAND.cmp}
          </p>
          <p style={{ color: '#475569', fontSize: '0.8rem' }}>
            Desarrollado por{' '}
            <span style={{ color: '#38BDF8' }}>Minda Code</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
