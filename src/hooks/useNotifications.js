import { useState, useCallback } from 'react'
import { NOTIFICATION_DURATION_MS } from '../constants'
import { generateId } from '../utils/helpers'

/**
 * Hook personalizado para gestionar las notificaciones flotantes (toasts).
 *
 * Cada notificación se auto-elimina pasado `NOTIFICATION_DURATION_MS`.
 *
 * @returns {{ notifications, triggerNotification }}
 */
export function useNotifications() {
  const [notifications, setNotifications] = useState([])

  const triggerNotification = useCallback((message) => {
    const id = generateId()
    setNotifications(prev => [...prev, { id, message }])

    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, NOTIFICATION_DURATION_MS)
  }, [])

  return { notifications, triggerNotification }
}
