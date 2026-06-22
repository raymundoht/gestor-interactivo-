import { useState } from 'react'

// ── Custom Hooks ───────────────────────────────
import { useEventLogger } from './hooks/useEventLogger'
import { useNotifications } from './hooks/useNotifications'

// ── Constantes ─────────────────────────────────
import { TABS } from './constants'

// ── Componentes ────────────────────────────────
import Header from './components/Header'
import NotificationArea from './components/NotificationArea'
import LabSandbox from './components/LabSandbox'
import ScientificReport from './components/ScientificReport'
import EventConsole from './components/EventConsole'
import Footer from './components/Footer'
import ChromeBlob from './components/ChromeBlob'

// ── Estilos ────────────────────────────────────
import './App.css'

/**
 * Componente raíz de la aplicación HUSH Labs.
 *
 * Gestiona el tab activo y orquesta los hooks de logging y notificaciones
 * que se comparten entre componentes hijos.
 */
function App() {
  const [activeTab, setActiveTab] = useState(TABS.LAB)

  const { eventLogs, logSyntheticEvent, clearEventLogs } = useEventLogger()
  const { notifications, triggerNotification } = useNotifications()

  /** Limpia logs y muestra notificación de confirmación. */
  const handleClearLogs = () => {
    clearEventLogs()
    triggerNotification('♻ Consola de eventos vaciada')
  }

  return (
    <div className="app-shell">
      <NotificationArea notifications={notifications} />

      <Header activeTab={activeTab} onSwitchTab={setActiveTab} />

      <main className="main-content">
        <ChromeBlob />

        {activeTab === TABS.LAB ? (
          <div className="lab-layout">
            <div className="lab-layout__left">
              <LabSandbox
                logEvent={logSyntheticEvent}
                triggerNotification={triggerNotification}
              />
            </div>
            <div className="lab-layout__right">
              <EventConsole
                eventLogs={eventLogs}
                onClear={handleClearLogs}
              />
            </div>
          </div>
        ) : (
          <ScientificReport />
        )}
      </main>

      <Footer />
    </div>
  )
}

export default App
