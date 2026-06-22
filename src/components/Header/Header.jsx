import { TABS } from '../../constants'
import './Header.css'

/**
 * Header de la aplicación HUSH Labs.
 *
 * Contiene el logo, la navegación de escritorio y el selector
 * de pestañas tipo píldora (Lab / Report).
 */
function Header({ activeTab, onSwitchTab }) {
  return (
    <header className="header">
      <div className="header__inner">
        {/* Navegación izquierda (escritorio) */}
        <nav className="header__nav">
          <button
            onClick={() => onSwitchTab(TABS.LAB)}
            className="header__nav-link"
          >
            Lab Sandbox
          </button>
          <button
            onClick={() => onSwitchTab(TABS.REPORT)}
            className="header__nav-link"
          >
            Scientific Report
          </button>
        </nav>

        {/* Logo central */}
        <div className="header__logo">
          <span className="header__logo-text font-display">HUSH</span>
          <span className="header__logo-sub">labs</span>
        </div>

        {/* Tab Switcher */}
        <div className="header__actions">
          <div className="tab-switcher">
            <button
              id="nav-btn-prototype"
              onClick={() => onSwitchTab(TABS.LAB)}
              className={`tab-switcher__btn ${activeTab === TABS.LAB ? 'tab-switcher__btn--active' : ''}`}
            >
              Lab
            </button>
            <button
              id="nav-btn-report"
              onClick={() => onSwitchTab(TABS.REPORT)}
              className={`tab-switcher__btn ${activeTab === TABS.REPORT ? 'tab-switcher__btn--active' : ''}`}
            >
              Report
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
