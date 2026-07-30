const skills = [
  { name: 'HTML5', level: 90 },
  { name: 'CSS3', level: 80 },
  { name: 'JavaScript', level: 75 },
  { name: 'React', level: 65 },
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((s) => (
          <div className="skill-item" key={s.name} data-level={s.level}>
            {s.name}
          </div>
        ))}
      </div>
    </section>
  )
}
