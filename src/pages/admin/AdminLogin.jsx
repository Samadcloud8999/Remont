import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MdStorefront, MdLock, MdVisibility, MdVisibilityOff } from 'react-icons/md'
import styles from './AdminLogin.module.css'

const ADMIN_PASS = 'admin123'

export default function AdminLogin() {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    if (password === ADMIN_PASS) {
      sessionStorage.setItem('phonefix_admin', 'true')
      navigate('/admin')
    } else {
      setError('Неверный пароль')
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.logoWrap}>
          <div className={styles.logoIcon}><MdStorefront size={24} /></div>
          <div className={styles.logoTitle}>PhoneFix <span>Pro</span></div>
        </div>
        <h1 className={styles.title}>Вход в админ-панель</h1>
        <p className={styles.hint}>Пароль: <code>admin123</code></p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <div className={styles.inputWrap}>
              <MdLock size={18} className={styles.inputIcon} />
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                placeholder="Введите пароль"
                className={styles.input}
                required
              />
              <button type="button" className={styles.eyeBtn} onClick={() => setShow(!show)}>
                {show ? <MdVisibilityOff size={18} /> : <MdVisibility size={18} />}
              </button>
            </div>
            {error && <div className={styles.error}>{error}</div>}
          </div>
          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? 'Проверка...' : 'Войти'}
          </button>
        </form>
      </div>
    </div>
  )
}
