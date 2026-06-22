import { useEffect, useRef } from 'react'
import './EventConsole.css'

function EventConsole({ eventLogs, onClear }) {
  const scrollRef = useRef(null)

  // Auto-scroll al fondo cuando llegan nuevos logs
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [eventLogs])

  return (
    <div className="console">
      {/* Header */}
      <div className="console__header">
        <div className="console__header-left">
          <span className="console__beacon">
            <span className="console__beacon-ping animate-ping" />
            <span className="console__beacon-dot" />
          </span>
          <h3 className="console__title">auditoría de eventos</h3>
        </div>
        <button onClick={onClear} className="console__clear-btn" title="Limpiar logs">
          Limpiar
        </button>
      </div>

      {/* Logs Area */}
      <div ref={scrollRef} className="console__logs custom-scrollbar">
        {eventLogs.length === 0 ? (
          <div className="console__placeholder">
            <svg className="console__placeholder-icon animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <p className="console__placeholder-title">esperando señales</p>
            <p className="console__placeholder-sub">Interactúe con los controles del formulario a la izquierda</p>
          </div>
        ) : (
          eventLogs.map(log => (
            <div key={log.id} className="log-item animate-fade-in">
              <div className="log-item__header">
                <span className="log-item__type">{log.eventType}</span>
                <span className="log-item__time font-mono">{log.timestamp}</span>
              </div>
              <div className="log-item__target">
                <span className="log-item__target-label">Target:</span>{' '}
                <code className="log-item__target-code font-mono">{log.targetName}</code>
              </div>
              {log.extraInfo && (
                <div className="log-item__extra">{log.extraInfo}</div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      <div className="console__footer">
        <div className="console__footer-row">
          <span className="console__footer-label">Bitácora activa:</span>
          <span className="console__footer-value font-mono">Últimos 10 Eventos</span>
        </div>
        <div className="console__footer-row">
          <span className="console__footer-label">Motor del DOM:</span>
          <span className="console__footer-value console__footer-value--green">React Synthetic wrapper</span>
        </div>
      </div>
    </div>
  )
}

export default EventConsole
