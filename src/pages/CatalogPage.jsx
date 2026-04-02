// CatalogPage.jsx
import { Link } from 'react-router-dom'
import { MdChevronRight } from 'react-icons/md'
import { useApp } from '../context/AppContext'
import styles from './CatalogPage.module.css'

export function CatalogPage() {
  const { data } = useApp()
  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      <section className={styles.hero}>
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>Каталог</span>
          <h1 className={styles.heroTitle}>Все категории устройств</h1>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {data.categories.filter(c => c.visible).map(cat => (
              <Link key={cat.id} to={`/category/${cat.slug}`} className={styles.card}>
                <div className={styles.cardImage}>
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                </div>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardName}>{cat.name}</h2>
                  <p className={styles.cardDesc}>{cat.description}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.cardCount}>{cat.count} позиций</span>
                    <span className={styles.cardArrow}><MdChevronRight size={20} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default CatalogPage
