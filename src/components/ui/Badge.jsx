import styles from './Badge.module.css'

export default function Badge({ children, variant = 'default', size = 'sm' }) {
  return (
    <span className={`${styles.badge} ${styles[`badge_${variant}`]} ${styles[`badge_${size}`]}`}>
      {children}
    </span>
  )
}
