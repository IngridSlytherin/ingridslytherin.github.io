export const personal = {
  name: 'Ingrid Padilha',
  role: 'Full-stack developer in São Paulo',
  introduction:
    'I build web systems with TypeScript, React, Node.js and PHP. Lately: a 3D browser MMORPG, a YouTube video generator, and a career check for developers applying to jobs abroad.',
  github: 'https://github.com/IngridSlytherin',
  linkedin: 'https://www.linkedin.com/in/ingrid-padilha/',
  email: 'ingrid_patricia.cp@hotmail.com',
  whatsapp: { label: 'WhatsApp +55 11 95336-9820', url: 'https://wa.me/5511953369820' },
  resume: '/resume-ingrid-padilha.pdf',
  englishCertificate: { label: 'English B2 (EF SET)', url: 'https://cert.efset.org/y9nvCs' },
  photo: '/images/profile.jpg',
  sourceRepository: 'https://github.com/IngridSlytherin/ingridslytherin.github.io',
}

export const navigation = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
  { label: 'Contact', href: '#contact' },
]

export type LineId = 'products' | 'stores' | 'platforms' | 'tools'

/** A line groups projects by the kind of work. Its color is used on the map and in the list. */
export const lines: { id: LineId; name: string; summary: string; color: string }[] = [
  {
    id: 'products',
    name: 'Products people use',
    summary: 'Things that are live or that people run on their own machines.',
    color: 'var(--line-green)',
  },
  {
    id: 'stores',
    name: 'Online stores',
    summary: 'Storefronts I designed and set up for brands that sell online.',
    color: 'var(--line-pink)',
  },
  {
    id: 'platforms',
    name: 'Back-end and platforms',
    summary: 'APIs, data and the plumbing behind business systems.',
    color: 'var(--line-blue)',
  },
  {
    id: 'tools',
    name: 'Small tools',
    summary: 'Focused apps and scripts that do one job.',
    color: 'var(--line-yellow)',
  },
]

type Link = { label: string; url: string }

export type Preview =
  | { kind: 'image'; src: string; alt: string; fit?: 'cover' | 'contain' }
  | { kind: 'endpoints'; rows: [string, string, string][] }
  | { kind: 'diagram'; rows: string[][] }

export type Project = {
  id: string
  line: LineId
  name: string
  /** Short name used on the map. */
  station: string
  status: string
  description: string
  contributions?: string[]
  stack: string[]
  links: Link[]
  preview?: Preview
}

