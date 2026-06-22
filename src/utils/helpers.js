/**
 * Generador de IDs únicos ligeros para logs y notificaciones.
 *
 * No pretende ser un UUID criptográfico; solo necesitamos
 * claves únicas para las listas de React.
 */
export function generateId() {
  return Math.random().toString(36).substring(2, 9)
}

/**
 * Devuelve un timestamp legible con milisegundos,
 * en formato "HH:MM:SS.mmm" (locale es-ES, 24h).
 */
export function getTimestamp() {
  const now = new Date()
  const time = now.toLocaleTimeString('es-ES', { hour12: false })
  const ms = String(now.getMilliseconds()).padStart(3, '0')
  return `${time}.${ms}`
}
