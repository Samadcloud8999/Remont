import { useState } from 'react'
import { MdAdd, MdEdit, MdDelete, MdClose } from 'react-icons/md'
import { useApp } from '../../context/AppContext'
import Button from '../../components/ui/Button'
import styles from './Admin.module.css'

const EMPTY = { title: '', subtitle: '', badge: '', color: '#0071e3', image: '', link: '/', visible: true }

export default function AdminBanners() {
  const { data, addItem, updateItem, deleteItem } = useApp()
  const [modal, setModal] = useState(null)
  const [current, setCurrent] = useState(EMPTY)

  const openAdd = () => { setCurrent(EMPTY); setModal('add') }
  const openEdit = (b) => { setCurrent({ ...b }); setModal('edit') }
  const closeModal = () => { setModal(null); setCurrent(EMPTY) }
  const update = (k, v) => setCurrent(prev => ({ ...prev, [k]: v }))

  const handleSave = () => {
    if (!current.title) return
    if (modal === 'add') addItem('banners', current)
    else updateItem('banners', current.id, current)
    closeModal()
  }

  return (
    <div className={styles.adminPage}>
      <div className={styles.adminHeader}>
        <div>
          <h1 className={styles.adminTitle}>Баннеры</h1>
          <p className={styles.adminSubtitle}>{data.banners.length} баннеров на главной</p>
        </div>
        <Button variant="primary" size="md" icon={<MdAdd size={18} />} onClick={openAdd}>Добавить баннер</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--space-md)', marginBottom: 'var(--space-xl)' }}>
        {data.banners.map(banner => (
          <div key={banner.id} style={{ background: 'white', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', overflow: 'hidden' }}>
            <div style={{ position: 'relative', aspectRatio: '16/9' }}>
              <img src={banner.image} alt={banner.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 16 }}>
                <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 700, padding: '2px 8px', background: banner.color, color: 'white', borderRadius: 99, marginBottom: 6, width: 'fit-content' }}>{banner.badge}</span>
                <div style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>{banner.title}</div>
              </div>
            </div>
            <div style={{ padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <label className={styles.toggle}>
                <input type="checkbox" checked={banner.visible} onChange={() => updateItem('banners', banner.id, { visible: !banner.visible })} />
                <span className={styles.toggleSlider} />
              </label>
              <div className={styles.rowActions}>
                <button className={styles.actionBtn} onClick={() => openEdit(banner)}><MdEdit size={16} /></button>
                <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => { if (window.confirm('Удалить?')) deleteItem('banners', banner.id) }}><MdDelete size={16} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div className={styles.overlay} onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <div className={styles.modalTitle}>{modal === 'add' ? 'Новый баннер' : 'Редактировать баннер'}</div>
              <button className={styles.modalCloseBtn} onClick={closeModal}><MdClose size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.field}>
                <label className={styles.label}>Заголовок *</label>
                <input value={current.title} onChange={e => update('title', e.target.value)} className={styles.input} />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Подзаголовок</label>
                <input value={current.subtitle} onChange={e => update('subtitle', e.target.value)} className={styles.input} />
              </div>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label}>Бейдж</label>
                  <input value={current.badge} onChange={e => update('badge', e.target.value)} className={styles.input} placeholder="Акция" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Цвет бейджа</label>
                  <input type="color" value={current.color} onChange={e => update('color', e.target.value)} className={styles.input} style={{ height: 42, padding: 4, cursor: 'pointer' }} />
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>URL изображения</label>
                <input value={current.image} onChange={e => update('image', e.target.value)} className={styles.input} placeholder="https://..." />
              </div>
              {current.image && <img src={current.image} alt="" style={{ width: '100%', maxHeight: 120, objectFit: 'cover', borderRadius: 8 }} />}
              <div className={styles.field}>
                <label className={styles.label}>Ссылка</label>
                <input value={current.link} onChange={e => update('link', e.target.value)} className={styles.input} placeholder="/shop" />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <label className={styles.toggle}>
                  <input type="checkbox" checked={current.visible} onChange={e => update('visible', e.target.checked)} />
                  <span className={styles.toggleSlider} />
                </label>
                <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Показывать</span>
              </div>
            </div>
            <div className={styles.modalFooter}>
              <Button variant="secondary" size="md" onClick={closeModal}>Отмена</Button>
              <Button variant="primary" size="md" onClick={handleSave}>{modal === 'add' ? 'Добавить' : 'Сохранить'}</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
