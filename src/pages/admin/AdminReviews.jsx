import { useState } from 'react'
import { MdAdd, MdEdit, MdDelete, MdClose, MdStar } from 'react-icons/md'
import { useApp } from '../../context/AppContext'
import Button from '../../components/ui/Button'
import styles from './Admin.module.css'

const EMPTY = { name: '', text: '', rating: 5, date: '', avatar: '', visible: true }

export default function AdminReviews() {
  const { data, addItem, updateItem, deleteItem } = useApp()
  const [modal, setModal] = useState(null)
  const [current, setCurrent] = useState(EMPTY)

  const openAdd = () => { setCurrent({ ...EMPTY, date: new Date().toLocaleDateString('ru-RU') }); setModal('add') }
  const openEdit = (r) => { setCurrent({ ...r }); setModal('edit') }
  const closeModal = () => { setModal(null); setCurrent(EMPTY) }
  const update = (k, v) => setCurrent(prev => ({ ...prev, [k]: v }))

  const handleSave = () => {
    if (!current.name || !current.text) return
    if (modal === 'add') addItem('reviews', { ...current, rating: Number(current.rating) })
    else updateItem('reviews', current.id, { ...current, rating: Number(current.rating) })
    closeModal()
  }

  return (
    <div className={styles.adminPage}>
      <div className={styles.adminHeader}>
        <div>
          <h1 className={styles.adminTitle}>Отзывы</h1>
          <p className={styles.adminSubtitle}>{data.reviews.length} отзывов</p>
        </div>
        <Button variant="primary" size="md" icon={<MdAdd size={18} />} onClick={openAdd}>Добавить отзыв</Button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr><th>Автор</th><th>Текст</th><th>Рейтинг</th><th>Дата</th><th>Видимость</th><th>Действия</th></tr>
          </thead>
          <tbody>
            {data.reviews.map(r => (
              <tr key={r.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <img src={r.avatar} alt={r.name} style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }} />
                    <span style={{ fontWeight: 600 }}>{r.name}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--color-text-secondary)', maxWidth: 300, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.text}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#ff9f0a' }}>
                    {Array.from({ length: r.rating }).map((_, i) => <MdStar key={i} size={14} />)}
                    <span style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginLeft: 4 }}>{r.rating}</span>
                  </div>
                </td>
                <td style={{ color: 'var(--color-text-tertiary)' }}>{r.date}</td>
                <td>
                  <label className={styles.toggle}>
                    <input type="checkbox" checked={r.visible} onChange={() => updateItem('reviews', r.id, { visible: !r.visible })} />
                    <span className={styles.toggleSlider} />
                  </label>
                </td>
                <td>
                  <div className={styles.rowActions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(r)}><MdEdit size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => { if (window.confirm('Удалить?')) deleteItem('reviews', r.id) }}><MdDelete size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal && (
        <div className={styles.overlay} onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className={styles.modal}>
            <div className={styles.modalHeader}>
              <div className={styles.modalTitle}>{modal === 'add' ? 'Новый отзыв' : 'Редактировать отзыв'}</div>
              <button className={styles.modalCloseBtn} onClick={closeModal}><MdClose size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label}>Имя *</label>
                  <input value={current.name} onChange={e => update('name', e.target.value)} className={styles.input} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Рейтинг</label>
                  <select value={current.rating} onChange={e => update('rating', e.target.value)} className={styles.select}>
                    {[5,4,3,2,1].map(n => <option key={n} value={n}>{n} звёзд</option>)}
                  </select>
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Текст отзыва *</label>
                <textarea value={current.text} onChange={e => update('text', e.target.value)} className={styles.textarea} rows={3} />
              </div>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label}>Дата</label>
                  <input value={current.date} onChange={e => update('date', e.target.value)} className={styles.input} placeholder="01.01.2025" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>URL аватара</label>
                  <input value={current.avatar} onChange={e => update('avatar', e.target.value)} className={styles.input} placeholder="https://..." />
                </div>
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
