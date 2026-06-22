/**
 * Constantes globales de la aplicación HUSH Labs.
 *
 * Centralizar los valores mágicos aquí facilita el mantenimiento
 * y evita "magic numbers" distribuidos por los componentes.
 */

/** Cantidad máxima de logs que se conservan en la consola de eventos. */
export const MAX_EVENT_LOGS = 10

/** Duración en ms que un toast de notificación permanece visible. */
export const NOTIFICATION_DURATION_MS = 3500

/** Nombres de las pestañas de la SPA. */
export const TABS = {
  LAB: 'prototype',
  REPORT: 'report',
}

/** Valores iniciales del formulario de registro. */
export const INITIAL_FORM_STATE = {
  fullName: '',
  email: '',
  password: '',
  role: 'student',
  acceptTerms: false,
}

/** Estado inicial de errores del formulario. */
export const INITIAL_ERRORS = {
  fullName: false,
  email: false,
  password: false,
  acceptTerms: false,
}

/** Estado inicial de helpers visibles del formulario. */
export const INITIAL_HELPERS = {
  fullName: false,
  email: false,
  password: false,
}

/** Opciones del selector de rol universitario. */
export const ROLE_OPTIONS = [
  { value: 'student', label: 'Estudiante de Pregrado / Pregrado' },
  { value: 'postgraduate', label: 'Estudiante de Posgrado' },
  { value: 'professor', label: 'Docente / Investigador Científico' },
  { value: 'admin', label: 'Personal Administrativo' },
]
