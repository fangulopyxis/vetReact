import { Component } from 'react'
import styles from './ErrorBoundary.module.css'

const DefaultFallback = ({ error, onRetry }) => (
  <div className={styles.fallback}>
    <div className={styles.icon} aria-hidden="true">
      !
    </div>
    <h2 className={styles.heading}>Something went wrong</h2>
    <p className={styles.message}>
      {error?.message || 'An unexpected error occurred.'}
    </p>
    <button type="button" className={styles.retryButton} onClick={onRetry}>
      Try Again
    </button>
  </div>
)

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
    this.reset = this.reset.bind(this)
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('[ErrorBoundary]', error, info.componentStack)
    this.props.onError?.(error, info)
  }

  reset() {
    this.setState({ hasError: false, error: null })
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <DefaultFallback error={this.state.error} onRetry={this.reset} />
        )
      )
    }
    return this.props.children
  }
}

export default ErrorBoundary
