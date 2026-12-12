
function Projects() {
  const projects = [
    {
      title: 'Wahid Bridal',
      category: 'BRIDAL BOUTIQUE WEBSITE',
      description:
        'A luxury bridal boutique website designed to showcase bridal collections and provide customers with a beautiful browsing experience.',
      technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
    },

    {
      title: 'Umar Farooq Academy',
      category: 'LEARNING MANAGEMENT SYSTEM',
      description:
        'A Learning Management System (LMS) developed to provide students with online courses, educational resources, learning materials and an organized learning experience.',
      technologies: [
        'HTML',
        'CSS',
        'JavaScript',
        'Bootstrap',
        'PHP',
        'MySQL',
      ],
      link: 'https://umarfarooqacademy.gamer.free/',
    },
  ]

  return (
    <section className="projects-section" id="projects">
      <div className="container">

        <p className="section-subtitle">MY RECENT WORK</p>

        <h2 className="section-title">
          Featured <span>Projects</span>
        </h2>

        <p className="projects-description">
          A selection of websites and applications I have
          worked on using modern web technologies.
        </p>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.title}>

              <div className="project-content">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech-list">
                  {project.technologies.map((technology) => (
                    <span className="project-tech-tag" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    href={project.link}
                    className="project-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit Live Website
                    <span>↗</span>
                  </a>
                )}

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Projects
