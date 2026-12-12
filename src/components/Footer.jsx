
import {
  FaInstagram,
  FaYoutube,
} from 'react-icons/fa'

import { SiFiverr } from 'react-icons/si'

function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      name: 'Instagram',
      icon: <FaInstagram />,
      link: 'https://www.instagram.com/farooq.frontend/',
    },
    {
      name: 'YouTube',
      icon: <FaYoutube />,
      link: 'https://www.youtube.com/@farooq.frontend',
    },
    {
      name: 'Fiverr',
      icon: <SiFiverr />,
      link: 'https://www.fiverr.com/farooqjan2876',
    },
  ]

  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              FarooQ<span>Developer</span>
            </a>

            <p>
              Building modern, responsive and user-friendly
              web experiences with passion and creativity.
            </p>
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <div className="footer-social">
            <h3>Connect With Me</h3>

            <div className="footer-social-links">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} FarooQDeveloper. All Rights Reserved.
          </p>

          <p>Designed & Developed by FarooQDeveloper</p>

          <a href="#home" className="footer-back-top">
            Back to Top ↑
          </a>
        </div>

      </div>
    </footer>
  )
}

export default Footer
