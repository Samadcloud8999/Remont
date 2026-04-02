import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination, Navigation, EffectCoverflow } from 'swiper/modules'
import {
  MdArrowForward, MdVerified, MdBolt, MdStar,
  MdPhoneAndroid, MdBatteryChargingFull, MdCameraAlt,
  MdCable, MdWater, MdBuild, MdSearch, MdMemory,
  MdScreenRotation, MdSystemUpdate, MdShield,
  MdSpeed, MdHandshake, MdSupportAgent,
  MdChevronRight
} from 'react-icons/md'
import { FaTelegram, FaWhatsapp } from 'react-icons/fa'
import { useApp } from '../context/AppContext'
import Button from '../components/ui/Button'
import ProductCard from '../components/ui/ProductCard'
import StarRating from '../components/ui/StarRating'
import styles from './HomePage.module.css'

const serviceIconMap = {
  MdPhoneAndroid, MdBatteryChargingFull, MdCameraAlt,
  MdCable, MdWater, MdBuild, MdSearch, MdMemory,
  MdScreenRotation, MdSystemUpdate,
}

const advantages = [
  { icon: <MdShield size={28} />, title: 'Гарантия до 12 мес.', desc: 'На все виды ремонта и запчасти' },
  { icon: <MdSpeed size={28} />, title: 'Срочный ремонт', desc: 'Большинство работ за 30–60 минут' },
  { icon: <MdVerified size={28} />, title: 'Оригинальные запчасти', desc: 'Только сертифицированные компоненты' },
  { icon: <MdBolt size={28} />, title: 'Прозрачные цены', desc: 'Называем стоимость до начала работ' },
  { icon: <MdHandshake size={28} />, title: 'Опытные мастера', desc: 'Более 5 лет практики каждого специалиста' },
  { icon: <MdSupportAgent size={28} />, title: 'Поддержка 7 дней', desc: 'Работаем ежедневно без выходных' },
]

const buybackSteps = [
  { num: '01', title: 'Оставьте заявку', desc: 'Заполните форму или напишите нам в мессенджер' },
  { num: '02', title: 'Привезите устройство', desc: 'Диагностика и оценка — 15 минут' },
  { num: '03', title: 'Получите деньги', desc: 'Наличными или переводом на карту сразу' },
  { num: '04', title: 'Выберите новое', desc: 'Или используйте стоимость как скидку в нашем магазине' },
]

