import { useTheme } from '../context/ThemeContext'

export default function Header({ noteCount }) {
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-logo">
          <span className="emoji">📝</span>
          <span>Ghi Chú Cá Nhân</span>
        </div>
        <div className="header-right">
          <span className="note-badge">{noteCount} ghi chú</span>
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Chuyển sang Dark mode' : 'Chuyển sang Light mode'}
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </header>
  )
}
