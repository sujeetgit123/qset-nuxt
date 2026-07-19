/**
 * Toast messages — replaces Angular's AlertService.
 * useState() is Nuxt's SSR-safe global reactive state (shared across
 * components without a store library).
 */
export const useAlert = () => {
  const message = useState<string | null>('alert-message', () => null)

  const display = (msg: string, duration = 3500) => {
    message.value = msg
    if (import.meta.client) {
      setTimeout(() => {
        // only clear if another alert hasn't replaced this one
        if (message.value === msg) message.value = null
      }, duration)
    }
  }

  const clear = () => (message.value = null)

  return { message, display, clear }
}