export default function HomePage() {
  const { data } = useApp()
  const visibleProducts = data.products.filter(p => p.visible).slice(0, 8)
  const visibleServices = data.services.filter(s => s.visible).slice(0, 6)
  const visibleCategories = data.categories.filter(c => c.visible).slice(0, 6)
  const visibleReviews = data.reviews.filter(r => r.visible)
  const visibleBanners = data.banners.filter(b => b.visible)
  const visibleFaq = data.faq.filter(f => f.visible)

  return (
    <div className={styles.page}>
      {/* HERO */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <div className={styles.heroBgGrad1} />
          <div className={styles.heroBgGrad2} />
          <div className={styles.heroBgGrid} />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <MdVerified size={14} />
              {data.hero.badge}
            </div>
            <h1 className={styles.heroTitle}>
              {data.hero.title.split('\n').map((line, i) => (
                <span key={i}>{line}<br /></span>
              ))}
            </h1>
            <p className={styles.heroSubtitle}>{data.hero.subtitle}</p>
            <div className={styles.heroActions}>
              <Button variant="primary" size="xl" to="/contacts" icon={<MdBolt size={18} />}>
                Оставить заявку
              </Button>
              <Button variant="secondary" size="xl" to="/shop" iconRight={<MdArrowForward size={18} />}>
                Смотреть каталог
              </Button>
              <Button variant="ghost" size="xl" to="/buyback">
                Оценить устройство
              </Button>
            </div>
            <div className={styles.heroMessengers}>
              <span className={styles.heroMessengersLabel}>Быстрый ответ:</span>
              <a href={`https://wa.me/${data.contacts.whatsapp}`} className={styles.messengerBtn} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp size={16} /> WhatsApp
              </a>
              <a href={`https://t.me/${data.contacts.telegram}`} className={styles.messengerBtn} target="_blank" rel="noopener noreferrer">
                <FaTelegram size={16} /> Telegram
              </a>
            </div>
          </div>

          <div className={styles.heroVisual}>
            <div className={styles.heroCard}>
              <div className={styles.heroCardImage}>
                <img
                  src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600&q=85"
                  alt="iPhone ремонт"
                />
              </div>
              <div className={styles.heroCardBadge}>
                <MdVerified size={14} color="var(--color-success)" />
                Гарантия качества
              </div>
              <div className={styles.heroFloatCard}>
                <div className={styles.heroFloatIcon}><MdBolt size={16} /></div>
                <div>
                  <div className={styles.heroFloatTitle}>Ремонт за 30 мин</div>
                  <div className={styles.heroFloatSub}>Замена экрана iPhone</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className={`section ${styles.categoriesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Каталог устройств</span>
            <h2 className="section-title">Ремонт и продажа по категориям</h2>
            <p className="section-subtitle">Работаем со всеми типами мобильных устройств — от iPhone до Linux-смартфонов</p>
          </div>
          <div className={styles.categoriesGrid}>
            {visibleCategories.map(cat => (
              <Link key={cat.id} to={`/category/${cat.slug}`} className={styles.categoryCard}>
                <div className={styles.categoryImage}>
                  <img src={cat.image} alt={cat.name} loading="lazy" />
                </div>
                <div className={styles.categoryBody}>
                  <h3 className={styles.categoryName}>{cat.name}</h3>
                  <p className={styles.categoryDesc}>{cat.desc || cat.description}</p>
                  <div className={styles.categoryFooter}>
                    <span className={styles.categoryCount}>{cat.count} позиций</span>
                    <span className={styles.categoryArrow}><MdChevronRight size={18} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
            <Button variant="secondary" size="lg" to="/catalog" iconRight={<MdArrowForward size={16} />}>
              Все категории
            </Button>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className={`section ${styles.servicesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Услуги</span>
            <h2 className="section-title">Ремонт любой сложности</h2>
            <p className="section-subtitle">Диагностика, замена комплектующих, восстановление после повреждений</p>
          </div>
          <div className={styles.servicesGrid}>
            {visibleServices.map(service => {
              const IconComp = serviceIconMap[service.icon] || MdBuild
              return (
                <Link key={service.id} to={`/service/${service.slug}`} className={styles.serviceCard}>
                  <div className={styles.serviceIcon}><IconComp size={24} /></div>
                  <h3 className={styles.serviceName}>{service.name}</h3>
                  <p className={styles.serviceDesc}>{service.description}</p>
                  <div className={styles.serviceFooter}>
                    <div className={styles.servicePrice}>от {service.price.toLocaleString('ru-RU')} ₽</div>
                    <div className={styles.serviceDuration}>{service.duration}</div>
                  </div>
                </Link>
              )
            })}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-2xl)' }}>
            <Button variant="primary" size="lg" to="/services" iconRight={<MdArrowForward size={16} />}>
              Все услуги и цены
            </Button>
          </div>
        </div>
      </section>

      {/* BANNERS CAROUSEL */}
      {visibleBanners.length > 0 && (
        <section className={`section ${styles.bannersSection}`}>
          <div className="container">
            <Swiper
              modules={[Autoplay, Pagination]}
              spaceBetween={16}
              slidesPerView={1}
              pagination={{ clickable: true, dynamicBullets: true }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
              className={styles.bannersSwiper}
            >
              {visibleBanners.map(banner => (
                <SwiperSlide key={banner.id}>
                  <Link to={banner.link} className={styles.bannerCard} style={{ '--banner-color': banner.color }}>
                    <div className={styles.bannerImg}>
                      <img src={banner.image} alt={banner.title} />
                    </div>
                    <div className={styles.bannerContent}>
                      <span className={styles.bannerBadge}>{banner.badge}</span>
                      <h3 className={styles.bannerTitle}>{banner.title}</h3>
                      <p className={styles.bannerSub}>{banner.subtitle}</p>
                      <span className={styles.bannerCta}>Подробнее <MdArrowForward size={14} /></span>
                    </div>
                  </Link>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>
      )}

      {/* SHOP */}
      <section className={`section ${styles.shopSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Магазин</span>
            <h2 className="section-title">Популярные модели</h2>
            <p className="section-subtitle">Проверенные устройства с гарантией — новые, б/у и восстановленные</p>
          </div>
          <Swiper
            modules={[Pagination, Navigation, Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            breakpoints={{
              480: { slidesPerView: 2 },
              768: { slidesPerView: 3 },
              1024: { slidesPerView: 4 },
            }}
            style={{ paddingBottom: 40 }}
          >
            {visibleProducts.map(product => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-lg)' }}>
            <Button variant="secondary" size="lg" to="/shop" iconRight={<MdArrowForward size={16} />}>
              Весь каталог товаров
            </Button>
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className={`section ${styles.advantagesSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Почему выбирают нас</span>
            <h2 className="section-title">Ваша техника в надёжных руках</h2>
          </div>
          <div className={styles.advantagesGrid}>
            {advantages.map((adv, i) => (
              <div key={i} className={styles.advantageCard}>
                <div className={styles.advantageIcon}>{adv.icon}</div>
                <h3 className={styles.advantageTitle}>{adv.title}</h3>
                <p className={styles.advantageDesc}>{adv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUYBACK */}
      <section className={`section ${styles.buybackSection}`}>
        <div className="container">
          <div className={styles.buybackInner}>
            <div className={styles.buybackContent}>
              <span className="section-eyebrow">Выкуп устройств</span>
              <h2 className={`section-title ${styles.buybackTitle}`}>Продайте телефон\nвыгодно и быстро</h2>
              <p className={styles.buybackDesc}>
                Принимаем iPhone и Android в любом состоянии. Оценка за 15 минут, деньги сразу.
              </p>
              <div className={styles.buybackSteps}>
                {buybackSteps.map((step, i) => (
                  <div key={i} className={styles.buybackStep}>
                    <div className={styles.buybackStepNum}>{step.num}</div>
                    <div>
                      <div className={styles.buybackStepTitle}>{step.title}</div>
                      <div className={styles.buybackStepDesc}>{step.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="primary" size="lg" to="/buyback" icon={<MdArrowForward size={16} />}>
                Оценить устройство
              </Button>
            </div>
            <div className={styles.buybackVisual}>
              <img
                src="https://images.unsplash.com/photo-1556656793-08538906a9f8?w=700&q=80"
                alt="Выкуп телефонов"
                className={styles.buybackImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className={`section ${styles.reviewsSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Отзывы</span>
            <h2 className="section-title">Нас рекомендуют</h2>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 8 }}>
              <StarRating rating={5} size={20} />
              <span style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>4.9</span>
              <span style={{ color: 'var(--color-text-tertiary)', fontSize: 14 }}>из 5 — на основе 200+ отзывов</span>
            </div>
          </div>
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1}
            pagination={{ clickable: true }}
            autoplay={{ delay: 4500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
            style={{ paddingBottom: 40 }}
          >
            {visibleReviews.map(review => (
              <SwiperSlide key={review.id}>
                <div className={styles.reviewCard}>
                  <div className={styles.reviewHeader}>
                    <img src={review.avatar} alt={review.name} className={styles.reviewAvatar} />
                    <div>
                      <div className={styles.reviewName}>{review.name}</div>
                      <div className={styles.reviewDate}>{review.date}</div>
                    </div>
                    <StarRating rating={review.rating} size={14} />
                  </div>
                  <p className={styles.reviewText}>{review.text}</p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>

      {/* FAQ */}
      <section className={`section ${styles.faqSection}`}>
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">FAQ</span>
            <h2 className="section-title">Часто задаваемые вопросы</h2>
          </div>
          <div className={styles.faqList}>
            {visibleFaq.map(item => (
              <FaqItem key={item.id} question={item.question} answer={item.answer} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <div className={styles.ctaInner}>
            <div className={styles.ctaContent}>
              <h2 className={styles.ctaTitle}>Готовы помочь прямо сейчас</h2>
              <p className={styles.ctaSub}>Позвоните или напишите — ответим за 5 минут</p>
            </div>
            <div className={styles.ctaActions}>
              <Button variant="primary" size="lg" href={`tel:${data.contacts.phone}`}>
                Позвонить
              </Button>
              <a href={`https://wa.me/${data.contacts.whatsapp}`} className={styles.ctaWa} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp size={18} /> WhatsApp
              </a>
              <a href={`https://t.me/${data.contacts.telegram}`} className={styles.ctaTg} target="_blank" rel="noopener noreferrer">
                <FaTelegram size={18} /> Telegram
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function FaqItem({ question, answer }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`${styles.faqItem} ${open ? styles.faqItemOpen : ''}`} onClick={() => setOpen(!open)}>
      <div className={styles.faqQuestion}>
        <span>{question}</span>
        <span className={styles.faqChevron}><MdChevronRight size={20} /></span>
      </div>
      {open && <div className={styles.faqAnswer}>{answer}</div>}
    </div>
  )
}

// import useState at top
import { useState } from 'react'
