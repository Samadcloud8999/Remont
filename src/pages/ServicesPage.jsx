import { Link } from 'react-router-dom'
import {
  MdPhoneAndroid, MdBatteryChargingFull, MdCameraAlt,
  MdCable, MdWater, MdBuild, MdSearch, MdMemory,
  MdScreenRotation, MdSystemUpdate, MdArrowForward, MdAccessTime
} from 'react-icons/md'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import styles from './ServicesPage.module.css'

const iconMap = {
  MdPhoneAndroid, MdBatteryChargingFull, MdCameraAlt,
  MdCable, MdWater, MdBuild, MdSearch, MdMemory,
  MdScreenRotation, MdSystemUpdate,
}

export default function ServicesPage() {
  const { data } = useApp()
  const services = data.services.filter(s => s.visible)

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      <section className={styles.hero}>
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>Услуги</span>
          <h1 className={styles.heroTitle}>Ремонт телефонов</h1>
          <p className={styles.heroSub}>Профессиональный сервис с гарантией. Называем цену до начала работ.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {services.map(service => {
              const IconComp = iconMap[service.icon] || MdBuild
              return (
                <div key={service.id} className={styles.card}>
                  <div className={styles.cardHeader}>
                    <div className={styles.cardIcon}><IconComp size={26} /></div>
                    <div className={styles.cardMeta}>
                      <div className={styles.cardPrice}>от {service.price.toLocaleString('ru-RU')} ₽</div>
                      <div className={styles.cardDuration}><MdAccessTime size={13} />{service.duration}</div>
                    </div>
                  </div>
                  <h3 className={styles.cardName}>{service.name}</h3>
                  <p className={styles.cardDesc}>{service.description}</p>
                  <Button variant="primary" size="sm" to={`/service/${service.slug}`} fullWidth iconRight={<MdArrowForward size={14} />}>
                    Заказать
                  </Button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className={styles.ctaBanner}>
        <div className="container">
          <h2 className={styles.ctaTitle}>Не нашли нужную услугу?</h2>
          <p className={styles.ctaSub}>Свяжитесь с нами — решим любую проблему с вашим устройством</p>
          <Button variant="dark" size="lg" to="/contacts">Написать нам</Button>
        </div>
      </section>
    </div>
  )
}
