import { useState } from 'react'
import { MdAdd, MdEdit, MdDelete, MdClose } from 'react-icons/md'
import { useApp } from '../../context/AppContext'
import Button from '../../components/ui/Button'
import styles from './Admin.module.css'

const EMPTY = { name: '', slug: '', description: '', price: '', duration: '', icon: 'MdBuild', visible: true }
const ICONS = ['MdPhoneAndroid','MdBatteryChargingFull','MdCameraAlt','MdCable','MdWater','MdBuild','MdSearch','MdMemory','MdScreenRotation','MdSystemUpdate']

export default function AdminServices() {
  const { data, addItem, updateItem, deleteItem } = useApp()
  const [modal, setModal] = useState(null)
  const [current, setCurrent] = useState(EMPTY)

  const openAdd = () => { setCurrent(EMPTY); setModal('add') }
  const openEdit = (s) => { setCurrent({ ...s }); setModal('edit') }
  const closeModal = () => { setModal(null); setCurrent(EMPTY) }

  const handleSave = () => {
    if (!current.name || !current.price) return
    const item = {
      ...current,
      slug: current.slug || current.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      price: Number(current.price),
    }
    if (modal === 'add') addItem('services', item)
    else updateItem('services', current.id, item)
    closeModal()
  }

  const handleDelete = (id) => { if (window.confirm('Удалить услугу?')) deleteItem('services', id) }
  const toggleVisible = (s) => updateItem('services', s.id, { visible: !s.visible })
  const update = (k, v) => setCurrent(prev => ({ ...prev, [k]: v }))

  return (
    <div className={styles.adminPage}>
      <div className={styles.adminHeader}>
        <div>
          <h1 className={styles.adminTitle}>Услуги</h1>
          <p className={styles.adminSubtitle}>{data.services.length} услуг в каталоге</p>
        </div>
        <Button variant="primary" size="md" icon={<MdAdd size={18} />} onClick={openAdd}>Добавить услугу</Button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Название</th>
              <th>Описание</th>
              <th>Цена от</th>
              <th>Срок</th>
              <th>Видимость</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {data.services.map(s => (
              <tr key={s.id}>
                <td style={{ fontWeight: 600 }}>{s.name}</td>
                <td style={{ color: 'var(--color-text-secondary)', maxWidth: 260 }}>{s.description}</td>
                <td style={{ fontWeight: 700, color: 'var(--color-accent)' }}>{Number(s.price).toLocaleString('ru-RU')} ₽</td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{s.duration}</td>
                <td>
                  <label className={styles.toggle}>
                    <input type="checkbox" checked={s.visible} onChange={() => toggleVisible(s)} />
                    <span className={styles.toggleSlider} />
                  </label>
                </td>
                <td>
                  <div className={styles.rowActions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(s)}><MdEdit size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(s.id)}><MdDelete size={16} /></button>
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
              <div className={styles.modalTitle}>{modal === 'add' ? 'Новая услуга' : 'Редактировать услугу'}</div>
              <button className={styles.modalCloseBtn} onClick={closeModal}><MdClose size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.field}>
                <label className={styles.label}>Название *</label>
                <input value={current.name} onChange={e => update('name', e.target.value)} className={styles.input} placeholder="Замена экрана" />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Описание</label>
                <textarea value={current.description} onChange={e => update('description', e.target.value)} className={styles.textarea} rows={2} />
              </div>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label}>Цена от (₽) *</label>
                  <input type="number" value={current.price} onChange={e => update('price', e.target.value)} className={styles.input} placeholder="1500" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Срок выполнения</label>
                  <input value={current.duration} onChange={e => update('duration', e.target.value)} className={styles.input} placeholder="30–60 мин" />
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Иконка</label>
                <select value={current.icon} onChange={e => update('icon', e.target.value)} className={styles.select}>
                  {ICONS.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <label className={styles.toggle}>
                  <input type="checkbox" checked={current.visible} onChange={e => update('visible', e.target.checked)} />
                  <span className={styles.toggleSlider} />
                </label>
                <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Показывать на сайте</span>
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
