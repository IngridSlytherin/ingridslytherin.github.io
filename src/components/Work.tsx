import { lines, projects, type Preview, type Project } from '../data/content'

function PreviewBlock({ preview, name }: { preview: Preview; name: string }) {
  if (preview.kind === 'image') {
    return (
      <div className={`preview preview-image ${preview.fit === 'contain' ? 'is-contain' : ''}`}>
        <img src={preview.src} alt={preview.alt} loading="lazy" decoding="async" />
      </div>
    )
  }

  if (preview.kind === 'endpoints') {
    return (
      <div className="preview preview-table">
        <table>
          <caption>Endpoints of the {name}</caption>
          <tbody>
            {preview.rows.map(([method, path, what]) => (
              <tr key={method + path}>
                <th scope="row" className={`method method-${method.toLowerCase()}`}>
                  {method}
                </th>
                <td>
                  <code>{path}</code>
                  <span>{what}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return (
    <div className="preview preview-diagram" role="img" aria-label={`Architecture: ${preview.rows.map((r) => r.join(' and ')).join(', then ')}`}>
      {preview.rows.map((row, i) => (
        <div className="diagram-row" key={i}>
          {row.map((box) => (
            <span key={box}>{box}</span>
          ))}
        </div>
      ))}
    </div>
  )
}

function Stop({ project }: { project: Project }) {
  return (
    <li id={project.id} className={`stop ${project.preview ? 'has-preview' : ''}`}>
      <div className="stop-text">
        <h3>{project.name}</h3>
        <p className="stop-status">{project.status}</p>
        <p>{project.description}</p>
        {project.contributions && (
          <>
            <h4>What I worked on</h4>
            <ul className="contributions">
              {project.contributions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </>
        )}
        <p className="stop-stack">
          <span className="visually-hidden">Built with </span>
          {project.stack.join(', ')}
        </p>
        <p className="stop-links">
          {project.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer">
              {link.label}
              <span className="visually-hidden"> for {project.name} (opens in a new tab)</span>
            </a>
          ))}
        </p>
      </div>
      {project.preview && <PreviewBlock preview={project.preview} name={project.name} />}
    </li>
  )
}

export default function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <h2 id="work-title" className="section-title">
        Work
      </h2>
      {lines.map((line) => (
        <div key={line.id} id={`line-${line.id}`} className="line-group" style={{ ['--c' as string]: line.color }}>
          <header className="line-head">
            <span className="line-swatch" aria-hidden="true" />
            <div>
              <h3 className="line-name">{line.name}</h3>
              <p>{line.summary}</p>
            </div>
          </header>
          <ol className="stops">
            {projects
              .filter((p) => p.line === line.id)
              .map((project) => (
                <Stop key={project.id} project={project} />
              ))}
          </ol>
        </div>
      ))}
    </section>
  )
}
