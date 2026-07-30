import { useState } from 'react'
import weatherApp from '../assets/weather-app.png'

const projects = [
  {
    id: 1,
    name: 'Weather App',
    category: 'web',
    tech: ['React', 'API'],
    description: 'Real-time weather dashboard using OpenWeather API.',
    image: weatherApp,
  },
  {
    id: 2,
    name: 'Todo App',
    category: 'web',
    tech: ['JavaScript'],
    description: 'A simple, fast todo list app.',
  },
  {
    id: 3,
    name: 'Portfolio',
    category: 'design',
    tech: ['HTML', 'CSS'],
    description: 'A clean, responsive personal portfolio.',
  },
  {
    id: 4,
    name: 'Calculator',
    category: 'web',
    tech: ['JavaScript'],
    description: 'A handy calculator app.',
  },
]

const filters = [
  { key: 'all', label: 'All' },
  { key: 'web', label: 'Web' },
  { key: 'design', label: 'Design' },
]

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="projects-section">
      <h2>My Projects</h2>

      <div className="project-filters">
        {filters.map((f) => (
          <button
            key={f.key}
            className={`filter-btn ${filter === f.key ? 'active' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map((project) => (
          <article className="project-card" key={project.id}>
            {project.image && <img src={project.image} alt={`${project.name} screenshot`} />}

            <div className="project-card-body">
              <h3>{project.name}</h3>
              <p>{project.description}</p>

              <div className="project-tags">
                {project.tech.map((t) => (
                  <span className="tag" key={t}>{t}</span>
                ))}
              </div>

              <a href="#" className="btn btn-primary">Live Demo</a>
              <a href="#" className="btn">GitHub</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