export const projects: Project[] = [
  {
    id: 'big-tiny-heroes',
    line: 'products',
    name: 'Big Tiny Heroes',
    station: 'Big Tiny Heroes',
    status: 'Live. Side project with one other developer.',
    description:
      'A 3D MMORPG that runs in the browser, with a server-authoritative multiplayer back end. The TypeScript monorepo is about 113k lines with 135 test files; 214 of the commits are mine.',
    contributions: [
      'Stamina, hero death and revive, mob combat effects and the quest tracker',
      'Physics and collision with Rapier 3D',
      'A GLSL vertex shader that animates cloth on flags and banners',
      'Music, ambience and sound effects with spatial zones and crossfades',
      'Procedural map generators and multi-chapter quest chains, with tests',
      'Moderation tools, in-game bug reports sent to GitHub Issues, and translated chat announcements',
    ],
    stack: ['TypeScript', 'React 19', 'Three.js', 'Rapier', 'Fastify', 'Colyseus', 'Redis', 'SQLite', 'Docker', 'Playwright', 'Stripe'],
    links: [{ label: 'Play it', url: 'https://bigtinyheroes.com/' }],
    preview: {
      kind: 'image',
      src: '/images/big-tiny-heroes-site.png',
      alt: 'Big Tiny Heroes home page with the game logo and an Enter the game button',
    },
  },
  {
    id: 'diagnostico-carreira',
    line: 'products',
    name: 'Career diagnostic for remote jobs abroad',
    station: 'Career diagnostic',
    status: 'Live. Free, in Portuguese.',
    description:
      'Brazilian developers upload a resume and answer a self-assessment. The page scores the resume against ATS and US hiring conventions, compares it with a job post, checks written English and reviews a GitHub profile, then writes an action plan. It runs entirely in the browser, with no server, sign-up or AI: every score comes from rules documented in the repository.',
    stack: ['JavaScript', 'pdf.js', 'LanguageTool API', 'GitHub API'],
    links: [
      { label: 'Open the app', url: 'https://ingridslytherin.github.io/diagnostico-carreira/' },
      { label: 'Source code', url: 'https://github.com/IngridSlytherin/diagnostico-carreira' },
    ],
    preview: {
      kind: 'image',
      src: '/images/diagnostico-carreira.png',
      alt: 'The career diagnostic form, starting with the resume upload step',
    },
  },
  {
    id: 'video-creator',
    line: 'products',
    name: 'Video creator',
    station: 'Video creator',
    status: 'Runs on your own computer.',
    description:
      'A free YouTube video generator driven by Claude Code. Give it a channel, a niche and a language; it finds trending topics, writes the script, records a neural voice-over, pulls stock footage, edits with captions and hands back the video with title, description, tags and thumbnail. It also cuts Shorts from long videos, using Whisper locally to find the best moments.',
    stack: ['Python', 'Claude Code', 'Whisper', 'Manim', 'Pexels API'],
    links: [{ label: 'Source code', url: 'https://github.com/IngridSlytherin/video-creator' }],
    preview: {
      kind: 'image',
      src: '/images/video-creator.png',
      alt: 'The video creator panel showing a finished Short with its title, description and tags',
    },
  },
  {
    id: 'merubb',
    line: 'stores',
    name: 'Merubb',
    station: 'Merubb',
    status: 'Live. Hair care brand.',
    description:
      'The online store for Merubb, a hair care brand whose product lines are inspired by places and rituals around the world. Home page, shop, product pages, an about page and contact, with the brand’s visual identity carried through every page.',
    stack: ['Hostinger Website Builder'],
    links: [{ label: 'Visit the store', url: 'https://merubb.com/' }],
    preview: {
      kind: 'image',
      src: '/images/merubb.webp',
      alt: 'Merubb home page with the Vêneto hair care line: shampoo, conditioner and mask',
    },
  },
  {
    id: 'selena-baby-closet',
    line: 'stores',
    name: 'Selena Baby Closet',
    station: 'Selena Baby Closet',
    status: 'Live. Children’s clothing.',
    description:
      'An online store for minimalist children’s clothes, from newborn to 3 years: rompers, dresses, overalls and sets. Catalogue, size chart, exchanges policy, newsletter and checkout.',
    stack: ['Nuvemshop'],
    links: [{ label: 'Visit the store', url: 'https://selenababycloset.lojavirtualnuvem.com.br/' }],
    preview: {
      kind: 'image',
      src: '/images/selena-baby-closet.webp',
      alt: 'Selena Baby Closet home page with a banner of children wearing a shirt and a dress',
    },
  },
  {
    id: 'cptm-sp',
    line: 'platforms',
    name: 'São Paulo rail status',
    station: 'SP rail status',
    status: 'MVP. Independent, unofficial.',
    description:
      'A status board for the metro and train lines of São Paulo. A NestJS API collects line states through a pluggable provider, stores only meaningful changes in PostgreSQL, keeps collection metadata in Redis and keeps serving if the cache goes down. Next.js shows the board and each line’s history.',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Redis', 'Prisma', 'Docker', 'Nginx'],
    links: [{ label: 'Source code', url: 'https://github.com/IngridSlytherin/cptm-sp' }],
    preview: {
      kind: 'diagram',
      rows: [['Nginx'], ['Next.js', 'NestJS'], ['PostgreSQL', 'Redis']],
    },
  },
  {
    id: 'processos-api',
    line: 'platforms',
    name: 'Court cases API',
    station: 'Court cases API',
    status: 'Study project in Java.',
    description:
      'A REST API for court cases and their filings, written to learn the Java ecosystem. Spring Boot 3 with JPA and Flyway migrations, Bean Validation, global error handling with ProblemDetail, unit tests with JUnit 5 and Mockito, integration tests with MockMvc, Docker Compose and CI.',
    stack: ['Java 17', 'Spring Boot 3', 'JPA', 'Flyway', 'PostgreSQL', 'JUnit 5', 'Docker'],
    links: [{ label: 'Source code', url: 'https://github.com/IngridSlytherin/processos-api' }],
    preview: {
      kind: 'endpoints',
      rows: [
        ['GET', '/processos', 'List cases'],
        ['GET', '/processos/{id}', 'One case with filings'],
        ['POST', '/processos', 'Register a case'],
        ['POST', '/processos/{id}/movimentacoes', 'Add a filing'],
        ['PATCH', '/processos/{id}/arquivar', 'Archive a case'],
      ],
    },
  },
  {
    id: 'framework',
    line: 'platforms',
    name: 'Corporate data framework',
    station: 'Data framework',
    status: 'Open source.',
    description:
      'A full-stack base for internal business systems, with multi-tenancy, role-based access control, an audit log, a dashboard and automated tests.',
    stack: ['React', 'NestJS', 'Prisma', 'PostgreSQL', 'Redis'],
    links: [{ label: 'Source code', url: 'https://github.com/IngridSlytherin/framework' }],
  },
  {
    id: 'ecommerce',
    line: 'platforms',
    name: 'White-label e-commerce',
    station: 'E-commerce',
    status: 'Open source.',
    description:
      'A configurable online store with a setup wizard, storefront, cart, sandbox checkout with Stripe, Mercado Pago and PayPal, and an admin dashboard.',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Tailwind CSS'],
    links: [{ label: 'Source code', url: 'https://github.com/IngridSlytherin/ecommerce' }],
  },
  {
    id: 'mini-seller',
    line: 'tools',
    name: 'Mini Seller console',
    station: 'Mini Seller',
    status: 'Live demo.',
    description: 'Triage leads, filter and sort them, and turn the good ones into opportunities.',
    stack: ['React', 'Tailwind CSS', 'Vite'],
    links: [
      { label: 'Open the demo', url: 'https://ingridslytherin.github.io/mini-seller' },
      { label: 'Source code', url: 'https://github.com/IngridSlytherin/mini-seller' },
    ],
    preview: {
      kind: 'image',
      src: '/images/mini-seller.png',
      alt: 'Mini Seller console with a table of leads, their scores and status',
      fit: 'contain',
    },
  },
  {
    id: 'price-scraper',
    line: 'tools',
    name: 'Phone trade-in price scraper',
    station: 'Price scraper',
    status: 'Open source.',
    description:
      'A headless Selenium bot that collects trade-in quotes for used smartphones in three condition scenarios and loads them into MySQL.',
    stack: ['Python', 'Selenium', 'MySQL'],
    links: [{ label: 'Source code', url: 'https://github.com/IngridSlytherin/price_scrapper' }],
  },
]

