import { MdVerified, MdBolt, MdHandshake, MdStar } from 'react-icons/md'
import Button from '../components/ui/Button'
import styles from './AboutPage.module.css'

const team = [
  { name: 'Дмитрий Соколов', role: 'Старший мастер', exp: '8 лет', avatar: 'https://i.pravatar.cc/160?img=12' },
  { name: 'Анна Петрова', role: 'Специалист по Apple', exp: '5 лет', avatar: 'https://i.pravatar.cc/160?img=47' },
  { name: 'Игорь Волков', role: 'Инженер по пайке', exp: '6 лет', avatar: 'https://i.pravatar.cc/160?img=15' },
  { name: 'Мария Ким', role: 'Менеджер сервиса', exp: '4 года', avatar: 'https://i.pravatar.cc/160?img=5' },
]

const stats = [
  { value: '5000+', label: 'Ремонтов выполнено' },
  { value: '6 лет', label: 'На рынке' },
  { value: '98%', label: 'Довольных клиентов' },
  { value: '30 мин', label: 'Средний ремонт' },
]

const values = [
  { icon: <MdVerified size={28} />, title: 'Честность', desc: 'Называем цену до начала работ. Никаких скрытых платежей.' },
  { icon: <MdBolt size={28} />, title: 'Скорость', desc: 'Большинство ремонтов — в день обращения.' },
  { icon: <MdHandshake size={28} />, title: 'Гарантия', desc: 'Даём письменную гарантию на все виды работ и запчасти.' },
  { icon: <MdStar size={28} />, title: 'Качество', desc: 'Только оригинальные и сертифицированные компоненты.' },
]

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <span className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>О компании</span>
              <h1 className={styles.heroTitle}>PhoneFix Pro — сервис,<br />которому доверяют</h1>
              <p className={styles.heroDesc}>
                Мы открылись в 2018 году с одной целью — дать людям честный, быстрый и качественный ремонт телефонов по справедливым ценам. За 6 лет работы мы выполнили более 5000 ремонтов и стали одним из самых рейтинговых сервисов в городе.
              </p>
              <Button variant="primary" size="lg" to="/contacts">Связаться с нами</Button>
            </div>
            <div className={styles.heroImage}>
              <img src="https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=700&q=80" alt="Мастерская PhoneFix Pro" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.statsSection}>
        <div className="container">
          <div className={styles.statsGrid}>
            {stats.map((s, i) => (
              <div key={i} className={styles.statCard}>
                <div className={styles.statValue}>{s.value}</div>
                <div className={styles.statLabel}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Наши ценности</span>
            <h2 className="section-title">На чём строится наша работа</h2>
          </div>
          <div className={styles.valuesGrid}>
            {values.map((v, i) => (
              <div key={i} className={styles.valueCard}>
                <div className={styles.valueIcon}>{v.icon}</div>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={`section ${styles.teamSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Команда</span>
            <h2 className="section-title">Наши мастера</h2>
            <p className="section-subtitle">Каждый специалист прошёл обучение и имеет подтверждённый опыт работы</p>
          </div>
          <div className={styles.teamGrid}>
            {team.map((member, i) => (
              <div key={i} className={styles.teamCard}>
                <img src={member.avatar} alt={member.name} className={styles.teamAvatar} />
                <h3 className={styles.teamName}>{member.name}</h3>
                <p className={styles.teamRole}>{member.role}</p>
                <span className={styles.teamExp}>Опыт: {member.exp}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
