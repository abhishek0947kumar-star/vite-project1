export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <p>&copy; <span className="footer-year">{year}</span> Abhishek Kumar. Built with React, HTML, CSS &amp; ❤️</p>

      <nav aria-label="Social links">
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      </nav>
    </footer>
  )
}
