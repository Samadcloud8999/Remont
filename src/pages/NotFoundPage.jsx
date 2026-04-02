import { Link } from 'react-router-dom'
import { MdHome, MdArrowBack } from 'react-icons/md'
import Button from '../components/ui/Button'

export default function NotFoundPage() {
  return (
    <div style={{
      paddingTop: 'var(--header-height)',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: 480, padding: 'var(--space-xl)' }}>
        <div style={{
          fontSize: 120,
          fontWeight: 900,
          color: 'var(--color-border-strong)',
          letterSpacing: '-0.05em',
          lineHeight: 1,
          fontFamily: 'var(--font-display)',
        }}>404</div>
        <h1 style={{ fontSize: 28, fontWeight: 800, color: 'var(--color-text-primary)', marginTop: 'var(--space-md)' }}>
          Страница не найдена
        </h1>
        <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', marginTop: 'var(--space-sm)', lineHeight: 1.6 }}>
          Возможно, она была перемещена или удалена. Вернитесь на главную страницу.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-sm)', justifyContent: 'center', marginTop: 'var(--space-xl)', flexWrap: 'wrap' }}>
          <Button variant="primary" size="lg" to="/" icon={<MdHome size={18} />}>
            На главную
          </Button>
          <Button variant="secondary" size="lg" onClick={() => window.history.back()} icon={<MdArrowBack size={18} />}>
            Назад
          </Button>
        </div>
      </div>
    </div>
  )
}
