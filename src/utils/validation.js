/**
 * Utilidades de validación para el formulario de registro.
 *
 * Cada validador recibe un valor crudo y devuelve `true`
 * si el campo contiene un error (es decir, NO cumple la regla).
 */

/** Expresión regular RFC-compliant simplificada para correos. */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Valida que el nombre tenga al menos 3 caracteres.
 * Solo marca error si el usuario ya empezó a escribir.
 */
export function validateFullName(value) {
  const trimmed = typeof value === 'string' ? value.trim() : ''
  return trimmed.length > 0 && trimmed.length < 3
}

/**
 * Valida que el correo cumpla un formato básico.
 * Solo marca error si el usuario ya empezó a escribir.
 */
export function validateEmail(value) {
  const trimmed = typeof value === 'string' ? value.trim() : ''
  return trimmed.length > 0 && !EMAIL_REGEX.test(trimmed)
}

/**
 * Valida que la contraseña tenga al menos 8 caracteres.
 * Solo marca error si el usuario ya empezó a escribir.
 */
export function validatePassword(value) {
  const v = typeof value === 'string' ? value : ''
  return v.length > 0 && v.length < 8
}

/**
 * Ejecuta la validación completa del formulario antes del submit.
 * Devuelve un objeto de errores con las mismas claves que `formState`.
 */
export function validateAllFields(formState) {
  return {
    fullName: !formState.fullName.trim() || formState.fullName.trim().length < 3,
    email: !formState.email.trim() || !EMAIL_REGEX.test(formState.email.trim()),
    password: !formState.password || formState.password.length < 8,
    acceptTerms: !formState.acceptTerms,
  }
}

/**
 * Retorna `true` si algún error está presente en el objeto.
 */
export function hasErrors(errors) {
  return Object.values(errors).some(Boolean)
}
