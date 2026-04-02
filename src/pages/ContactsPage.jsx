import { useState } from 'react'
import { MdPhone, MdEmail, MdLocationOn, MdAccessTime, MdSend, MdCheckCircle } from 'react-icons/md'
import { FaWhatsapp, FaTelegram, FaVk } from 'react-icons/fa'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import styles from './ContactsPage.module.css'

export default function ContactsPage() {
  const { data } = useApp()
  const { contacts } = data
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const [sent, setSent] = useState(false)

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }))
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.phone) return
    setSent(true)
  }

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      <section className={styles.hero}>
        <div className="container">
          <span className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>Контакты</span>
          <h1 className={styles.heroTitle}>Свяжитесь с нами</h1>
          <p className={styles.heroSub}>Ответим в течение 5 минут в рабочее время</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {/* Info */}
            <div className={styles.infoCol}>
              <div className={styles.contactItems}>
                <a href={`tel:${contacts.phone}`} className={styles.contactItem}>
                  <div className={styles.contactIcon}><MdPhone size={20} /></div>
                  <div>
                    <div className={styles.contactLabel}>Телефон</div>
                    <div className={styles.contactValue}>{contacts.phone}</div>
                  </div>
                </a>
                <a href={`mailto:${contacts.email}`} className={styles.contactItem}>
                  <div className={styles.contactIcon}><MdEmail size={20} /></div>
                  <div>
                    <div className={styles.contactLabel}>Email</div>
                    <div className={styles.contactValue}>{contacts.email}</div>
                  </div>
                </a>
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}><MdLocationOn size={20} /></div>
                  <div>
                    <div className={styles.contactLabel}>Адрес</div>
                    <div className={styles.contactValue}>{contacts.address}</div>
                  </div>
                </div>
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}><MdAccessTime size={20} /></div>
                  <div>
                    <div className={styles.contactLabel}>Время работы</div>
                    <div className={styles.contactValue}>{contacts.hours}</div>
                  </div>
                </div>
              </div>

              <div className={styles.messengers}>
                <h4 className={styles.messengersTitle}>Написать нам</h4>
                <div className={styles.messengerBtns}>
                  <a href={`https://wa.me/${contacts.whatsapp}`} className={`${styles.messengerBtn} ${styles.wa}`} target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp size={18} /> WhatsApp
                  </a>
                  <a href={`https://t.me/${contacts.telegram}`} className={`${styles.messengerBtn} ${styles.tg}`} target="_blank" rel="noopener noreferrer">
                    <FaTelegram size={18} /> Telegram
                  </a>
                  <a href="#" className={`${styles.messengerBtn} ${styles.vk}`}>
                    <FaVk size={18} /> ВКонтакте
                  </a>
                </div>
              </div>

              {/* Map placeholder */}
              <div className={styles.mapPlaceholder}>
                <MdLocationOn size={32} />
                <span>Интерактивная карта</span>
                <p>{contacts.address}</p>
              </div>
            </div>

            {/* Form */}
            <div className={styles.formCard}>
              {sent ? (
                <div className={styles.successState}>
                  <MdCheckCircle size={48} color="var(--color-success)" />
                  <h3>Заявка отправлена!</h3>
                  <p>Мы свяжемся с вами в ближайшее время.</p>
                  <button onClick={() => setSent(false)} className={styles.resetBtn}>
                    Отправить ещё раз
                  </button>
                </div>
              ) : (
                <>
                  <h2 className={styles.formTitle}>Обратная связь</h2>
                  <p className={styles.formSub}>Оставьте заявку и мы перезвоним</p>
                  <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.field}>
                      <label className={styles.label}>Ваше имя *</label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={e => update('name', e.target.value)}
                        placeholder="Иван Иванов"
                        className={styles.input}
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>Телефон *</label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={e => update('phone', e.target.value)}
                        placeholder="+7 (___) ___-__-__"
                        className={styles.input}
                        required
                      />
                    </div>
                    <div className={styles.field}>
                      <label className={styles.label}>Сообщение</label>
                      <textarea
                        value={form.message}
                        onChange={e => update('message', e.target.value)}
                        placeholder="Опишите ваш вопрос..."
                        className={styles.textarea}
                        rows={4}
                      />
                    </div>
                    <Button variant="primary" size="lg" fullWidth icon={<MdSend size={16} />}>
                      Отправить заявку
                    </Button>
                    <p className={styles.privacy}>
                      Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
