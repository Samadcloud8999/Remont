import { useState } from 'react'
import { MdAdd, MdEdit, MdDelete, MdClose } from 'react-icons/md'
import { useApp } from '../../context/AppContext'
import Button from '../../components/ui/Button'
import styles from './Admin.module.css'

const EMPTY = { question: '', answer: '', visible: true }

export default function AdminFaq() {
  const { data, addItem, updateItem, deleteItem } = useApp()
  const [modal, setModal] = useState(null)
  const [current, setCurrent] = useState(EMPTY)

  const openAdd = () => { setCurrent(EMPTY); setModal('add') }
  const openEdit = (item) => { setCurrent({ ...item }); setModal('edit') }
  const closeModal = () => { setModal(null); setCurrent(EMPTY) }
  const update = (k, v) => setCurrent(prev => ({ ...prev, [k]: v }))

  const handleSave = () => {
    if (!current.question || !current.answer) return
    if (modal === 'add') addItem('faq', current)
    else updateItem('faq', current.id, current)
    closeModal()
  }

  return (
    <div className={styles.adminPage}>
      <div className={styles.adminHeader}>
        <div>
          <h1 className={styles.adminTitle}>FAQ</h1>
          <p className={styles.adminSubtitle}>{data.faq.length} вопросов</p>
        </div>
        <Button variant="primary" size="md" icon={<MdAdd size={18} />} onClick={openAdd}>Добавить вопрос</Button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr><th>#</th><th>Вопрос</th><th>Ответ</th><th>Видимость</th><th>Действия</th></tr>
          </thead>
          <tbody>
            {data.faq.map((item, i) => (
              <tr key={item.id}>
                <td style={{ color: 'var(--color-text-tertiary)', fontSize: 13 }}>{i + 1}</td>
                <td style={{ fontWeight: 600, maxWidth: 240 }}>{item.question}</td>
                <td style={{ color: 'var(--color-text-secondary)', maxWidth: 320, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.answer}</td>
                <td>
                  <label className={styles.toggle}>
                    <input type="checkbox" checked={item.visible} onChange={() => updateItem('faq', item.id, { visible: !item.visible })} />
                    <span className={styles.toggleSlider} />
                  </label>
                </td>
                <td>
                  <div className={styles.rowActions}>
                    <button className={styles.actionBtn} onClick={() => openEdit(item)}><MdEdit size={16} /></button>
                    <button className={`${styles.actionBtn} ${styles.danger}`} onClick={() => { if (window.confirm('Удалить?')) deleteItem('faq', item.id) }}><MdDelete size={16} /></button>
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
              <div className={styles.modalTitle}>{modal === 'add' ? 'Новый вопрос' : 'Редактировать'}</div>
              <button className={styles.modalCloseBtn} onClick={closeModal}><MdClose size={18} /></button>
            </div>
            <div className={styles.modalBody}>
              <div className={styles.field}>
                <label className={styles.label}>Вопрос *</label>
                <input value={current.question} onChange={e => update('question', e.target.value)} className={styles.input} />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Ответ *</label>
                <textarea value={current.answer} onChange={e => update('answer', e.target.value)} className={styles.textarea} rows={4} />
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
