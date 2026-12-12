
import {
  FaInstagram,
  FaYoutube,
} from 'react-icons/fa'

import { SiFiverr } from 'react-icons/si'

function Social() {
  const socialLinks = [
    {
      name: 'Instagram',
      username: '@farooq.frontend',
      icon: <FaInstagram />,
      link: 'https://www.instagram.com/farooq.frontend/',
    },
    {
      name: 'YouTube',
      username: '@farooq.frontend',
      icon: <FaYoutube />,
      link: 'https://www.youtube.com/@farooq.frontend',
    },
    {
      name: 'Fiverr',
      username: 'farooqjan2876',
      icon: <SiFiverr />,
      link: 'https://www.fiverr.com/farooqjan2876',
    },
  ]

  return (
    <section className="social-section" id="social">
      <div className="container">

        <p className="section-subtitle">LET'S CONNECT</p>

        <h2 className="section-title">
          Follow My <span>Journey</span>
        </h2>

        <p className="social-description">
          Connect with me on social media and explore
          my latest work, projects and freelance services.
        </p>

        <div className="social-grid">

          {socialLinks.map((social) => (
            <a
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card"
              key={social.name}
            >
              <div className="social-icon">
                {social.icon}
              </div>

              <h3>{social.name}</h3>

              <p>{social.username}</p>

              <span>Visit Profile →</span>
            </a>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Social
