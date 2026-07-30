export default function About() {
  return (
    <section id="about" className="about-section">
      <h2>About Me</h2>

      <div className="about-content">
        <figure className="profile-figure">
          <img src="/profile.jpg" alt="Abhishek Kumar profile photo" width="300" />
          <figcaption>Abhishek Kumar — Web Developer</figcaption>
        </figure>

        <div className="about-text">
          <p>
            I'm a passionate web developer who enjoys building modern,
            responsive and user-friendly websites using HTML, CSS and
            JavaScript.
          </p>
        </div>
      </div>
    </section>
  )
}
