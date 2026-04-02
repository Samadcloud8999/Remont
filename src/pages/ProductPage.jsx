import { useParams, Link } from 'react-router-dom'
import { MdArrowBack, MdShoppingCart, MdVerified, MdStorage, MdColorLens } from 'react-icons/md'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'

const conditionLabel = { 'новый': 'Новый', 'б/у': 'Б/У', 'восстановленный': 'Восстановленный' }
const conditionColor = { 'новый': 'var(--color-success)', 'б/у': 'var(--color-warning)', 'восстановленный': 'var(--color-accent)' }

export default function ProductPage() {
  const { slug } = useParams()
  const { data } = useApp()
  const product = data.products.find(p => p.slug === slug)

  if (!product) return (
    <div style={{ paddingTop: 'calc(var(--header-height) + 64px)', textAlign: 'center' }}>
      <h2>Товар не найден</h2>
      <Button variant="secondary" to="/shop" style={{ marginTop: 16 }}>В магазин</Button>
    </div>
  )

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      <section className="section">
        <div className="container">
          <Link to="/shop" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--color-text-tertiary)', fontSize: 14, marginBottom: 24 }}>
            <MdArrowBack size={16} /> Назад в магазин
          </Link>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3xl)', alignItems: 'start' }}>
            <div style={{ background: 'var(--color-bg)', borderRadius: 'var(--radius-2xl)', overflow: 'hidden', aspectRatio: '1' }}>
              <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
              <div>
                <span style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--color-text-tertiary)' }}>{product.brand}</span>
                <h1 style={{ fontSize: 'clamp(24px,3vw,36px)', fontWeight: 800, letterSpacing: '-0.02em', color: 'var(--color-text-primary)', marginTop: 4 }}>{product.name}</h1>
                <span style={{ display: 'inline-block', marginTop: 8, padding: '4px 12px', borderRadius: 'var(--radius-full)', background: 'rgba(0,0,0,0.05)', fontSize: 12, fontWeight: 700, color: conditionColor[product.condition] }}>
                  {conditionLabel[product.condition]}
                </span>
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
                {[
                  { icon: <MdStorage size={16} />, val: product.storage },
                  { icon: <MdColorLens size={16} />, val: product.color },
                  { icon: <MdVerified size={16} />, val: 'Гарантия 3–6 мес.' },
                ].map((s, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-full)', fontSize: 13, color: 'var(--color-text-secondary)' }}>
                    <span style={{ color: 'var(--color-accent)' }}>{s.icon}</span> {s.val}
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>{product.description}</p>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-md)' }}>
                <span style={{ fontSize: 40, fontWeight: 900, letterSpacing: '-0.03em', color: 'var(--color-text-primary)' }}>
                  {product.price.toLocaleString('ru-RU')} ₽
                </span>
                {product.oldPrice && (
                  <span style={{ fontSize: 20, color: 'var(--color-text-tertiary)', textDecoration: 'line-through' }}>
                    {product.oldPrice.toLocaleString('ru-RU')} ₽
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', gap: 'var(--space-sm)' }}>
                <Button variant="primary" size="lg" icon={<MdShoppingCart size={18} />}>Купить</Button>
                <Button variant="secondary" size="lg" to="/contacts">Задать вопрос</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
