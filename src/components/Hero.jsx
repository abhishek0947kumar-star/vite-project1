function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good Morning'
  if (hour < 17) return 'Good Afternoon'
  return 'Good Evening'
}

export default function Hero() {
  return (
    <section className="hero-section">
      <h1>
        {getGreeting()}, I'm <span className="highlight">Abhishek Kumar</span> 👋
      </h1>
      <p className="tagline">I build beautiful, fast, accessible websites.</p>

      <div className="hero-buttons">
        <a href="#projects" className="btn btn-primary">View My Work</a>
        <a href="#contact" className="btn btn-secondary">Contact Me</a>
      </div>
    </section>
  )
}
