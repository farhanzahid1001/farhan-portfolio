
import { useEffect, useState } from 'react'
import './App.css'

const roles = [
  'Aspiring Full Stack Developer',
  'Software Engineering Student',
  'Technology Enthusiast',
  'Creative Problem Solver'
]

const skills = [
  { icon: '⌘', name: 'HTML', description: 'Web structure' },
  { icon: '✦', name: 'CSS', description: 'Visual design' },
  { icon: 'JS', name: 'JavaScript', description: 'Web programming' },
  { icon: '⚛', name: 'React.js', description: 'Frontend development' },
  { icon: '⬡', name: 'Node.js', description: 'Backend learning' },
  { icon: '◇', name: 'Express.js', description: 'Backend learning' },
  { icon: '◉', name: 'MongoDB', description: 'Database learning' },
  { icon: '⌘', name: 'Git & GitHub', description: 'Version control' }
]

const projects = [
  {
    number: '01',
    icon: '⌘',
    title: 'Personal Portfolio',
    status: 'In progress',
    description:
      'A personal website built to present my background, skills, development journey and projects.',
    technologies: ['React', 'JavaScript', 'CSS'],
    link: 'https://github.com/farhanzahid1001'
  },
  {
    number: '02',
    icon: '◇',
    title: 'E-Commerce Application',
    status: 'Planned',
    description:
      'A planned online shopping application to practise frontend and backend development.',
    technologies: ['React', 'Node.js', 'MongoDB'],
    link: 'https://github.com/farhanzahid1001'
  },
  {
    number: '03',
    icon: '✧',
    title: 'Student Management System',
    status: 'Planned',
    description:
      'A planned application for organising student information and academic records.',
    technologies: ['JavaScript', 'Express', 'MongoDB'],
    link: 'https://github.com/farhanzahid1001'
  }
]

function App() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((current) => (current + 1) % roles.length)
    }, 2500)

    return () => clearInterval(interval)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {/* NAVIGATION */}
      <nav className="navbar">
        <a className="logo" href="#home" onClick={closeMenu}>
          FZ<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={closeMenu}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              SOFTWARE ENGINEERING STUDENT
            </div>

            <p className="intro">WELCOME TO MY DIGITAL SPACE</p>

            <h1>
              Hi, I'm
              <span>Farhan Zahid.</span>
            </h1>

            <h2 className="animated-role">
              {roles[roleIndex]}
              <span className="cursor">|</span>
            </h2>

            <p className="description">
              I'm passionate about technology, software development,
              and building modern digital experiences. I love turning
              ideas into real-world applications and continuously
              improving my skills.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work <span>↗</span>
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/farhanzahid1001"
                target="_blank"
                rel="noreferrer"
              >
                ◉ GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/farhan-zahid48"
                target="_blank"
                rel="noreferrer"
              >
                 LinkedIn ↗
              </a>
            </div>
          </div>

          {/* YOUR PHOTO AND NEON ORBITS */}
          <div className="hero-visual">
            <div className="portrait-glow"></div>

            <div className="portrait-ring ring-one"></div>
            <div className="portrait-ring ring-two"></div>
            <div className="portrait-ring ring-three"></div>

            <div className="portrait-frame">
              <img
                src="/profile.webp"
                alt="Farhan Zahid"
                className="profile-photo"
              />
            </div>

            <div className="floating-card floating-card-one">
              <span className="card-icon">⚛</span>
              <div>
                <strong>REACT.JS</strong>
                <small>Frontend</small>
              </div>
            </div>

            <div className="floating-card floating-card-two">
              <span className="card-icon">⌘</span>
              <div>
                <strong>CREATIVE</strong>
                <small>Developer in progress</small>
              </div>
            </div>

            <span className="orbit-dot dot-one"></span>
            <span className="orbit-dot dot-two"></span>
          </div>

          <a href="#about" className="scroll-indicator">
            SCROLL TO EXPLORE <span>↓</span>
          </a>
        </section>

        {/* ABOUT */}
        <section className="section" id="about">
          <div className="about-layout">
            <div className="about-main">
              <p className="section-label">01 / ABOUT ME</p>

              <h2>
                Building ideas into
                <span> reality.</span>
              </h2>

              <p className="section-description">
                I'm Farhan Zahid, a Software Engineering student
                with a passion for programming, problem-solving,
                and technology. I'm continuously learning and
                working towards becoming a professional software
                engineer.
              </p>
            </div>

            <div className="about-stats">
              <article className="stat-card glass-card">
                <span className="stat-icon purple">⌘</span>
                <div>
                  <span className="stat-number">01</span>
                  <h3>Learning</h3>
                  <p>Always exploring new technologies.</p>
                </div>
              </article>

              <article className="stat-card glass-card">
                <span className="stat-icon cyan">🚀</span>
                <div>
                  <span className="stat-number">02</span>
                  <h3>Creating</h3>
                  <p>Turning ideas into digital experiences.</p>
                </div>
              </article>

              <article className="stat-card glass-card">
                <span className="stat-icon purple">🏆</span>
                <div>
                  <span className="stat-number">03</span>
                  <h3>Growing</h3>
                  <p>Building skills for a better future.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="section-heading">
            <p className="section-label">02 / MY EXPERTISE</p>
            <h2>
              Technical <span>Skills.</span>
            </h2>
            <p className="section-description">
              Technologies I'm learning and working with on my
              software development journey.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <article className="skill-card glass-card" key={skill.name}>
                <span className="skill-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="skill-icon">{skill.icon}</span>
                <h3>{skill.name}</h3>
                <p>{skill.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="section-heading">
            <p className="section-label">03 / SELECTED WORK</p>
            <h2>
              Featured <span>Projects.</span>
            </h2>
            <p className="section-description">
              A look at my current work and projects I plan to build
              as I continue developing my skills.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card glass-card" key={project.number}>
                <div className="project-preview">
                  <span className="project-number">{project.number}</span>
                  <span className="project-preview-symbol">{project.icon}</span>
                  <span className="preview-caption">FZ / PROJECT</span>
                </div>

                <div className="project-info">
                  <span className="project-status">{project.status}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>

                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-link"
                  >
                    Visit GitHub ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <div className="contact-card glass-card">
            <p className="section-label">04 / LET'S CONNECT</p>

            <h2>
              Have an idea in <span>mind?</span>
            </h2>

            <p className="section-description">
              I'm interested in learning, collaborating, and
              exploring opportunities to create something meaningful.
              Let's connect.
            </p>

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="primary-btn"
            >
              Get In Touch ↗
            </a>

            <p className="contact-note">
              Open to learning, collaboration and new opportunities.
            </p>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer>
        <a className="logo" href="#home">
          FZ<span>.</span>
        </a>

        <p>© 2026 Farhan Zahid. All rights reserved.</p>
        <p>Designed & Built with React.</p>
      </footer>
    </>
  )
}

export default App
