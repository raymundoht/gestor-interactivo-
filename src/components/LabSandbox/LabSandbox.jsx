import { useState, useCallback, useRef } from 'react'
import {
  INITIAL_FORM_STATE,
  INITIAL_ERRORS,
  INITIAL_HELPERS,
  ROLE_OPTIONS,
} from '../../constants'
import {
  validateFullName,
  validateEmail,
  validatePassword,
  validateAllFields,
  hasErrors,
} from '../../utils/validation'
import './LabSandbox.css'

/**
 * Componente del Laboratorio Interactivo.
 *
 * Contiene el formulario de registro controlado, el sandbox de mouse
 * y la tarjeta de éxito post-envío. Todos los eventos sintéticos
 * de React se registran vía `logEvent`.
 */
function LabSandbox({ logEvent, triggerNotification }) {
  // ── Estado del Formulario Controlado (Single Source of Truth) ──
  const [formState, setFormState] = useState(INITIAL_FORM_STATE)
  const [errors, setErrors] = useState(INITIAL_ERRORS)
  const [helpers, setHelpers] = useState(INITIAL_HELPERS)
  const [focusedFields, setFocusedFields] = useState({})
  const [submitted, setSubmitted] = useState(false)

  // ── Mouse Sandbox State ──
  const [mouseInside, setMouseInside] = useState(false)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const sandboxRef = useRef(null)

  // ── Validación individual ──

  const validateField = (fieldName, value) => {
    setErrors(prev => {
      const next = { ...prev }
      if (fieldName === 'fullName') next.fullName = validateFullName(value)
      if (fieldName === 'email') next.email = validateEmail(value)
      if (fieldName === 'password') next.password = validatePassword(value)
      if (fieldName === 'acceptTerms') next.acceptTerms = !value
      return next
    })
  }

  // ── Field Handlers (React Synthetic Events) ──

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target
    const newValue = type === 'checkbox' ? checked : value

    setFormState(prev => ({ ...prev, [name]: newValue }))
    logEvent('onChange', name, `Estado reactivo actualizado: "${newValue}"`)
    validateField(name, newValue)
  }, [logEvent])

  const handleFocus = useCallback((e) => {
    const { name } = e.target
    setFocusedFields(prev => ({ ...prev, [name]: true }))
    setHelpers(prev => ({ ...prev, [name]: true }))
    logEvent('onFocus', name, 'Foco asignado sobre el control.')
  }, [logEvent])

  const handleBlur = useCallback((e) => {
    const { name, value, type, checked } = e.target
    setFocusedFields(prev => ({ ...prev, [name]: false }))
    setHelpers(prev => ({ ...prev, [name]: false }))
    logEvent('onBlur', name, 'Foco retirado del control.')
    validateField(name, type === 'checkbox' ? checked : value)
  }, [logEvent])

  const handleKeyDown = useCallback((e, label) => {
    logEvent('onKeyDown', e.target.name, `Pulsación física de tecla: "${e.key}" (Código: ${e.code})`)
    if (e.key === 'Enter') {
      triggerNotification(`⌨ Tecla "Enter" interceptada preventivamente en: [${label}]`)
      logEvent('KEY_ENTER_DETECTED', e.target.name, 'Evento Enter retenido para prevenir recarga involuntaria.')
    }
  }, [logEvent, triggerNotification])

  // ── Submit (onSubmit + e.preventDefault) ──

  const handleSubmit = (e) => {
    e.preventDefault()
    logEvent('onSubmit', 'form', 'Evento e.preventDefault() invocado para retener la SPA.')

    const errs = validateAllFields(formState)
    setErrors(errs)

    if (!hasErrors(errs)) {
      logEvent('SUBMIT_SUCCESS', 'form', 'Validación exitosa. Payload guardado localmente.')
      triggerNotification('🎉 ¡Formulario enviado y verificado!')
      setSubmitted(true)
    } else {
      logEvent('SUBMIT_FAILED', 'form', 'El envío fue rechazado en el cliente para preservar el servidor.')
      triggerNotification('❌ Error: Por favor revise las validaciones en rojo.')
    }
  }

  // ── Reset (onDoubleClick) ──

  const handleReset = (e) => {
    e.preventDefault()
    setFormState(INITIAL_FORM_STATE)
    setErrors(INITIAL_ERRORS)
    setHelpers(INITIAL_HELPERS)
    setSubmitted(false)
    logEvent('onDoubleClick', 'btn-reset', 'Doble clic interceptado. Datos y estados restaurados.')
    triggerNotification('♻ Estado restablecido mediante doble clic')
  }

  // ── Mouse Sandbox Handlers (onMouseEnter, onMouseMove, onMouseLeave) ──

  const handleSandboxEnter = () => {
    setMouseInside(true)
    logEvent('onMouseEnter', 'MouseSandbox', 'Cursor del mouse detectado dentro del área de control.')
  }

  const handleSandboxMove = (e) => {
    if (!sandboxRef.current) return
    const rect = sandboxRef.current.getBoundingClientRect()
    setMousePos({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    })
  }

  const handleSandboxLeave = () => {
    setMouseInside(false)
    setMousePos({ x: 0, y: 0 })
    logEvent('onMouseLeave', 'MouseSandbox', 'El mouse ha abandonado el área de control.')
  }

  // ── Helpers de clase ──

  const inputClass = (fieldName) =>
    `form-input ${focusedFields[fieldName] ? 'form-input--focused' : ''} ${errors[fieldName] ? 'form-input--error' : ''}`

  // ── Render ──

  return (
    <>
      {/* ── Formulario de Registro ── */}
      <section className="form-card">
        <div className="form-card__header">
          <span className="label-tag label-tag--lime">interactive register</span>
          <span className="label-tag label-tag--chip font-mono">React Synthetic Events</span>
        </div>

        <h2 className="form-card__title font-display">your choice</h2>
        <p className="form-card__desc">
          Ingrese las credenciales académicas requeridas. Cada evento asíncrono y micro-interacción es mapeada en la bitácora científica de eventos.
        </p>

        <form id="hush-register-form" onSubmit={handleSubmit} className="form-card__form">
          {/* Nombre Completo */}
          <div className="field">
            <label className="field__label">
              Nombre Completo <span className="field__required">*</span>
            </label>
            <input
              type="text"
              id="input-fullName"
              name="fullName"
              placeholder="p. ej. Brielle Sabrina"
              value={formState.fullName}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={(e) => handleKeyDown(e, 'Nombre Completo')}
              className={inputClass('fullName')}
            />
            {helpers.fullName && (
              <p className="field__helper animate-pulse-dot">
                ✦ El nombre oficial se utilizará en su credencial y certificado de pruebas (Mín. 3 caracteres).
              </p>
            )}
            {errors.fullName && (
              <p className="field__error">⚠ Error: El nombre de usuario requiere de al menos 3 caracteres.</p>
            )}
          </div>

          {/* Correo Electrónico */}
          <div className="field">
            <label className="field__label">
              Correo Electrónico <span className="field__required">*</span>
            </label>
            <input
              type="email"
              id="input-email"
              name="email"
              placeholder="brielle@hush.edu"
              value={formState.email}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={(e) => handleKeyDown(e, 'Correo Electrónico')}
              className={inputClass('email')}
            />
            {helpers.email && (
              <p className="field__helper animate-pulse-dot">
                ✦ Use su correo institucional del campus para la validación de credenciales.
              </p>
            )}
            {errors.email && (
              <p className="field__error">⚠ Error: Formato de correo electrónico inválido.</p>
            )}
          </div>

          {/* Contraseña */}
          <div className="field">
            <label className="field__label">
              Contraseña <span className="field__required">*</span>
            </label>
            <input
              type="password"
              id="input-password"
              name="password"
              placeholder="••••••••••••"
              value={formState.password}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              onKeyDown={(e) => handleKeyDown(e, 'Contraseña')}
              className={inputClass('password')}
            />
            {helpers.password && (
              <p className="field__helper animate-pulse-dot">
                ✦ Seguridad del laboratorio: mínimo 8 caracteres alfanuméricos.
              </p>
            )}
            {errors.password && (
              <p className="field__error">⚠ Error: La contraseña debe poseer un mínimo de 8 caracteres.</p>
            )}
          </div>

          {/* Rol Universitario */}
          <div className="field">
            <label className="field__label">Rol Universitario</label>
            <select
              id="input-role"
              name="role"
              value={formState.role}
              onChange={handleChange}
              onFocus={handleFocus}
              onBlur={handleBlur}
              className={`form-input form-select ${focusedFields.role ? 'form-input--focused' : ''}`}
            >
              {ROLE_OPTIONS.map(opt => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Checkbox: Términos */}
          <div className="field field--checkbox">
            <div className="checkbox-row">
              <input
                type="checkbox"
                id="input-acceptTerms"
                name="acceptTerms"
                checked={formState.acceptTerms}
                onChange={handleChange}
                onFocus={handleFocus}
                onBlur={handleBlur}
                className="form-checkbox"
              />
              <label htmlFor="input-acceptTerms" className="checkbox-row__label">
                Acepto expresamente los términos de tratamiento y almacenamiento de datos personales conforme al protocolo de ciberseguridad universitario.
              </label>
            </div>
            {errors.acceptTerms && (
              <p className="field__error">⚠ Error: Es mandatorio aceptar los términos de privacidad.</p>
            )}
          </div>

          {/* Botones */}
          <div className="form-actions">
            <button type="submit" className="btn btn--primary">
              Registrar Usuario
              <svg className="btn__arrow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
            <button
              type="button"
              onDoubleClick={handleReset}
              className="btn btn--dark"
              title="Requiere doble clic para realizar la limpieza de seguridad"
            >
              Restablecer
              <span className="btn__badge font-mono">x2</span>
            </button>
          </div>
        </form>
      </section>

      {/* ── Mouse Sandbox ── */}
      <section
        ref={sandboxRef}
        id="mouse-sandbox"
        className="sandbox"
        onMouseEnter={handleSandboxEnter}
        onMouseMove={handleSandboxMove}
        onMouseLeave={handleSandboxLeave}
      >
        <div
          className="sandbox__glow"
          style={{
            opacity: mouseInside ? 1 : 0,
            left: `${mousePos.x}px`,
            top: `${mousePos.y}px`,
          }}
        />

        <div className="sandbox__header">
          <span className="label-tag label-tag--lime-dark">hush sandbox</span>
          <span className="label-tag label-tag--glass font-mono">onMouseEnter / onMouseMove</span>
        </div>

        <h3 className="sandbox__title font-display">new arrivals</h3>
        <p className="sandbox__desc">
          Desplace el mouse de manera asíncrona dentro de esta área. Nuestro sistema medirá la proyección espacial relativa al objeto contenedor del DOM.
        </p>

        <div className="sandbox__metrics">
          <div className="metric-card">
            <span className="metric-card__label">puntero</span>
            <span className={`metric-card__value ${mouseInside ? 'metric-card__value--active' : ''}`}>
              {mouseInside ? 'DENTRO (Hover)' : 'FUERA'}
            </span>
          </div>
          <div className="metric-card">
            <span className="metric-card__label">eje x</span>
            <span className="metric-card__value font-mono">{mouseInside ? `${mousePos.x}px` : '--'}</span>
          </div>
          <div className="metric-card">
            <span className="metric-card__label">eje y</span>
            <span className="metric-card__value font-mono">{mouseInside ? `${mousePos.y}px` : '--'}</span>
          </div>
          <div className="metric-card">
            <span className="metric-card__label">seguridad</span>
            <span className="metric-card__value metric-card__value--active">Doble Clic</span>
          </div>
        </div>
      </section>

      {/* ── Tarjeta de Éxito ── */}
      {submitted && (
        <section className="success-card animate-fade-in-up">
          <div className="success-card__header">
            <div className="success-card__icon">
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <div>
              <h4 className="success-card__title font-display">registro completo</h4>
              <p className="success-card__sub">Submitted State Summary</p>
            </div>
          </div>

          <div className="success-card__body">
            <div className="success-card__grid">
              <div>
                <span className="success-card__label">usuario registrado</span>
                <strong className="success-card__data">{formState.fullName}</strong>
              </div>
              <div>
                <span className="success-card__label">correo electrónico</span>
                <strong className="success-card__data font-mono">{formState.email}</strong>
              </div>
              <div>
                <span className="success-card__label">rol institucional</span>
                <span className="success-card__role-badge font-mono">{formState.role.toUpperCase()}</span>
              </div>
              <div>
                <span className="success-card__label">seguridad hashes</span>
                <span className="success-card__hash font-mono">✔ SHA-256 (Local Client Validation)</span>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  )
}

export default LabSandbox
