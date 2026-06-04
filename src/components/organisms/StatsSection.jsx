import { SectionHeader } from '@/components/molecules/SectionHeader'
import { StatBlock } from '@/components/molecules/StatBlock'
import { STATS } from '@/data/content'

export function StatsSection() {
  return (
    <section id="estadisticas" style={{ padding: '5rem 0', background: '#050D1A', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(56,189,248,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      <div className="container">
        <SectionHeader badge="Por qué ahora" headline="Números que importan." />
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '1rem',
        }}>
          {STATS.map((stat, i) => (
            <StatBlock key={i} {...stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
