import { useState } from 'react'
import { MdCheckCircle, MdPhoneAndroid, MdArrowForward } from 'react-icons/md'
import { FaWhatsapp, FaTelegram } from 'react-icons/fa'
import Button from '../components/ui/Button'
import styles from './BuybackPage.module.css'

const BRANDS = ['Apple', 'Samsung', 'Xiaomi', 'Huawei', 'OnePlus', 'OPPO', 'Realme', 'Другой']
const CONDITIONS = [
  { value: 'perfect', label: 'Идеальное', desc: 'Без царапин, полный комплект' },
  { value: 'good', label: 'Хорошее', desc: 'Минимальные следы использования' },
  { value: 'fair', label: 'Среднее', desc: 'Царапины, потёртости' },
  { value: 'broken', label: 'Сломан', desc: 'Разбит экран, не включается' },
]
const STORAGE_OPTIONS = ['16 ГБ', '32 ГБ', '64 ГБ', '128 ГБ', '256 ГБ', '512 ГБ', '1 ТБ']

const steps = [
  { num: '01', title: 'Заполните форму', desc: 'Укажите модель, состояние и комплектацию вашего устройства онлайн или по телефону.' },
  { num: '02', title: 'Привезите устройство', desc: 'Диагностика занимает 15 минут. Окончательная цена после осмотра.' },
  { num: '03', title: 'Получите деньги', desc: 'Наличными или переводом на карту — сразу при передаче устройства.' },
  { num: '04', title: 'Выберите новый телефон', desc: 'Потратьте вырученные деньги на покупку в нашем магазине и получите дополнительную скидку.' },
]

export default function BuybackPage() {
  const [form, setForm] = useState({ brand: '', model: '', condition: '', storage: '', complete: '', description: '' })
  const [submitted, setSubmitted] = useState(false)

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.brand || !form.model || !form.condition) return
    setSubmitted(true)
  }

  return (
    <div style={{ paddingTop: 'var(--header-height)' }}>
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroInner}>
            <div className={styles.heroContent}>
              <span className="section-eyebrow" style={{ color: 'rgba(255,255,255,0.6)' }}>Выкуп устройств</span>
              <h1 className={styles.heroTitle}>Продайте телефон<br />за честную цену</h1>
              <p className={styles.heroSub}>Принимаем iPhone и Android в любом состоянии. Оценка за 15 минут, деньги сразу.</p>
              <div className={styles.heroBadges}>
                <div className={styles.heroBadge}><MdCheckCircle size={14} /> Честная оценка</div>
                <div className={styles.heroBadge}><MdCheckCircle size={14} /> Деньги сразу</div>
                <div className={styles.heroBadge}><MdCheckCircle size={14} /> Без торга</div>
              </div>
            </div>
            <div className={styles.heroImage}>
              <img src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=600&q=80" alt="Выкуп телефонов" />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.mainGrid}>
            {/* FORM */}
            <div className={styles.formCard}>
              {submitted ? (
                <div className={styles.successState}>
                  <div className={styles.successIcon}><MdCheckCircle size={40} /></div>
                  <h3 className={styles.successTitle}>Заявка отправлена!</h3>
                  <p className={styles.successDesc}>Мы свяжемся с вами в течение 15 минут для предварительной оценки.</p>
                  <div className={styles.successContacts}>
                    <a href="https://wa.me/79151234567" className={styles.successContact}>
                      <FaWhatsapp size={18} /> Написать в WhatsApp
                    </a>
                    <a href="https://t.me/phonefix_pro" className={styles.successContact}>
                      <FaTelegram size={18} /> Написать в Telegram
                    </a>
                  </div>
                  <button className={styles.resetBtn} onClick={() => setSubmitted(false)}>Оценить ещё одно устройство</button>
                </div>
              ) : (
                <>
                  <div className={styles.formHeader}>
                    <div className={styles.formIconWrap}><MdPhoneAndroid size={22} /></div>
                    <div>
                      <h2 className={styles.formTitle}>Оценить устройство</h2>
                      <p className={styles.formSub}>Заполните форму — мы рассчитаем стоимость</p>
                    </div>
                  </div>
                  <form onSubmit={handleSubmit} className={styles.form}>
                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Бренд *</label>
                      <div className={styles.chips}>
                        {BRANDS.map(b => (
                          <button
                            type="button"
                            key={b}
                            className={`${styles.chip} ${form.brand === b ? styles.chipActive : ''}`}
                            onClick={() => update('brand', b)}
                          >{b}</button>
                        ))}
                      </div>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Модель *</label>
                      <input
                        type="text"
                        value={form.model}
                        onChange={e => update('model', e.target.value)}
                        placeholder="Например: iPhone 13, Galaxy S22..."
                        className={styles.input}
                        required
                      />
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Состояние *</label>
                      <div className={styles.conditionGrid}>
                        {CONDITIONS.map(c => (
                          <button
                            type="button"
                            key={c.value}
                            className={`${styles.conditionCard} ${form.condition === c.value ? styles.conditionActive : ''}`}
                            onClick={() => update('condition', c.value)}
                          >
                            <span className={styles.conditionLabel}>{c.label}</span>
                            <span className={styles.conditionDesc}>{c.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className={styles.row}>
                      <div className={styles.fieldGroup}>
                        <label className={styles.label}>Память</label>
                        <select value={form.storage} onChange={e => update('storage', e.target.value)} className={styles.input}>
                          <option value="">Выберите...</option>
                          {STORAGE_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                      <div className={styles.fieldGroup}>
                        <label className={styles.label}>Комплект</label>
                        <select value={form.complete} onChange={e => update('complete', e.target.value)} className={styles.input}>
                          <option value="">Выберите...</option>
                          <option value="full">Полный</option>
                          <option value="box">С коробкой</option>
                          <option value="device_only">Только телефон</option>
                        </select>
                      </div>
                    </div>

                    <div className={styles.fieldGroup}>
                      <label className={styles.label}>Описание (дефекты, дополнения)</label>
                      <textarea
                        value={form.description}
                        onChange={e => update('description', e.target.value)}
                        placeholder="Опишите состояние подробнее..."
                        className={styles.textarea}
                        rows={3}
                      />
                    </div>

                    <Button
                      variant="primary"
                      size="lg"
                      fullWidth
                      iconRight={<MdArrowForward size={16} />}
                    >
                      Получить оценку
                    </Button>
                  </form>
                </>
              )}
            </div>

            {/* STEPS */}
            <div className={styles.stepsCol}>
              <h2 className={styles.stepsTitle}>Как проходит выкуп</h2>
              <div className={styles.steps}>
                {steps.map((step, i) => (
                  <div key={i} className={styles.step}>
                    <div className={styles.stepNum}>{step.num}</div>
                    <div className={styles.stepContent}>
                      <div className={styles.stepTitle}>{step.title}</div>
                      <div className={styles.stepDesc}>{step.desc}</div>
                    </div>
                    {i < steps.length - 1 && <div className={styles.stepLine} />}
                  </div>
                ))}
              </div>

              <div className={styles.contactCard}>
                <h4 className={styles.contactCardTitle}>Быстрая связь</h4>
                <p className={styles.contactCardSub}>Получите предварительную оценку прямо сейчас</p>
                <div className={styles.contactCardBtns}>
                  <a href="https://wa.me/79151234567" className={`${styles.contactBtn} ${styles.waBtn}`}>
                    <FaWhatsapp size={16} /> WhatsApp
                  </a>
                  <a href="https://t.me/phonefix_pro" className={`${styles.contactBtn} ${styles.tgBtn}`}>
                    <FaTelegram size={16} /> Telegram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
