// ServicePage.jsx
import { useParams, Link } from 'react-router-dom'
import { MdArrowBack, MdBuild, MdAccessTime, MdVerified } from 'react-icons/md'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'

export function ServicePage() {
  const { slug } = useParams()
  const { data } = useApp()
  const service = data.services.find(s => s.slug === slug)

  if (!service) return (
    <div style={{ paddingTop: 'calc(var(--header-height) + 64px)', textAlign: 'center' }}>
      <h2>Услуга не найдена</h2>
      <Button variant="secondary" to="/services" style={{ marginTop: 16 }}>К списку услуг</Button>
    </div>
  )

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      <section style={{ background: 'linear-gradient(135deg,#0f3460 0%,#16213e 100%)', padding: 'var(--space-3xl) 0 var(--space-2xl)' }}>
        <div className="container">
          <Link to="/services" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 16 }}>
            <MdArrowBack size={16} /> Все услуги
          </Link>
          <h1 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 800, color: 'white', letterSpacing: '-0.02em' }}>{service.name}</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-2xl)', alignItems: 'start' }}>
            <div>
              <p style={{ fontSize: 17, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{service.description}</p>
              <div style={{ display: 'flex', gap: 'var(--space-md)', marginTop: 'var(--space-2xl)', flexWrap: 'wrap' }}>
                {[
                  { icon: <MdAccessTime size={18} />, label: 'Срок', val: service.duration },
                  { icon: <MdVerified size={18} />, label: 'Гарантия', val: '3–6 месяцев' },
                  { icon: <MdBuild size={18} />, label: 'Запчасти', val: 'Оригинал / Premium' },
                ].map((item, i) => (
                  <div key={i} style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '16px 20px', display: 'flex', gap: 12, alignItems: 'center' }}>
                    <div style={{ color: 'var(--color-accent)' }}>{item.icon}</div>
                    <div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-tertiary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{item.label}</div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text-primary)' }}>{item.val}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ background: 'var(--color-bg-secondary)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-2xl)', padding: 'var(--space-2xl)', textAlign: 'center' }}>
              <div style={{ fontSize: 13, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>Стоимость</div>
              <div style={{ fontSize: 48, fontWeight: 900, color: 'var(--color-accent)', letterSpacing: '-0.02em', marginTop: 8 }}>от {service.price.toLocaleString('ru-RU')} ₽</div>
              <div style={{ fontSize: 13, color: 'var(--color-text-tertiary)', marginTop: 4 }}>Окончательная цена после диагностики</div>
              <Button variant="primary" size="lg" to="/contacts" fullWidth style={{ marginTop: 24 }}>Заказать ремонт</Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ServicePage
