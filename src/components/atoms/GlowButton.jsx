export function GlowButton({ children, variant = 'primary', href, onClick, icon, disabled, size = 'md', type = 'button' }) {
  const sizes = {
    sm: { padding: '0.5rem 1rem', fontSize: '0.875rem' },
    md: { padding: '0.875rem 1.75rem', fontSize: '1rem' },
    lg: { padding: '1.1rem 2.2rem', fontSize: '1.1rem' },
  }
  const styles = {
    primary: {
      background: '#0057FF',
      color: 'white',
      border: 'none',
      boxShadow: '0 0 40px rgba(0,87,255,0.35)',
    },
    secondary: {
      background: 'transparent',
      color: '#38BDF8',
      border: '1px solid rgba(56,189,248,0.5)',
      boxShadow: 'none',
    },
    ghost: {
      background: 'transparent',
      color: '#F0F6FF',
      border: '1px solid rgba(240,246,255,0.2)',
      boxShadow: 'none',
    },
  }

  const baseStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    borderRadius: '9999px',
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    textDecoration: 'none',
    transition: 'transform 0.25s cubic-bezier(0.16,1,0.3,1), box-shadow 0.25s ease',
    letterSpacing: '-0.01em',
    whiteSpace: 'nowrap',
    ...sizes[size],
    ...styles[variant],
  }

  const handleMouseEnter = (e) => {
    e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'
    if (variant === 'primary') e.currentTarget.style.boxShadow = '0 0 60px rgba(0,87,255,0.5)'
  }
  const handleMouseLeave = (e) => {
    e.currentTarget.style.transform = 'translateY(0) scale(1)'
    if (variant === 'primary') e.currentTarget.style.boxShadow = '0 0 40px rgba(0,87,255,0.35)'
  }

  if (href) return (
    <a href={href} style={baseStyle} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </a>
  )

  return (
    <button type={type} onClick={onClick} disabled={disabled} style={baseStyle}
      onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {children}
    </button>
  )
}
