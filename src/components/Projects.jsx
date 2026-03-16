const projects = [
  {
    title: 'Portfolio Website',
    desc: 'Personal portfolio built with React + Vite.',
    tags: ['React', 'CSS', 'JS'],
    link: 'https://github.com/negiaryan19',
  },
  {
    title: 'AI Automation Agent',
    desc: 'College project — AI Agent that automates real-world tasks.',
    tags: ['Python', 'LangChain', 'AI'],
    link: 'https://github.com/negiaryan19',
  },
  {
    title: 'Coming Soon...',
    desc: 'Next big thing in progress. Full Stack + AI combined.',
    tags: ['Node.js', 'MongoDB', 'AI'],
    link: 'https://github.com/negiaryan19',
  },
]

function Projects() {
  return (
    <section id="projects">
      <h2>03 — Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.desc}</p>
            <div className="tags">
              {project.tags.map((tag, i) => (
                <span className="tag" key={i}>{tag}</span>
              ))}
            </div>
            <a href={project.link} target="_blank" rel="noreferrer">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects