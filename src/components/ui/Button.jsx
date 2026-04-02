import { Link } from 'react-router-dom'
import styles from './Button.module.css'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  onClick,
  disabled,
  fullWidth,
  icon,
  iconRight,
  className = '',
  ...props
}) {
  const cls = [
    styles.btn,
    styles[`btn_${variant}`],
    styles[`btn_${size}`],
    fullWidth ? styles.fullWidth : '',
    className,
  ].filter(Boolean).join(' ')

  const content = (
    <>
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
      {iconRight && <span className={styles.iconRight}>{iconRight}</span>}
    </>
  )

  if (to) {
    return <Link to={to} className={cls} {...props}>{content}</Link>
  }
  if (href) {
    return <a href={href} className={cls} target="_blank" rel="noopener noreferrer" {...props}>{content}</a>
  }
  return (
    <button className={cls} onClick={onClick} disabled={disabled} {...props}>
      {content}
    </button>
  )
}
