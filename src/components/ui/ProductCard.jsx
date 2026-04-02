import { Link } from 'react-router-dom'
import { MdShoppingCart, MdArrowForward } from 'react-icons/md'
import Button from './Button'
import styles from './ProductCard.module.css'

const conditionMap = {
  'новый': { label: 'Новый', variant: 'success' },
  'б/у': { label: 'Б/У', variant: 'warning' },
  'восстановленный': { label: 'Восстановленный', variant: 'accent' },
}

export default function ProductCard({ product }) {
  const cond = conditionMap[product.condition] || { label: product.condition, variant: 'default' }

  return (
    <div className={styles.card}>
      <Link to={`/product/${product.slug}`} className={styles.imageWrapper}>
        <img src={product.image} alt={product.name} className={styles.image} loading="lazy" />
        <span className={`${styles.badge} ${styles[`badge_${cond.variant}`]}`}>
          {cond.label}
        </span>
        {product.oldPrice && (
          <span className={styles.saleBadge}>Скидка</span>
        )}
      </Link>

      <div className={styles.body}>
        <p className={styles.brand}>{product.brand}</p>
        <h3 className={styles.name}>
          <Link to={`/product/${product.slug}`}>{product.name}</Link>
        </h3>
        <div className={styles.specs}>
          <span>{product.storage}</span>
          <span className={styles.dot} />
          <span>{product.color}</span>
        </div>

        <div className={styles.footer}>
          <div className={styles.prices}>
            <span className={styles.price}>{product.price.toLocaleString('ru-RU')} ₽</span>
            {product.oldPrice && (
              <span className={styles.oldPrice}>{product.oldPrice.toLocaleString('ru-RU')} ₽</span>
            )}
          </div>
          <div className={styles.actions}>
            <Button variant="primary" size="sm" icon={<MdShoppingCart size={15} />}>
              Купить
            </Button>
            <Link to={`/product/${product.slug}`} className={styles.detailsLink}>
              <MdArrowForward size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
