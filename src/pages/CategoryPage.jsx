import { useParams, Link } from 'react-router-dom'
import { MdArrowBack } from 'react-icons/md'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ui/ProductCard'
import Button from '../components/ui/Button'

export default function CategoryPage() {
  const { slug } = useParams()
  const { data } = useApp()
  const category = data.categories.find(c => c.slug === slug)
  const products = data.products.filter(p => p.visible && p.category === slug)

  if (!category) return (
    <div style={{ paddingTop: 'calc(var(--header-height) + 64px)', textAlign: 'center' }}>
      <h2>Категория не найдена</h2>
      <Button variant="secondary" to="/catalog" style={{ marginTop: 16 }}>Назад к каталогу</Button>
    </div>
  )

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      <section style={{ background: 'linear-gradient(135deg,#1d1d1f 0%,#2d2d4e 100%)', padding: 'var(--space-3xl) 0 var(--space-2xl)' }}>
        <div className="container">
          <Link to="/catalog" style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 'var(--space-md)', transition: 'color 0.15s' }}>
            <MdArrowBack size={16} /> Все категории
          </Link>
          <h1 style={{ fontSize: 'clamp(28px,4vw,48px)', fontWeight: 800, color: 'white', letterSpacing: '-0.02em' }}>{category.name}</h1>
          <p style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)', marginTop: 8 }}>{category.description}</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {products.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 'var(--space-lg)' }}>
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: 'var(--space-4xl) 0', color: 'var(--color-text-tertiary)' }}>
              <p style={{ fontSize: 18 }}>Товары в этой категории скоро появятся</p>
              <Button variant="secondary" to="/shop" style={{ marginTop: 20 }}>Весь магазин</Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
