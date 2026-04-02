// AdminCategories.jsx
import { useState } from 'react'
import { MdAdd, MdEdit, MdDelete, MdClose } from 'react-icons/md'
import { useApp } from '../../context/AppContext'
import Button from '../../components/ui/Button'
import styles from './Admin.module.css'

const EMPTY_CAT = { name: '', slug: '', description: '', image: '', count: 0, visible: true }

export default function AdminCategories() {
  const { data, addItem, updateItem, deleteItem } = useApp()
  const [modal, setModal] = useState(null)
  const [current, setCurrent] = useState(EMPTY_CAT)

  const openAdd = () => { setCurrent(EMPTY_CAT); setModal('add') }
  const openEdit = (c) => { setCurrent({ ...c }); setModal('edit') }
  const closeModal = () => { setModal(null); setCurrent(EMPTY_CAT) }
  const update = (k, v) => setCurrent(prev => ({ ...prev, [k]: v }))

  const handleSave = () => {
    if (!current.name) return
    const item = {
      ...current,
      slug: current.slug || current.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      count: Number(current.count) || 0,
    }
    if (modal === 'add') addItem('categories', item)
    else updateItem('categories', current.id, item)
    closeModal()
  }

  return (
    <div className={styles.adminPage}>
      <div className={styles.adminHeader}>
        <div>
          <h1 className={styles.adminTitle}>Категории</h1>
          <p className={styles.adminSubtitle}>{data.categories.length} категорий</p>
        </div>
        <Button variant="primary" size="md" icon={<MdAdd size={18} />} onClick={openAdd}>Добавить</Button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr><th>Фото</th><th>Название</th><th>Slug</th><th>Позиций</th><th>Видимость</th><th>Действия</th></tr>
          </thead>
          <tbody>
            {data.categories.map(cat => (
              <tr key={cat.id}>
                <td><img src={cat.image} alt={cat.name} className={styles.thumb} /></td>
                <td style={{ fontWeight: 600 }}>{cat.name}</td>
                <td style={{ color: 'var(--color-text-tertiary)', fontFamily: 'monospace', fontSize: 13 }}>{cat.slug}</td>
                <td>{cat.count}</td>
                <td>
                  <label className={styles.toggle}>
                    <input type="checkbox" checked={cat.visible} onChange={() => updateItem('categories', cat.id, { visible: !cat.visible })} />
                    <span className={styles.toggleSlider} />
                  </label>
                </td>
                <td>
                  <div className={styles.rowActions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(cat)}><MdEdit size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => { if (window.confirm('Удалить?')) deleteItem('categories', cat.id) }}><MdDelete size={16} /></button>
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
              <div className={styles.modalTitle}>{modal === 'add' ? 'Новая категория' : 'Редактировать'}</div>
              <button className={styles.modalCloseBtn} onClick={closeModal}><MdClose size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label}>Название *</label>
                  <input value={current.name} onChange={e => update('name', e.target.value)} className={styles.input} />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Кол-во позиций</label>
                  <input type="number" value={current.count} onChange={e => update('count', e.target.value)} className={styles.input} />
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Описание</label>
                <textarea value={current.description} onChange={e => update('description', e.target.value)} className={styles.textarea} rows={2} />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>URL изображения</label>
                <input value={current.image} onChange={e => update('image', e.target.value)} className={styles.input} placeholder="https://..." />
              </div>
              {current.image && <img src={current.image} alt="" style={{ width: 80, height: 50, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--color-border)' }} />}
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
