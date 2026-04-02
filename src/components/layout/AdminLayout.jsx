import { Outlet, NavLink, Navigate, useNavigate } from 'react-router-dom'
import {
  MdDashboard, MdInventory, MdBuild, MdCategory,
  MdStar, MdQuestionAnswer, MdCampaign, MdContacts,
  MdLogout, MdStorefront, MdArrowBack
} from 'react-icons/md'
import styles from './AdminLayout.module.css'

const ADMIN_PASS = 'admin123'

function isAuthed() {
  return sessionStorage.getItem('phonefix_admin') === 'true'
}

const navItems = [
  { to: '/admin', label: 'Дашборд', icon: MdDashboard, end: true },
  { to: '/admin/products', label: 'Товары', icon: MdInventory },
  { to: '/admin/services', label: 'Услуги', icon: MdBuild },
  { to: '/admin/categories', label: 'Категории', icon: MdCategory },
  { to: '/admin/reviews', label: 'Отзывы', icon: MdStar },
  { to: '/admin/faq', label: 'FAQ', icon: MdQuestionAnswer },
  { to: '/admin/banners', label: 'Баннеры', icon: MdCampaign },
  { to: '/admin/contacts', label: 'Контакты', icon: MdContacts },
]

export default function AdminLayout() {
  const navigate = useNavigate()

  if (!isAuthed()) return <Navigate to="/admin/login" replace />

  const logout = () => {
    sessionStorage.removeItem('phonefix_admin')
    navigate('/admin/login')
  }

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarLogo}>
          <div className={styles.logoIcon}><MdStorefront size={16} /></div>
          <div>
            <div className={styles.logoTitle}>PhoneFix Pro</div>
            <div className={styles.logoSub}>Админ-панель</div>
          </div>
        </div>

        <nav className={styles.nav}>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.sidebarBottom}>
          <NavLink to="/" className={styles.siteLink}>
            <MdArrowBack size={16} /> На сайт
          </NavLink>
          <button onClick={logout} className={styles.logoutBtn}>
            <MdLogout size={16} /> Выйти
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
