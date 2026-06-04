import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GlowButton } from '@/components/atoms/GlowButton'
import { useNavbarBehavior } from '@/hooks/useNavbarBehavior'
import { NAV_LINKS, BRAND } from '@/data/content'

export function Navbar() {
  const { isScrolled, isVisible } = useNavbarBehavior()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <motion.header
      animate={{ y: isVisible ? 0 : -100, opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '1rem 0',
        background: isScrolled ? 'rgba(10,22,40,0.85)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
        WebkitBackdropFilter: isScrolled ? 'blur(20px) saturate(180%)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(56,189,248,0.1)' : 'none',
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
      role="banner"
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#inicio" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column' }}
          aria-label="AVANZA TRAUMATOLOGÍA — inicio">
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '1.05rem',
            color: '#F0F6FF',
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}>
            AVANZA
          </span>
          <span style={{ fontSize: '0.65rem', color: '#38BDF8', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
            Traumatología
          </span>
        </a>

        {/* Desktop nav */}
        <nav aria-label="Navegación principal" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}
          className="hidden-mobile">
          {NAV_LINKS.map(link => (
            <a key={link.href} href={link.href} style={{
              color: '#94A3B8',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: 500,
              transition: 'color 0.2s ease',
              letterSpacing: '-0.01em',
            }}
              onMouseEnter={e => e.target.style.color = '#F0F6FF'}
              onMouseLeave={e => e.target.style.color = '#94A3B8'}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA + mobile toggle */}
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <div className="hidden-mobile">
            <GlowButton href={BRAND.scheduleUrl} size="sm">Agendar cita</GlowButton>
          </div>

          <button
            className="show-mobile"
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#F0F6FF', padding: '0.25rem',
            }}
          >
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen
                ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>
                : <><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></>
              }
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: 'rgba(10,22,40,0.97)',
              borderTop: '1px solid rgba(56,189,248,0.1)',
              overflow: 'hidden',
            }}
          >
            <nav style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {NAV_LINKS.map(link => (
                <a key={link.href} href={link.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    color: '#F0F6FF', textDecoration: 'none',
                    fontSize: '1.1rem', fontWeight: 600,
                    fontFamily: 'var(--font-display)',
                  }}>
                  {link.label}
                </a>
              ))}
              <div style={{ paddingTop: '0.5rem' }}>
                <GlowButton href={BRAND.scheduleUrl}>Agendar cita</GlowButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
