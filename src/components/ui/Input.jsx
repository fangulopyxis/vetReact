import styles from './Input.module.css'
import { clsx } from '../../shared/utils/clsx'

export const Input = ({
  label,
  name,
  type = 'text',
  error = '',
  className = '',
  ...rest
}) => {
  const inputClasses = clsx(styles.input, { [styles.error]: error }, className)
  return (
    <div className={styles.field}>
      {label && (
        <label className={styles.label} htmlFor={name}>
          {label}
        </label>
      )}
      <input
        id={name}
        name={name}
        type={type}
        className={inputClasses}
        aria-invalid={!!error}
        aria-describedby={error ? `${name}-error` : undefined}
        {...rest}
      />
      {error && (
        <span className={styles.errorMessage} id={`${name}-error`}>
          {error}
        </span>
      )}
    </div>
  )
}

export default Input
