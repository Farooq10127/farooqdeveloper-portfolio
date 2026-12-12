
import { useEffect, useState } from 'react'
import { FiMoon, FiSun } from 'react-icons/fi'

function ThemeToggle() {
  const [lightMode, setLightMode] = useState(() => {
    return localStorage.getItem('portfolio-theme') === 'light'
  })

  useEffect(() => {
    document.body.classList.toggle('light-mode', lightMode)

    localStorage.setItem(
      'portfolio-theme',
      lightMode ? 'light' : 'dark'
    )
  }, [lightMode])

  return (
    <button
      className={`theme-toggle ${lightMode ? 'light-active' : 'dark-active'}`}
      onClick={() => setLightMode((prev) => !prev)}
      aria-label={`Switch to ${lightMode ? 'dark' : 'light'} mode`}
      title={`Switch to ${lightMode ? 'dark' : 'light'} mode`}
    >
      <span className="theme-toggle-icon">
        <FiMoon />
      </span>

      <span className="theme-toggle-icon">
        <FiSun />
      </span>

      <span className="theme-toggle-slider"></span>
    </button>
  )
}

export default ThemeToggle
