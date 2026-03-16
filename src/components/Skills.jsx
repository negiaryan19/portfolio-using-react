const skills = [
  { name: 'Python', level: 70, icon: '🐍' },
  { name: 'JavaScript', level: 72, icon: '⚡' },
  { name: 'React', level: 50, icon: '⚛️' },
  { name: 'HTML & CSS', level: 85, icon: '🌐' },
  { name: 'DSA', level: 55, icon: '🧩' },
  { name: 'AI / ML', level: 30, icon: '🤖' },
]

function Skills() {
  return (
    <section id="skills">
      <h2>02 — Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <span className="skill-icon">{skill.icon}</span>
            <h3>{skill.name}</h3>
            <div className="skill-bar">
              <div className="skill-fill" style={{ width: `${skill.level}%` }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills