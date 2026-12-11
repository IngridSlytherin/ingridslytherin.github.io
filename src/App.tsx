import LineMap from './components/LineMap'
import ThemeToggle from './components/ThemeToggle'
import Work from './components/Work'
import { contact, experience, navigation, personal, skillGroups } from './data/content'

export default function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <header className="site-header">
        <a href="#top" className="site-name">
          {personal.name}
        </a>
        <div className="header-tools">
          <nav aria-label="Main">
            <ul>
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main">
        <section id="top" className="hero" aria-labelledby="hero-title">
          <div className="hero-text">
            <h1 id="hero-title">{personal.name}</h1>
            <p className="hero-role">{personal.role}</p>
            <p className="hero-intro">{personal.introduction}</p>
            <ul className="hero-links">
              <li>
                <a href={personal.resume}>Resume (PDF)</a>
              </li>
              <li>
                <a href={personal.resumePortuguese} hrefLang="pt-BR" lang="pt-BR">
                  Currículo (PT)
                </a>
              </li>
              <li>
                <a href={personal.englishCertificate.url} target="_blank" rel="noreferrer">
                  {personal.englishCertificate.label}
                </a>
              </li>
              <li>
                <a href={personal.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a href={personal.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
          <LineMap />
        </section>

        <Work />

        <section id="experience" className="section" aria-labelledby="experience-title">
          <h2 id="experience-title" className="section-title">
            Experience
          </h2>
          <ol className="timeline">
            {experience.map((job) => (
              <li key={job.role + job.dates}>
                <p className="timeline-dates">{job.dates}</p>
                <div>
                  <h3>
                    {job.role}, {job.company}
                  </h3>
                  <p>{job.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="stack" className="section" aria-labelledby="stack-title">
          <h2 id="stack-title" className="section-title">
            Stack
          </h2>
          <dl className="stack">
            {skillGroups.map((group) => (
              <div key={group.name}>
                <dt>{group.name}</dt>
                <dd>{group.skills.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <img src={personal.photo} alt="Portrait of Ingrid Padilha" className="contact-photo" width={112} height={112} />
          <div>
            <h2 id="contact-title" className="section-title">
              Contact
            </h2>
            <p className="contact-message">{contact.message}</p>
            <ul className="contact-links">
              <li>
                <a href={personal.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={`mailto:${personal.email}`}>{personal.email}</a>
              </li>
              <li>
                <a href={personal.whatsapp.url} target="_blank" rel="noreferrer">
                  {personal.whatsapp.label}
                </a>
              </li>
              <li>
                <a href={personal.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © 2026 {personal.name}.{' '}
          <a href={personal.sourceRepository} target="_blank" rel="noreferrer">
            Source of this site
          </a>
        </p>
      </footer>
    </>
  )
}