export const experience = [
  {
    role: 'Web Developer',
    company: 'Fhits',
    dates: 'Oct 2025 to now',
    description:
      'Maintain and extend internal systems in PHP, JavaScript and MySQL, with Meta API and ChatGPT API integrations.',
  },
  {
    role: 'Junior Web Developer',
    company: 'Ecoassist',
    dates: 'May to Oct 2025',
    description: 'Maintained a legacy CRM in PHP, JavaScript and jQuery, working with GitLab, Docker, SSH and WSL.',
  },
  {
    role: 'Junior Systems Analyst',
    company: 'Fhits',
    dates: 'May 2022 to Jun 2024',
    description:
      'Front-end and back-end work in PHP, JavaScript and Ajax, including Meta API and ChatGPT API integrations.',
  },
]

export const skillGroups = [
  { name: 'Languages', skills: ['TypeScript', 'JavaScript', 'PHP', 'Python', 'Java', 'SQL', 'GLSL', 'HTML', 'CSS'] },
  { name: 'Front end', skills: ['React', 'Next.js', 'Angular', 'Three.js', 'Tailwind CSS', 'Material UI'] },
  { name: 'Back end', skills: ['Node.js', 'NestJS', 'Fastify', 'Colyseus', 'Spring Boot', 'PHP'] },
  { name: 'Data', skills: ['PostgreSQL', 'MySQL', 'Redis', 'SQLite', 'Prisma', 'Flyway'] },
  { name: 'Tools', skills: ['Docker', 'Git', 'GitHub Actions', 'GitLab', 'Linux', 'Playwright', 'Jest', 'Vitest', 'JUnit'] },
  { name: 'Spoken languages', skills: ['Portuguese (native)', 'English (B2 Upper Intermediate, EF SET 60/100)'] },
]

export const contact = {
  message: 'I’m open to remote roles. LinkedIn is the fastest way to reach me.',
}
