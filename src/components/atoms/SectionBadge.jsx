export function SectionBadge({ label, icon }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.375rem',
      background: 'rgba(56,189,248,0.1)',
      border: '1px solid rgba(56,189,248,0.25)',
      color: '#38BDF8',
      padding: '5px 14px',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: 600,
      textTransform: 'uppercase',
      letterSpacing: '0.06em',
      fontFamily: 'var(--font-body)',
    }}>
      {icon && <span aria-hidden="true">{icon}</span>}
      {label}
    </span>
  )
}
