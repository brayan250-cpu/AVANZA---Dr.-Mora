import { SectionHeader } from '@/components/molecules/SectionHeader'
import { ServiceCard } from '@/components/molecules/ServiceCard'
import { SERVICES, BRAND } from '@/data/content'

export function ServicesSection() {
  return (
    <section id="servicios" style={{ padding: '6rem 0', background: '#050D1A' }}>
      <div className="container">
        <SectionHeader
          badge="Lo que tratamos"
          headline="Desde la primera consulta hasta la cirugía más compleja."
          subheadline="Selecciona el tratamiento que necesitas y agenda directamente desde la ficha."
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '1.25rem',
        }}>
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} {...service} index={i} />
          ))}
        </div>

        <p style={{
          textAlign: 'center',
          color: '#475569',
          fontSize: '0.875rem',
          marginTop: '2.5rem',
        }}>
          ¿No encuentras lo que buscas?{' '}
          <a href={`https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent('Hola, necesito información sobre un tratamiento')}`}
            target="_blank" rel="noopener noreferrer"
            style={{ color: '#38BDF8', textDecoration: 'none' }}>
            Escríbenos por WhatsApp
          </a>
          {' '}y te orientamos.
        </p>
      </div>
    </section>
  )
}
