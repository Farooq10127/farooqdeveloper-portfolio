
import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaJs,
  FaReact,
  FaPhp,
  FaDatabase,
} from 'react-icons/fa'

function Skills() {
  const skills = [
    { name: 'HTML5', icon: FaHtml5 },
    { name: 'CSS3', icon: FaCss3Alt },
    { name: 'Bootstrap 5', icon: FaBootstrap },
    { name: 'JavaScript', icon: FaJs },
    { name: 'React', icon: FaReact },
    { name: 'PHP', icon: FaPhp },
    { name: 'MySQL', icon: FaDatabase },
  ]

  return (
    <section className="skills-section" id="skills">
      <div className="container">

        <p className="section-subtitle">MY EXPERTISE</p>

        <h2 className="section-title">
          My <span>Skills</span>
        </h2>

        <p className="skills-description">
          Technologies and tools I use to build modern,
          responsive and functional web experiences.
        </p>

        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = skill.icon

            return (
              <div className="skill-card" key={skill.name}>
                <div className="skill-icon">
                  <Icon />
                </div>

                <h3>{skill.name}</h3>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Skills
