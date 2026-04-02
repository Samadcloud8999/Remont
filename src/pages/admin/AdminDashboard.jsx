import { Link } from 'react-router-dom'
import {
  MdInventory, MdBuild, MdStar, MdCategory,
  MdArrowForward, MdTrendingUp
} from 'react-icons/md'
import { useApp } from '../../context/AppContext'
import styles from './Admin.module.css'

export default function AdminDashboard() {
  const { data } = useApp()

  const stats = [
    { label: 'Товаров', value: data.products.length, icon: <MdInventory size={22} />, color: '#0071e3', bg: '#e8f2ff', to: '/admin/products' },
    { label: 'Услуг', value: data.services.length, icon: <MdBuild size={22} />, color: '#34c759', bg: '#e8f9ed', to: '/admin/services' },
    { label: 'Отзывов', value: data.reviews.length, icon: <MdStar size={22} />, color: '#ff9f0a', bg: '#fff4e0', to: '/admin/reviews' },
    { label: 'Категорий', value: data.categories.length, icon: <MdCategory size={22} />, color: '#af52de', bg: '#f5e8ff', to: '/admin/categories' },
  ]

  const sections = [
    { label: 'Управление товарами', desc: 'Добавляйте, редактируйте и удаляйте товары магазина', to: '/admin/products', icon: MdInventory },
    { label: 'Управление услугами', desc: 'Редактируйте список услуг и цены', to: '/admin/services', icon: MdBuild },
    { label: 'Категории устройств', desc: 'Управляйте каталогом категорий', to: '/admin/categories', icon: MdCategory },
    { label: 'Отзывы клиентов', desc: 'Модерация и публикация отзывов', to: '/admin/reviews', icon: MdStar },
  ]

  return (
    <div className={styles.adminPage}>
      <div className={styles.adminHeader}>
        <div>
          <h1 className={styles.adminTitle}>Дашборд</h1>
          <p className={styles.adminSubtitle}>Управление контентом сайта PhoneFix Pro</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', background: 'rgba(52,199,89,0.1)', borderRadius: 'var(--radius-full)', color: 'var(--color-success)', fontSize: 13, fontWeight: 600 }}>
          <MdTrendingUp size={16} /> Сайт работает
        </div>
      </div>

      <div className={styles.statsGrid}>
        {stats.map((s, i) => (
          <Link key={i} to={s.to} className={styles.statCard} style={{ textDecoration: 'none' }}>
            <div className={styles.statIcon} style={{ background: s.bg, color: s.color }}>
              {s.icon}
            </div>
            <div className={styles.statInfo}>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          </Link>
        ))}
      </div>

      <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text-primary)', marginBottom: 'var(--space-md)' }}>
        Быстрый доступ
      </h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--space-md)' }}>
        {sections.map((s, i) => (
          <Link key={i} to={s.to} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            background: 'white', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)',
            padding: 'var(--space-lg)', textDecoration: 'none', gap: 'var(--space-md)',
            transition: 'all var(--transition-base)',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-md)' }}>
              <div style={{ width: 40, height: 40, background: 'var(--color-accent-light)', color: 'var(--color-accent)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <s.icon size={20} />
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text-primary)' }}>{s.label}</div>
                <div style={{ fontSize: 13, color: 'var(--color-text-tertiary)', marginTop: 2 }}>{s.desc}</div>
              </div>
            </div>
            <MdArrowForward size={18} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
          </Link>
        ))}
      </div>

      <div style={{ marginTop: 'var(--space-xl)', background: 'linear-gradient(135deg,#0071e3 0%,#0055b3 100%)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-xl)', color: 'white' }}>
        <div style={{ fontSize: 16, fontWeight: 700 }}>Данные хранятся локально</div>
        <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginTop: 4 }}>
          Все изменения сохраняются в localStorage и мгновенно отражаются на сайте. Для продакшна подключите Firebase или Supabase.
        </div>
      </div>
    </div>
  )
}
