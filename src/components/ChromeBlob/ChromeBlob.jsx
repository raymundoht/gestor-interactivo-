import './ChromeBlob.css'

function ChromeBlob() {
  return (
    <div className="chrome-blob-wrapper chrome-blob">
      <svg width="220" height="220" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="chromeLiquid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="20%" stopColor="#ecfccb" />
            <stop offset="40%" stopColor="#84cc16" />
            <stop offset="60%" stopColor="#e2f9cc" />
            <stop offset="80%" stopColor="#3f6212" />
            <stop offset="100%" stopColor="#a3a9b8" />
          </linearGradient>
        </defs>
        <path d="M100 20C150 20 180 50 180 100C180 150 140 180 100 180C50 180 20 150 20 100C20 40 50 20 100 20Z" fill="url(#chromeLiquid)" />
        <path d="M60 40C90 30 130 50 150 70C130 80 90 60 60 40Z" fill="#ffffff" opacity="0.6" />
      </svg>
    </div>
  )
}

export default ChromeBlob
