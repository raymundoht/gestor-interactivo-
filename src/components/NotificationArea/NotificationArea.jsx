import './NotificationArea.css'

function NotificationArea({ notifications }) {
  return (
    <div id="notification-area" className="notification-area">
      {notifications.map(n => (
        <div key={n.id} className="toast toast-enter">
          <span className="toast__dot animate-pulse-dot" />
          <span>{n.message}</span>
        </div>
      ))}
    </div>
  )
}

export default NotificationArea
