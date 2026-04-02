import { useState } from 'react'
import { MdAdd, MdEdit, MdDelete, MdClose, MdSearch } from 'react-icons/md'
import { useApp } from '../../context/AppContext'
import Button from '../../components/ui/Button'
import styles from './Admin.module.css'

const EMPTY = { name: '', slug: '', brand: '', model: '', condition: 'б/у', storage: '128 ГБ', color: '', price: '', oldPrice: '', image: '', category: 'iphone', description: '', visible: true }

export default function AdminProducts() {
  const { data, addItem, updateItem, deleteItem } = useApp()
  const [modal, setModal] = useState(null) // null | 'add' | 'edit'
  const [current, setCurrent] = useState(EMPTY)
  const [search, setSearch] = useState('')

  const products = data.products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.brand.toLowerCase().includes(search.toLowerCase())
  )

  const openAdd = () => { setCurrent(EMPTY); setModal('add') }
  const openEdit = (p) => { setCurrent({ ...p }); setModal('edit') }
  const closeModal = () => { setModal(null); setCurrent(EMPTY) }

  const handleSave = () => {
    if (!current.name || !current.price) return
    const item = {
      ...current,
      slug: current.slug || current.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
      price: Number(current.price),
      oldPrice: current.oldPrice ? Number(current.oldPrice) : null,
    }
    if (modal === 'add') addItem('products', item)
    else updateItem('products', current.id, item)
    closeModal()
  }

  const handleDelete = (id) => {
    if (window.confirm('Удалить товар?')) deleteItem('products', id)
  }

  const toggleVisible = (p) => updateItem('products', p.id, { visible: !p.visible })

  const update = (k, v) => setCurrent(prev => ({ ...prev, [k]: v }))

  return (
    <div className={styles.adminPage}>
      <div className={styles.adminHeader}>
        <div>
          <h1 className={styles.adminTitle}>Товары</h1>
          <p className={styles.adminSubtitle}>{data.products.length} позиций в магазине</p>
        </div>
        <Button variant="primary" size="md" icon={<MdAdd size={18} />} onClick={openAdd}>
          Добавить товар
        </Button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'white', border: '1px solid var(--color-border-strong)', borderRadius: 'var(--radius-full)', padding: '0 16px', marginBottom: 'var(--space-lg)', width: 320 }}>
        <MdSearch size={16} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
        <input
          type="text"
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Поиск товаров..."
          style={{ flex: 1, height: 40, border: 'none', background: 'none', fontSize: 14, color: 'var(--color-text-primary)', outline: 'none' }}
        />
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Фото</th>
              <th>Название</th>
              <th>Бренд</th>
              <th>Состояние</th>
              <th>Цена</th>
              <th>Видимость</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td><img src={p.image} alt={p.name} className={styles.thumb} /></td>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td style={{ color: 'var(--color-text-secondary)' }}>{p.brand}</td>
                <td>
                  <span style={{
                    fontSize: 12, fontWeight: 700, padding: '3px 8px', borderRadius: 'var(--radius-full)',
                    background: p.condition === 'новый' ? 'rgba(52,199,89,0.12)' : p.condition === 'восстановленный' ? 'rgba(0,113,227,0.1)' : 'rgba(255,159,10,0.12)',
                    color: p.condition === 'новый' ? 'var(--color-success)' : p.condition === 'восстановленный' ? 'var(--color-accent)' : 'var(--color-warning)',
                  }}>{p.condition}</span>
                </td>
                <td style={{ fontWeight: 700 }}>{Number(p.price).toLocaleString('ru-RU')} ₽</td>
                <td>
                  <label className={styles.toggle}>
                    <input type="checkbox" checked={p.visible} onChange={() => toggleVisible(p)} />
                    <span className={styles.toggleSlider} />
                  </label>
                </td>
                <td>
                  <div className={styles.rowActions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(p)} title="Редактировать"><MdEdit size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => handleDelete(p.id)} title="Удалить"><MdDelete size={16} /></button>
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
              <div className={styles.modalTitle}>{modal === 'add' ? 'Добавить товар' : 'Редактировать товар'}</div>
              <button className={styles.modalCloseBtn} onClick={closeModal}><MdClose size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label}>Название *</label>
                  <input value={current.name} onChange={e => update('name', e.target.value)} className={styles.input} placeholder="iPhone 15 Pro" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Бренд</label>
                  <input value={current.brand} onChange={e => update('brand', e.target.value)} className={styles.input} placeholder="Apple" />
                </div>
              </div>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label}>Состояние</label>
                  <select value={current.condition} onChange={e => update('condition', e.target.value)} className={styles.select}>
                    <option value="новый">Новый</option>
                    <option value="б/у">Б/У</option>
                    <option value="восстановленный">Восстановленный</option>
                  </select>
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Категория</label>
                  <select value={current.category} onChange={e => update('category', e.target.value)} className={styles.select}>
                    {data.categories.map(c => <option key={c.id} value={c.slug}>{c.name}</option>)}
                  </select>
                </div>
              </div>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label}>Память</label>
                  <input value={current.storage} onChange={e => update('storage', e.target.value)} className={styles.input} placeholder="128 ГБ" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Цвет</label>
                  <input value={current.color} onChange={e => update('color', e.target.value)} className={styles.input} placeholder="Чёрный" />
                </div>
              </div>
              <div className={styles.row2}>
                <div className={styles.field}>
                  <label className={styles.label}>Цена (₽) *</label>
                  <input type="number" value={current.price} onChange={e => update('price', e.target.value)} className={styles.input} placeholder="50000" />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Старая цена (₽)</label>
                  <input type="number" value={current.oldPrice || ''} onChange={e => update('oldPrice', e.target.value)} className={styles.input} placeholder="60000" />
                </div>
              </div>
              <div className={styles.field}>
                <label className={styles.label}>URL фото</label>
                <input value={current.image} onChange={e => update('image', e.target.value)} className={styles.input} placeholder="https://..." />
              </div>
              {current.image && (
                <img src={current.image} alt="" style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, border: '1px solid var(--color-border)' }} />
              )}
              <div className={styles.field}>
                <label className={styles.label}>Описание</label>
                <textarea value={current.description} onChange={e => update('description', e.target.value)} className={styles.textarea} rows={3} placeholder="Опишите товар..." />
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
              <Button variant="primary" size="md" onClick={handleSave}>
                {modal === 'add' ? 'Добавить' : 'Сохранить'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
