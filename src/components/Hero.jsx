
import { useEffect, useState } from 'react'

function Hero() {
  const roles = [
    'Frontend Web Developer',
    'React Developer',
    'PHP & MySQL Developer',
  ]

  const [roleIndex, setRoleIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]

    let delay = deleting ? 50 : 100

    if (!deleting && displayText === currentRole) {
      delay = 1500
    }

    if (deleting && displayText === '') {
      delay = 400
    }

    const timer = setTimeout(() => {
      if (!deleting && displayText === currentRole) {
        setDeleting(true)
      } else if (deleting && displayText === '') {
        setDeleting(false)
        setRoleIndex((prev) => (prev + 1) % roles.length)
      } else if (deleting) {
        setDisplayText(currentRole.substring(0, displayText.length - 1))
      } else {
        setDisplayText(currentRole.substring(0, displayText.length + 1))
      }
    }, delay)

    return () => clearTimeout(timer)
  }, [displayText, deleting, roleIndex])

  return (
    <section className="hero-section" id="home">
      <div className="container hero-container">

        <div className="hero-content">
          <span className="hero-badge">
            Available for Freelance Projects
          </span>

          <p className="hero-intro">HELLO, I'M UMAR FAROOQ</p>

          <h1>
            Building Digital
            <span> Experiences That Matter.</span>
          </h1>

          <h2 className="typing-role">
            I'm a <span>{displayText}</span>
            <span className="typing-cursor">|</span>
          </h2>

          <p className="hero-description">
            I'm a Frontend Web Developer from Peshawar, Pakistan.
            I create modern, responsive and user-friendly websites
            using HTML, CSS, Bootstrap and JavaScript.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              View My Work
            </a>

            <a href="#contact" className="btn-outline">
              Contact Me
            </a>
          </div>

          <p className="hero-location">
            <span>📍</span> Peshawar, Pakistan
          </p>
        </div>

        <div className="hero-image">
          <img
            src={`${import.meta.env.BASE_URL}images/umar.jpg`}
            alt="Umar Farooq - Frontend Developer"
          />
        </div>

      </div>
    </section>
  )
}

export default Hero
