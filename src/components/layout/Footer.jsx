import { Link } from 'react-router-dom'
import {
  MdPhone, MdEmail, MdLocationOn,
  MdStorefront
} from 'react-icons/md'
import { FaTelegram, FaWhatsapp, FaVk, FaInstagram } from 'react-icons/fa'
import { useApp } from '../../context/AppContext'
import styles from './Footer.module.css'

export default function Footer() {
  const { data } = useApp()
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <div className={styles.logoIcon}><MdStorefront size={18} /></div>
              <span>PhoneFix<span>Pro</span></span>
            </Link>
            <p className={styles.brandDesc}>
              Профессиональный сервис ремонта телефонов. Работаем с 2018 года. Более 5000 довольных клиентов.
            </p>
            <div className={styles.socials}>
              <a href={`https://t.me/${data.contacts.telegram}`} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label="Telegram">
                <FaTelegram size={18} />
              </a>
              <a href={`https://wa.me/${data.contacts.whatsapp}`} target="_blank" rel="noopener noreferrer" className={styles.social} aria-label="WhatsApp">
                <FaWhatsapp size={18} />
              </a>
              <a href="#" className={styles.social} aria-label="VK"><FaVk size={18} /></a>
              <a href="#" className={styles.social} aria-label="Instagram"><FaInstagram size={18} /></a>
            </div>
          </div>

          {/* Navigation */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Навигация</h4>
            <nav className={styles.colNav}>
              <Link to="/catalog">Каталог устройств</Link>
              <Link to="/services">Услуги ремонта</Link>
              <Link to="/shop">Магазин</Link>
              <Link to="/buyback">Выкуп телефонов</Link>
              <Link to="/about">О компании</Link>
              <Link to="/contacts">Контакты</Link>
            </nav>
          </div>

          {/* Services */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Популярные услуги</h4>
            <nav className={styles.colNav}>
              <Link to="/service/screen-replacement">Замена экрана</Link>
              <Link to="/service/battery-replacement">Замена аккумулятора</Link>
              <Link to="/service/water-damage">Ремонт после воды</Link>
              <Link to="/service/diagnostics">Диагностика</Link>
              <Link to="/service/board-repair">Пайка платы</Link>
              <Link to="/service/firmware">Перепрошивка</Link>
            </nav>
          </div>

          {/* Contacts */}
          <div className={styles.col}>
            <h4 className={styles.colTitle}>Контакты</h4>
            <div className={styles.contacts}>
              <a href={`tel:${data.contacts.phone}`} className={styles.contactItem}>
                <MdPhone size={16} />
                <span>{data.contacts.phone}</span>
              </a>
              <a href={`mailto:${data.contacts.email}`} className={styles.contactItem}>
                <MdEmail size={16} />
                <span>{data.contacts.email}</span>
              </a>
              <div className={styles.contactItem}>
                <MdLocationOn size={16} />
                <span>{data.contacts.address}</span>
              </div>
              <div className={styles.hours}>{data.contacts.hours}</div>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© {year} PhoneFix Pro. Все права защищены.</p>
          <div className={styles.bottomLinks}>
            <a href="#">Политика конфиденциальности</a>
            <a href="#">Пользовательское соглашение</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
