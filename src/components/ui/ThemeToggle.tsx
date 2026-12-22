import { useTheme } from '../../hooks/useTheme'
import Icon from './Icon'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <button
      onClick={toggle}
      aria-label={theme === 'light' ? 'Usar modo oscuro' : 'Usar modo claro'}
      style={{
        background: 'none',
        border: '1px solid var(--color-border)',
        color: 'var(--color-muted)',
        width: 44,
        height: 44,
        borderRadius: 'var(--radio)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        fontSize: '1rem',
        flexShrink: 0,
      }}
    >
      <Icon name={theme === 'light' ? 'luna' : 'sol'} />
    </button>
  )
}