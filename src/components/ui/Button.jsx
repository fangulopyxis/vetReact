import styles from './Button.module.css'
import { clsx } from '../../shared/utils/clsx'

export const Button = ({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  children,
  ...rest
}) => {
  const classes = clsx(
    styles.button,
    styles[`variant-${variant}`],
    styles[`size-${size}`],
    { [styles.disabled]: disabled },
    className,
  )
  return (
    <Component className={classes} disabled={disabled} {...rest}>
      {children}
    </Component>
  )
}

export default Button
