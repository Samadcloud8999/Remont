import { useState } from 'react'
import { MdSave, MdPhone, MdEmail, MdLocationOn, MdAccessTime } from 'react-icons/md'
import { FaTelegram, FaWhatsapp } from 'react-icons/fa'
import { useApp } from '../../context/AppContext'
import Button from '../../components/ui/Button'
import styles from './Admin.module.css'

export default function AdminContacts() {
  const { data, updateSection } = useApp()
  const [contacts, setContacts] = useState({ ...data.contacts })
  const [hero, setHero] = useState({ ...data.hero })
  const [saved, setSaved] = useState(false)

  const updateContact = (k, v) => setContacts(prev => ({ ...prev, [k]: v }))
  const updateHero = (k, v) => setHero(prev => ({ ...prev, [k]: v }))

  const handleSave = () => {
    updateSection('contacts', contacts)
    updateSection('hero', hero)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const fieldStyle = {
    padding: '10px 14px',
    background: 'var(--color-bg)',
    border: '1px solid var(--color-border-strong)',
    borderRadius: 'var(--radius-md)',
    fontSize: 14,
    color: 'var(--color-text-primary)',
    width: '100%',
    fontFamily: 'inherit',
    transition: 'all 0.15s',
    outline: 'none',
  }

  const labelStyle = {
    fontSize: 12,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: 'var(--color-text-tertiary)',
    marginBottom: 6,
    display: 'block',
  }

  const cardStyle = {
    background: 'white',
    border: '1px solid var(--color-border)',
    borderRadius: 'var(--radius-xl)',
    padding: 'var(--space-xl)',
    marginBottom: 'var(--space-lg)',
  }

  return (
    <div className={styles.adminPage}>
      <div className={styles.adminHeader}>
        <div>
          <h1 className={styles.adminTitle}>Контакты и Hero</h1>
          <p className={styles.adminSubtitle}>Редактирование контактной информации и главного экрана</p>
        </div>
        <Button variant="primary" size="md" icon={<MdSave size={18} />} onClick={handleSave}>
          {saved ? 'Сохранено!' : 'Сохранить всё'}
        </Button>
      </div>

      {/* Hero block */}
      <div style={cardStyle}>
        <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 'var(--space-lg)', color: 'var(--color-text-primary)' }}>Hero-блок главной страницы</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-md)' }}>
          <div>
            <label style={labelStyle}>Заголовок (используйте \n для переноса строки)</label>
            <textarea
              value={hero.title}
              onChange={e => updateHero('title', e.target.value)}
              style={{ ...fieldStyle, resize: 'vertical' }}
              rows={2}
            />
          </div>
          <div>
            <label style={labelStyle}>Подзаголовок</label>
            <textarea
              value={hero.subtitle}
              onChange={e => updateHero('subtitle', e.target.value)}
              style={{ ...fieldStyle, resize: 'vertical' }}
              rows={2}
            />
          </div>
          <div>
            <label style={labelStyle}>Бейдж (значок над заголовком)</label>
            <input
              value={hero.badge}
              onChange={e => updateHero('badge', e.target.value)}
              style={fieldStyle}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <label style={{ position: 'relative', width: 40, height: 22, display: 'inline-block' }}>
              <input type="checkbox" checked={hero.visible} onChange={e => updateHero('visible', e.target.checked)} style={{ display: 'none' }} id="heroToggle" />
              <span className={styles.toggle}>
                <input type="checkbox" checked={hero.visible} onChange={e => updateHero('visible', e.target.checked)} />
                <span className={styles.toggleSlider} />
              </span>
            </label>
            <label className={styles.toggle}>
              <input type="checkbox" checked={hero.visible} onChange={e => updateHero('visible', e.target.checked)} />
              <span className={styles.toggleSlider} />
            </label>
            <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Hero-блок активен</span>
          </div>
        </div>
      </div>

      {/* Contacts */}
      <div style={cardStyle}>
        <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 'var(--space-lg)', color: 'var(--color-text-primary)' }}>Контактная информация</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-md)' }}>
          {[
            { key: 'phone', label: 'Телефон', icon: <MdPhone size={16} />, placeholder: '+7 (495) 123-45-67' },
            { key: 'email', label: 'Email', icon: <MdEmail size={16} />, placeholder: 'info@phonefix.pro' },
            { key: 'whatsapp', label: 'WhatsApp (номер)', icon: <FaWhatsapp size={14} />, placeholder: '79151234567' },
            { key: 'telegram', label: 'Telegram (username)', icon: <FaTelegram size={14} />, placeholder: 'phonefix_pro' },
            { key: 'hours', label: 'Часы работы', icon: <MdAccessTime size={16} />, placeholder: 'Пн–Вс: 9:00–21:00' },
          ].map(f => (
            <div key={f.key}>
              <label style={labelStyle}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ color: 'var(--color-accent)' }}>{f.icon}</span> {f.label}
                </span>
              </label>
              <input
                value={contacts[f.key] || ''}
                onChange={e => updateContact(f.key, e.target.value)}
                placeholder={f.placeholder}
                style={fieldStyle}
              />
            </div>
          ))}
          <div style={{ gridColumn: '1/-1' }}>
            <label style={labelStyle}><span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><MdLocationOn size={16} style={{ color: 'var(--color-accent)' }} /> Адрес</span></label>
            <input
              value={contacts.address || ''}
              onChange={e => updateContact('address', e.target.value)}
              placeholder="г. Москва, ул. Тверская, 15"
              style={fieldStyle}
            />
          </div>
        </div>
      </div>

      {saved && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24,
          background: 'var(--color-success)', color: 'white',
          padding: '12px 24px', borderRadius: 'var(--radius-full)',
          fontSize: 14, fontWeight: 700, boxShadow: 'var(--shadow-lg)',
          zIndex: 9999,
        }}>
          Изменения сохранены и применены на сайте
        </div>
      )}
    </div>
  )
}
