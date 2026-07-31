import styles from './Card.module.css'

export const Card = ({ children, className = '', ...rest }) => {
  return (
    <div className={`${styles.card} ${className}`} {...rest}>
      {children}
    </div>
  )
}

export default Card
