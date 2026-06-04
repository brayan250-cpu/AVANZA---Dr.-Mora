import { Suspense, lazy } from 'react'
import { Canvas } from '@react-three/fiber'
import { motion } from 'framer-motion'
import { GlowButton } from '@/components/atoms/GlowButton'
import { SectionBadge } from '@/components/atoms/SectionBadge'
import { useTier } from '@/context/DeviceTierContext'
import { HERO, BRAND } from '@/data/content'

const HeroScene = lazy(() => import('@/components/three/scenes/HeroScene').then(m => ({ default: m.HeroScene })))

function HeroFallback() {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(0,87,255,0.25) 0%, transparent 60%)',
      animation: 'morphBlob 10s ease-in-out infinite alternate',
    }} aria-hidden="true" />
  )
}

export function HeroSection() {
  const tier = useTier()

  return (
    <section
      id="inicio"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        background: '#050D1A',
      }}
    >
      {/* Background glow */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,87,255,0.2) 0%, transparent 60%)',
        pointerEvents: 'none',
      }} aria-hidden="true" />

      {/* 3D Canvas */}
      {tier !== 'LOW' ? (
        <div style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
          <Canvas
            camera={{ position: [0, 0, 6], fov: 70 }}
            dpr={[1, tier === 'HIGH' ? 2 : 1]}
            gl={{ antialias: tier === 'HIGH', alpha: true }}
            aria-hidden="true"
          >
            <Suspense fallback={null}>
              <HeroScene />
            </Suspense>
          </Canvas>
        </div>
      ) : (
        <HeroFallback />
      )}

      {/* Content */}
      <div className="container" style={{ position: 'relative', zIndex: 10, padding: '6rem var(--container-px) 4rem' }}>
        <div style={{ maxWidth: 680 }}>
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ marginBottom: '1.5rem' }}
          >
            <SectionBadge label={HERO.badge} />
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 800,
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              marginBottom: '1.5rem',
              color: '#F0F6FF',
            }}
          >
            {HERO.headline}
            <br />
            <span style={{
              background: 'linear-gradient(135deg, #38BDF8 0%, #0057FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              {HERO.headlineAccent}
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            style={{
              color: '#94A3B8',
              fontSize: 'clamp(1rem, 2vw, 1.2rem)',
              lineHeight: 1.7,
              maxWidth: 560,
              marginBottom: '2.5rem',
            }}
          >
            {HERO.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', marginBottom: '1.5rem' }}
          >
            <GlowButton href={BRAND.scheduleUrl} size="lg">
              {HERO.ctaPrimary} →
            </GlowButton>
            <GlowButton href="#servicios" variant="secondary" size="lg">
              {HERO.ctaSecondary}
            </GlowButton>
          </motion.div>

          {/* Microcopy */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            style={{ color: '#475569', fontSize: '0.8rem' }}
          >
            {HERO.microcopy}
          </motion.p>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '2rem' }}
          >
            {HERO.trustBadges.map((badge, i) => (
              <span key={i} style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                background: 'rgba(15,32,64,0.8)',
                border: '1px solid rgba(56,189,248,0.2)',
                padding: '0.4rem 0.9rem',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                color: '#94A3B8',
                fontWeight: 500,
              }}>
                <span aria-hidden="true">{badge.icon}</span>
                {badge.label}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          color: '#475569',
          fontSize: '0.68rem',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          cursor: 'pointer',
        }}
        onClick={() => document.getElementById('problema')?.scrollIntoView({ behavior: 'smooth' })}
        aria-hidden="true"
      >
        <span>Scroll</span>
        {/* Mouse icon */}
        <div style={{
          width: 22, height: 34,
          border: '2px solid rgba(56,189,248,0.4)',
          borderRadius: 11,
          display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
          padding: '4px 0',
        }}>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 3, height: 6, background: 'rgba(56,189,248,0.7)', borderRadius: 2 }}
          />
        </div>
      </motion.div>
    </section>
  )
}
