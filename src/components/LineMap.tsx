import { lines, projects, type LineId } from '../data/content'

const HUB = { x: 210, y: 270 }

const routes: Record<LineId, string> = {
  products: `M${HUB.x} ${HUB.y} V170 L130 90 H40`,
  stores: `M${HUB.x} ${HUB.y} V420`,
  platforms: `M${HUB.x} ${HUB.y} H300 L380 350 V460`,
  tools: `M${HUB.x} ${HUB.y} L120 360 V460`,
}

type Label = { x: number; y: number; anchor: 'start' | 'middle' | 'end' }

const stations: Record<string, { x: number; y: number; label: Label }> = {
  'big-tiny-heroes': { x: 40, y: 90, label: { x: 30, y: 68, anchor: 'start' } },
  'diagnostico-carreira': { x: 160, y: 120, label: { x: 174, y: 110, anchor: 'start' } },
  'video-creator': { x: 210, y: 205, label: { x: 226, y: 210, anchor: 'start' } },
  'cptm-sp': { x: 270, y: 270, label: { x: 270, y: 250, anchor: 'middle' } },
  'processos-api': { x: 340, y: 310, label: { x: 352, y: 302, anchor: 'start' } },
  framework: { x: 380, y: 400, label: { x: 364, y: 405, anchor: 'end' } },
  ecommerce: { x: 380, y: 460, label: { x: 364, y: 465, anchor: 'end' } },
  merubb: { x: 210, y: 345, label: { x: 194, y: 350, anchor: 'end' } },
  'selena-baby-closet': { x: 210, y: 420, label: { x: 226, y: 425, anchor: 'start' } },
  'mini-seller': { x: 160, y: 320, label: { x: 146, y: 314, anchor: 'end' } },
  'price-scraper': { x: 120, y: 460, label: { x: 136, y: 465, anchor: 'start' } },
}

const lineOrder: LineId[] = ['products', 'stores', 'platforms', 'tools']

export default function LineMap() {
  return (
    <figure className="map">
      <svg
        viewBox="0 0 460 490"
        role="group"
        aria-label="Map of projects. Each line is a kind of work and each station is a project."
      >
        {lineOrder.map((id, i) => {
          const line = lines.find((l) => l.id === id)!
          return (
            <path
              key={id}
              className="map-route"
              d={routes[id]}
              pathLength={1}
              style={{ stroke: line.color, animationDelay: `${i * 160}ms` }}
            />
          )
        })}

        {projects.map((project) => {
          const s = stations[project.id]
          if (!s) return null
          return (
            <a key={project.id} href={`#${project.id}`} className="map-station">
              <circle cx={s.x} cy={s.y} r={7.5} />
              <text x={s.label.x} y={s.label.y} textAnchor={s.label.anchor}>
                {project.station}
              </text>
            </a>
          )
        })}

        <g className="map-hub" aria-hidden="true">
          <circle cx={HUB.x} cy={HUB.y} r={13} />
          <circle cx={HUB.x} cy={HUB.y} r={5} className="map-hub-core" />
          <text x={HUB.x - 22} y={HUB.y + 5} textAnchor="end">
            São Paulo
          </text>
        </g>
      </svg>

      <figcaption>
        <ul className="map-legend">
          {lines.map((line) => (
            <li key={line.id}>
              <span className="line-swatch" style={{ background: line.color }} aria-hidden="true" />
              <a href={`#line-${line.id}`}>{line.name}</a>
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}
