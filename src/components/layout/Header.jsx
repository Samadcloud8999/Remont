import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { MdMenu, MdClose, MdSearch, MdPhone, MdStorefront, MdAdminPanelSettings } from 'react-icons/md'
import { useApp } from '../../context/AppContext'
import styles from './Header.module.css'

const navLinks = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Устройства' },
  { to: '/services', label: 'Услуги' },
  { to: '/shop', label: 'Магазин' },
  { to: '/buyback', label: 'Выкуп' },
  { to: '/about', label: 'О нас' },
  { to: '/contacts', label: 'Контакты' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const searchRef = useRef(null)
  const navigate = useNavigate()
  const { data } = useApp()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (searchOpen && searchRef.current) {
      searchRef.current.focus()
    }
  }, [searchOpen])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
      setSearchOpen(false)
    }
  }

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        {/* Logo */}
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <MdStorefront size={20} />
          </div>
          <span className={styles.logoText}>PhoneFix<span className={styles.logoPro}>Pro</span></span>
        </Link>

        {/* Nav Desktop */}
        <nav className={styles.nav}>
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          {/* Search */}
          <div className={`${styles.searchWrapper} ${searchOpen ? styles.searchActive : ''}`}>
            {searchOpen ? (
              <form onSubmit={handleSearch} className={styles.searchForm}>
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Поиск товаров..."
                  className={styles.searchInput}
                />
                <button type="button" onClick={() => setSearchOpen(false)} className={styles.searchClose}>
                  <MdClose size={18} />
                </button>
              </form>
            ) : (
              <button className={styles.actionBtn} onClick={() => setSearchOpen(true)} aria-label="Поиск">
                <MdSearch size={20} />
              </button>
            )}
          </div>

          <Link to="/admin/login" className={`${styles.actionBtn} ${styles.adminBtn}`} title="Админ-панель">
            <MdAdminPanelSettings size={20} />
          </Link>

          <a href={`tel:${data.contacts.phone}`} className={`${styles.actionBtn} ${styles.phoneBtn}`}>
            <MdPhone size={18} />
            <span className={styles.phoneBtnText}>{data.contacts.phone}</span>
          </a>

          {/* Mobile menu */}
          <button
            className={`${styles.actionBtn} ${styles.menuBtn}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Меню"
          >
            {menuOpen ? <MdClose size={22} /> : <MdMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <nav className={styles.mobileNav}>
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `${styles.mobileNavLink} ${isActive ? styles.mobileNavLinkActive : ''}`
                }
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
          <a href={`tel:${data.contacts.phone}`} className={styles.mobilePhone}>
            <MdPhone size={16} />
            {data.contacts.phone}
          </a>
        </div>
      )}
    </header>
  )
}
