import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { MdSearch, MdFilterList, MdSort, MdClose } from 'react-icons/md'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ui/ProductCard'
import Button from '../components/ui/Button'
import styles from './ShopPage.module.css'

const BRANDS = ['Все', 'Apple', 'Samsung', 'Xiaomi', 'Google', 'OnePlus', 'Huawei']
const CONDITIONS = ['Все', 'новый', 'б/у', 'восстановленный']
const SORT_OPTIONS = [
  { value: 'default', label: 'По умолчанию' },
  { value: 'price_asc', label: 'Сначала дешевле' },
  { value: 'price_desc', label: 'Сначала дороже' },
  { value: 'name_asc', label: 'По названию' },
]

export default function ShopPage() {
  const { data } = useApp()
  const [searchParams] = useSearchParams()
  const initialSearch = searchParams.get('search') || ''

  const [search, setSearch] = useState(initialSearch)
  const [brand, setBrand] = useState('Все')
  const [condition, setCondition] = useState('Все')
  const [sort, setSort] = useState('default')
  const [showFilters, setShowFilters] = useState(false)

  const products = useMemo(() => {
    let list = data.products.filter(p => p.visible)

    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.model.toLowerCase().includes(q)
      )
    }
    if (brand !== 'Все') list = list.filter(p => p.brand === brand)
    if (condition !== 'Все') list = list.filter(p => p.condition === condition)

    switch (sort) {
      case 'price_asc': list = [...list].sort((a, b) => a.price - b.price); break
      case 'price_desc': list = [...list].sort((a, b) => b.price - a.price); break
      case 'name_asc': list = [...list].sort((a, b) => a.name.localeCompare(b.name)); break
    }
    return list
  }, [data.products, search, brand, condition, sort])

  const clearFilters = () => {
    setSearch('')
    setBrand('Все')
    setCondition('Все')
    setSort('default')
  }

  const hasFilters = search || brand !== 'Все' || condition !== 'Все' || sort !== 'default'

  return (
    <div className={styles.page} style={{ paddingTop: 'var(--header-height)' }}>
      <div className={styles.hero}>
        <div className="container">
          <h1 className={styles.heroTitle}>Магазин телефонов</h1>
          <p className={styles.heroSub}>Новые, б/у и восстановленные устройства с гарантией</p>
        </div>
      </div>

      <div className="container">
        <div className={styles.toolbar}>
          <div className={styles.searchBar}>
            <MdSearch size={18} className={styles.searchIcon} />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Поиск по бренду, модели..."
              className={styles.searchInput}
            />
            {search && (
              <button onClick={() => setSearch('')} className={styles.searchClear}>
                <MdClose size={16} />
              </button>
            )}
          </div>

          <div className={styles.toolbarRight}>
            <button className={styles.filterToggle} onClick={() => setShowFilters(!showFilters)}>
              <MdFilterList size={18} />
              Фильтры
              {hasFilters && <span className={styles.filterBadge} />}
            </button>

            <div className={styles.sortSelect}>
              <MdSort size={16} />
              <select value={sort} onChange={e => setSort(e.target.value)}>
                {SORT_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {showFilters && (
          <div className={styles.filters}>
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Бренд</label>
              <div className={styles.filterChips}>
                {BRANDS.map(b => (
                  <button
                    key={b}
                    className={`${styles.chip} ${brand === b ? styles.chipActive : ''}`}
                    onClick={() => setBrand(b)}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
            <div className={styles.filterGroup}>
              <label className={styles.filterLabel}>Состояние</label>
              <div className={styles.filterChips}>
                {CONDITIONS.map(c => (
                  <button
                    key={c}
                    className={`${styles.chip} ${condition === c ? styles.chipActive : ''}`}
                    onClick={() => setCondition(c)}
                  >
                    {c === 'Все' ? 'Все' : c.charAt(0).toUpperCase() + c.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            {hasFilters && (
              <button className={styles.clearFilters} onClick={clearFilters}>
                <MdClose size={14} /> Сбросить фильтры
              </button>
            )}
          </div>
        )}

        <div className={styles.results}>
          <span className={styles.resultsCount}>{products.length} товаров</span>
        </div>

        {products.length > 0 ? (
          <div className={styles.grid}>
            {products.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className={styles.empty}>
            <MdSearch size={48} />
            <h3>Ничего не найдено</h3>
            <p>Попробуйте изменить параметры поиска</p>
            <Button variant="secondary" onClick={clearFilters}>Сбросить фильтры</Button>
          </div>
        )}
      </div>
    </div>
  )
}
