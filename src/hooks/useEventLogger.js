import { useState, useCallback } from 'react'
import { MAX_EVENT_LOGS } from '../constants'
import { generateId, getTimestamp } from '../utils/helpers'

/**
 * Hook personalizado para gestionar la bitácora de eventos sintéticos.
 *
 * Encapsula el array de logs, la función para añadir entradas y la de limpiar.
 * Mantiene un máximo de `MAX_EVENT_LOGS` entradas (FIFO).
 *
 * @returns {{ eventLogs, logSyntheticEvent, clearEventLogs }}
 */
export function useEventLogger() {
  const [eventLogs, setEventLogs] = useState([])

  const logSyntheticEvent = useCallback((eventType, targetName, extraInfo = '') => {
    const log = {
      id: generateId(),
      timestamp: getTimestamp(),
      eventType,
      targetName,
      extraInfo,
    }

    setEventLogs(prev => {
      const next = [...prev, log]
      return next.length > MAX_EVENT_LOGS ? next.slice(-MAX_EVENT_LOGS) : next
    })
  }, [])

  const clearEventLogs = useCallback(() => {
    setEventLogs([])
  }, [])

  return { eventLogs, logSyntheticEvent, clearEventLogs }
}
