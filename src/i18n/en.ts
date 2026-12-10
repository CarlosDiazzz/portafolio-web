import type { Content } from './types';
import volvoAud from '../assets/capturas/volvo-auditoria.webp';
import nutriPac from '../assets/capturas/nutrisaas-pacientes.webp';
import nutriAge from '../assets/capturas/nutrisaas-agenda.webp';
import bacMapa from '../assets/capturas/bachesito-mapa.webp';
import bacPri from '../assets/capturas/bachesito-priorizacion.webp';
import comPos from '../assets/capturas/comalli-pos.webp';
import comProd from '../assets/capturas/comalli-productos.webp';
import sitMapa from '../assets/capturas/sit-mapa.webp';
import sitEventos from '../assets/capturas/sit-eventos.webp';
import resInicio from '../assets/capturas/reservas-inicio.webp';
import resCabana from '../assets/capturas/reservas-cabana.webp';
import resCal from '../assets/capturas/reservas-calendario.webp';

const gh = 'https://github.com/CarlosDiazzz';

export const en: Content = {
  lang: 'en',
  htmlLang: 'en',
  path: '/en/',
  altPath: '/',
  title: 'Carlos Díaz Vásquez · Junior Software Developer',
  description:
    'Junior backend and full stack developer in Oaxaca, Mexico. Java, Spring Boot, Laravel and React. 2nd place nationally at HackaTec 2026.',
  ogLocale: 'en_US',
  ui: {
    skip: 'Skip to content',
    nav: 'Main',
    langName: 'Español',
    langCode: 'ES',
    langLabel: 'Cambiar a español',
    navProjects: 'Projects',
    navExperience: 'Experience',
    navAchievements: 'Achievements',
    navSkills: 'Skills',
    navContact: 'Contact',
    btnProjects: 'View projects',
    btnCv: 'Download CV',
    btnContact: 'Contact',
    about: 'About',
    projects: 'Projects',
    projectsIntro: 'Six projects. Open each one for the detail: what I did, what the team did, results and repositories.',
    availLine: 'Oaxaca · Available',
    stRole: 'My role',
    stFlow: 'How it works',
    stDecisions: 'Technical decisions',
    stProblem: 'The problem',
    stMine: 'My part',
    stTeam: 'The team',
    stLimits: 'Current limits',
    filters: 'Filter projects',
    fAll: 'All',
    fMobile: 'Mobile',
    fSaas: 'SaaS',
    fHack: 'Hackathon',
    fProd: 'In production',
    contactHire: 'Hire me',
    contactCode: 'See my code',
    contactMeet: 'Get to know me',
    did: 'What I did',
    result: 'Result',
    scope: 'Scope',
    stack: 'Stack',
    repos: 'Repositories',
    noRepo: 'Private repository: no public link.',
    experience: 'Experience',
    achievements: 'Achievements',
    skills: 'Skills',
    skillsIntro: 'Ordered by evidence: first what my projects back up.',
    contact: 'Contact',
    contactLead: 'Looking for a junior developer? Get in touch.',
    email: 'Email',
    footer: '© 2026 Carlos Díaz Vásquez',
    top: 'Back to top',
    cvEn: 'CV in Spanish',
    figure: 'Screenshot',
    open: 'View details',
    close: 'Close',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    pause: 'Pause screenshot rotation',
    play: 'Resume screenshot rotation',
    of: 'of',
    motionPause: 'Pause animations',
    motionPlay: 'Resume animations',
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    project: 'Project',
    gallery: 'Project screenshots',
  },
  hero: {
    role: 'Junior Software Developer · Backend and Full Stack',
    value:
      'I build APIs and web and mobile apps with Java, Laravel and React. One of my platforms is in production for a real client.',
    meta: 'Oaxaca, Mexico · On-site, hybrid or remote · Open to relocating within Mexico',
  },
  about: [
    'I study Computer Systems Engineering at Instituto Tecnológico de Oaxaca (TecNM). I graduate in June 2027.',
    'I work mostly on the backend with Java and Spring Boot and with Laravel, and on interfaces with React.',
    'I won 2nd place nationally at HackaTec – InnovaTecNM 2026 with the Volvo Buses challenge.',
    'I use Claude Code as a development assistant.',
  ],
  facts: {
    stackLabel: 'Working stack',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Laravel', 'React', 'TypeScript', 'Docker'],
    focusLabel: 'Focus',
    focus: 'REST APIs, security and automated testing',
    langLabel: 'Languages',
    langs: 'Spanish (native) · English (intermediate)',
  },
  projects: [
    {
      id: 'volvo',
      brand: 'Volvo VAKT',
      sub: 'Cybersecure telemetry for buses',
      story: {
        problem: 'The Volvo Buses challenge asked to detect what happens on a bus body and transmit it so that nobody can read, forge or replay it along the way. With no bus available, a phone acts as the sensor node and the CAN bus is simulated.',
        mine: [
          'Mobile app: sensors, encryption, QR pairing and offline queue.',
          'Python bridge between the phone and the broker.',
          'Backend: fleets, authentication, audit, local-AI explanations and most of the telemetry.',
          'Infrastructure: Docker Compose, our own certificates and an mTLS broker.',
        ],
        team: 'It was a team of 4. The rest of the team built, among other things, the bus gateway and simulator, the security centre, the 3D twin and predictive maintenance. The four of us built the web dashboard.',
        flow: [
          { name: 'Phone', note: 'Measures, encrypts and queues each sample' },
          { name: 'Bridge', note: 'Relays without being able to decrypt' },
          { name: 'MQTT broker', note: 'Only certificate holders get in' },
          { name: 'Backend', note: 'The only place that decrypts and verifies' },
          { name: 'Database', note: 'Insert-only readings and audit log' },
          { name: 'Dashboard', note: 'HTTPS with JWT and a second factor' },
        ],
        decisions: [
          { title: 'Distrust the path', why: 'The bridge and the broker are treated as already compromised. Samples are encrypted end to end with AES-256-GCM: if anyone alters one, the backend detects it and does not store it.' },
          { title: 'One key and one counter per device', why: 'Each phone encrypts with its own key and numbers its samples. A replayed sample is rejected and logged as a security event.' },
          { title: 'Save before sending', why: 'Each sample is written to an on-disk queue and removed only once acknowledged. In the network-outage test 32 of 32 were recovered; without the queue, 22 of 32.' },
          { title: 'Local AI, tied to rules', why: 'A local model writes the explanations from facts computed by rules, with validators. No data goes to cloud AI services.' },
        ],
        limits: [
          'There was no bus or real hardware: the CAN bus and the fleet are simulated.',
          'Encryption at rest is partial.',
          'Sound level is measured on the phone but not transmitted yet.',
        ],
      },
      name: 'Cybersecure telemetry for buses',
      tag: 'Volvo Buses challenge · HackaTec – InnovaTecNM 2026 · Team of 4 · 2nd place nationally',
      what: 'Prototype that captures bus body variables with a phone, encrypts and sends them to a backend that verifies, stores and displays them on a web dashboard.',
      did: [
        'Backend in Java 21 and Spring Boot with hexagonal architecture: ingestion, fleets, authentication and audit.',
        'Security: end-to-end AES-256-GCM encryption, replay protection, JWT with MFA (TOTP) and per-fleet data isolation.',
        'Mobile sensor node in React Native (Expo) and a Python (FastAPI) bridge with an offline queue.',
        'Infrastructure with Docker Compose, own PKI and Mosquitto with TLS 1.3 and mTLS.',
        'Local language model (Ollama) that explains alerts from rules, with no cloud AI.',
      ],
      result:
        'In an automated test with a network cut and a simulated phone, 32 of 32 samples were recovered, versus 22 of 32 without the queue.',
      scope:
        'The CAN bus and the fleet are simulated; there was no real bus or hardware. The remaining modules were team work.',
      highlights: [
        { value: '32 / 32', label: 'samples recovered after a network cut, versus 22 / 32 without the queue' },
        { value: 'AES-256-GCM', label: 'end-to-end encryption, with JWT and MFA (TOTP)' },
        { value: '2nd place', label: 'national · HackaTec 2026 · team of 4' },
      ],
      stack: ['Java 21', 'Spring Boot', 'PostgreSQL/TimescaleDB', 'React Native (Expo)', 'FastAPI', 'Docker Compose', 'Mosquitto', 'Ollama'],
      links: [{ label: 'Mobile app and bridge (volvoApp)', href: `${gh}/volvoApp` }],
      shots: [{ src: volvoAud, alt: 'Dashboard audit screen: 414 verified records in an intact hash chain, with a table of successful and failed sign-ins.' }],
    },
    {
      id: 'reservas',
      brand: 'Casas Calenda',
      sub: 'Vacation-rental booking platform',
      story: {
        "problem": "Renting cabins on several platforms at once invites the worst mistake in the business: two guests with the same dates. The client needed their own booking site and a panel that keeps calendars in agreement.",
        "mine": [
          "Backend, frontend and deployment, on my own.",
          "Bookings, calendar sync, permissions and emails."
        ],
        "team": "Solo freelance project for a real client.",
        "flow": [
          {
            "name": "Guest",
            "note": "Checks availability and books in Spanish or English"
          },
          {
            "name": "React site",
            "note": "Also the admin panel"
          },
          {
            "name": "Laravel API",
            "note": "Authorises and delegates to a service layer"
          },
          {
            "name": "PostgreSQL",
            "note": "Bookings with a transaction and row locks"
          },
          {
            "name": "Queued jobs",
            "note": "Import iCal calendars and send emails"
          }
        ],
        "decisions": [
          {
            "title": "Lock before booking",
            "why": "A booking is created inside a transaction that locks rows with lockForUpdate: two people cannot take the same dates."
          },
          {
            "title": "A standard for calendars",
            "why": "iCal feeds are imported and exported, one .ics per property, to coexist with rental platforms."
          },
          {
            "title": "Sync in the background",
            "why": "Imports run as supervised Laravel jobs, so nobody browsing has to wait."
          },
          {
            "title": "Explicit permissions",
            "why": "Each protected resource is decided by a policy based on role: 8 policies and 9 domain enums."
          }
        ],
        "limits": [
          "The code belongs to a client and the repositories are private.",
          "It is being refactored and migrated."
        ]
      },
      name: 'Vacation-rental booking platform',
      tag: 'Freelance · Real client · In production · Solo',
      what: 'Booking platform for vacation cabins in Oaxaca: public site, admin panel, guest reviews and calendar sync with rental platforms.',
      did: [
        'Laravel 12 and PostgreSQL backend with a service layer: booking creation uses a transaction and row locking (lockForUpdate) to prevent simultaneous bookings of the same dates.',
        'Calendar sync through iCal feeds: import with Laravel Jobs and Supervisor, and a per-property .ics export.',
        'Role-based authorization with 8 policies and 9 domain enums; booking confirmation and reminder emails; token-link guest reviews.',
        'React 19 and Vite frontend with public site, admin panel and Spanish/English support (react-i18next).',
        'Deployment with Docker and Nginx on a VPS; continuous integration with Pint and Larastan on GitHub Actions.',
      ],
      result:
        'Two repositories, back and front, with 46 of 48 and 70 of 70 commits mine. 17 test files in the backend (endpoint authorization, availability, enums, administrators).',
      scope:
        'Client code: repositories are private. The codebase is being refactored and migrated.',
      highlights: [
        { value: '46 / 48 · 70 / 70', label: 'of the commits are mine in the backend and the frontend' },
        { value: '17', label: 'test files in the backend' },
        { value: '8 + 9', label: 'authorization policies and domain enums' },
      ],
      stack: ['Laravel 12', 'PHP 8.2', 'PostgreSQL 16', 'React 19', 'Vite', 'react-i18next', 'Docker', 'Nginx', 'Supervisor', 'GitHub Actions'],
      links: [],
      shots: [
        { src: resInicio, alt: 'Home page of the public site: photo of a cabin in the forest and a search bar for destination, dates and guests.', caption: 'Public site in production (screenshots of the live site, no guest data).' },
        { src: resCabana, alt: 'Cabin page with photo gallery, capacity, check-in and check-out times and nightly price.' },
        { src: resCal, alt: 'Availability calendar with booked dates struck through and the minimum stay in nights.', caption: 'Availability calendar: unavailable dates appear struck through.' },
      ],
    },
    {
      id: 'nutrisaas',
      brand: 'NutriSaaS',
      sub: 'Platform for nutrition practices',
      story: {
        "problem": "A nutrition practice handles patients, appointments, records and meal plans, and patients need to follow their progress from their phone.",
        "mine": [
          "Everything: API, web, mobile app, infrastructure and tests."
        ],
        "team": "School project at the Instituto Tecnológico de Oaxaca, run with Scrum and built on my own.",
        "flow": [
          {
            "name": "React web",
            "note": "Used by the practice"
          },
          {
            "name": "Mobile app",
            "note": "Patients see progress and get notifications"
          },
          {
            "name": "Spring Boot API",
            "note": "JWT with refresh, roles and rate limits"
          },
          {
            "name": "PostgreSQL",
            "note": "Schema changes versioned with Flyway"
          },
          {
            "name": "GitHub Actions",
            "note": "Tests and approval-gated deployment"
          }
        ],
        "decisions": [
          {
            "title": "Test against a real database",
            "why": "Integration tests start PostgreSQL with Testcontainers: 541 tests and 97.6 % line coverage in version 0.3.0."
          },
          {
            "title": "Sessions that refresh",
            "why": "Access uses JWT with refresh, roles and rate limits."
          },
          {
            "title": "Deploy with a brake",
            "why": "Deployment requires manual approval and can be rolled back."
          },
          {
            "title": "Backups with a clear target",
            "why": "One backup a day, accepting at most 24 hours of data loss."
          }
        ],
        "limits": [
          "Demo data only and no public demo.",
          "Push notification delivery on a real phone has not been verified."
        ]
      },
      name: 'NutriSaaS',
      tag: 'School project (ITO, Scrum) · Solo · Oct.–Dec. 2026',
      what: 'SaaS platform for nutrition practices: patients, scheduling, records, meal plans and a patient mobile app with progress tracking and push notifications.',
      did: [
        'The whole system, solo: Spring Boot REST API (JWT with refresh, roles, rate limiting).',
        'React web app and React Native mobile app.',
        'Infrastructure with Docker Compose, Caddy and GitHub Actions: CI, E2E tests and deployment with manual approval and rollback.',
      ],
      result: '541 automated backend tests with 97.6% line coverage (version 0.3.0).',
      scope: 'Demo data only; no public demo. Push notification delivery on a physical phone has not been verified.',
      highlights: [
        { value: '541', label: 'automated backend tests (v0.3.0)' },
        { value: '97.6 %', label: 'line coverage' },
        { value: '4', label: 'repositories: backend, web, mobile and infrastructure' },
      ],
      stack: ['Java 17', 'Spring Boot 3', 'PostgreSQL', 'Flyway', 'React', 'React Native (Expo)', 'Testcontainers', 'Playwright', 'Docker', 'GitHub Actions'],
      links: [
        { label: 'Backend', href: `${gh}/nutrisaas-backend` },
        { label: 'Web', href: `${gh}/nutrisaas-web` },
        { label: 'Mobile app', href: `${gh}/nutrisaas-mobile` },
        { label: 'Infrastructure', href: `${gh}/nutrisaas-infra` },
      ],
      shots: [
        { src: nutriPac, alt: 'NutriSaaS patient list with search, filters and pagination; sample data.' },
        { src: nutriAge, alt: 'NutriSaaS weekly schedule with sample appointments colored by status.' },
      ],
    },
    {
      id: 'bachesito',
      brand: 'BachecITO',
      sub: 'Pothole reporting and prioritisation',
      story: {
        "problem": "A city receives many pothole reports and cannot fix them all at once: it has to decide which come first and be able to explain why.",
        "mine": [
          "Government panel: 69 of the 87 commits in the repository are mine."
        ],
        "team": "Team project for HackaTec 2026. The citizen app lives in a separate repository.",
        "flow": [
          {
            "name": "Citizen",
            "note": "Reports a pothole with a photo"
          },
          {
            "name": "Vision AI",
            "note": "GPT-4o analyses the image"
          },
          {
            "name": "ETL",
            "note": "Cleans reports and logs anomalies"
          },
          {
            "name": "Prioritisation",
            "note": "Weighted score and TOPSIS"
          },
          {
            "name": "Panel and map",
            "note": "The city decides what to fix"
          }
        ],
        "decisions": [
          {
            "title": "Two ways to prioritise",
            "why": "A weighted score and TOPSIS rank reports across several criteria at once."
          },
          {
            "title": "Weights you can argue about",
            "why": "Weight scenarios are configurable and must add up to 100, so every priority can be explained."
          },
          {
            "title": "Clean before deciding",
            "why": "An ETL process checks reports and records every anomaly."
          },
          {
            "title": "Output for the office",
            "why": "Results export to a five-sheet Excel file."
          }
        ],
        "limits": [
          "It is a hackathon prototype.",
          "The environment uses SQLite."
        ]
      },
      name: 'BachecITO',
      tag: 'HackaTec 2026 · Team · 1st place, local stage (ITO)',
      what: 'Road-management platform: citizens report potholes with a photo and the government decides which to fix first.',
      did: [
        'Laravel API with Sanctum authentication and a React + Vite frontend with an operations map (Leaflet/OpenStreetMap).',
        'Image analysis with AI (OpenAI GPT-4o).',
        'Multi-criteria prioritization engine: weighted score and TOPSIS, with custom weight scenarios that must add up to 100.',
        'ETL process to clean reports, anomaly logging and a 5-sheet Excel export.',
      ],
      result: '69 of the 87 commits in the government-panel repository are mine.',
      highlights: [
        { value: '69 / 87', label: 'commits are mine in the government panel' },
        { value: 'TOPSIS', label: 'multi-criteria prioritization with weights that sum to 100' },
        { value: '1st place', label: 'local stage (ITO) · HackaTec 2026' },
      ],
      stack: ['Laravel', 'Sanctum', 'React', 'Vite', 'Tailwind CSS', 'Leaflet', 'OpenAI API', 'SQLite'],
      links: [
        { label: 'Government panel', href: `${gh}/bachesito-gobierno` },
        { label: 'Citizen app', href: `${gh}/bachesito-ciudadano` },
      ],
      shots: [
        { src: bacMapa, alt: 'Pothole map of Oaxaca with priority and status filters and a list of reports with their score.' },
        { src: bacPri, alt: 'Analysis and prioritization center with weight scenarios, filters and TOPSIS ranking indicators.' },
      ],
    },
    {
      id: 'comalli',
      brand: 'Comalli',
      sub: 'Multi-franchise SaaS for restaurants',
      story: {
        "problem": "A restaurant franchise needs a shared menu, while each branch runs its own inventory, cash register and tables without seeing the others’ data.",
        "mine": [
          "Database structure for modifiers, coupons and cash register.",
          "Franchise and branch filter.",
          "Interfaces: point of sale, tables, recipes, products, supplies and staff."
        ],
        "team": "Academic team project. According to git blame, about 32 % of the current lines are mine, mostly frontend.",
        "flow": [
          {
            "name": "Waiter",
            "note": "Takes the order at the point of sale"
          },
          {
            "name": "Vue + Inertia",
            "note": "Screens without a separate API"
          },
          {
            "name": "Laravel",
            "note": "Filters everything by franchise and branch"
          },
          {
            "name": "Database",
            "note": "Global menu and per-ingredient inventory"
          },
          {
            "name": "Kitchen",
            "note": "Sees orders and updates their status"
          }
        ],
        "decisions": [
          {
            "title": "Isolate by franchise",
            "why": "Every query is scoped to the active franchise and branch."
          },
          {
            "title": "A single application",
            "why": "Inertia.js joins Laravel and Vue without maintaining a separate API."
          },
          {
            "title": "Inventory per ingredient",
            "why": "Recipes link each product to its ingredients."
          },
          {
            "title": "Automatic refresh",
            "why": "Operational views poll periodically to show changes."
          }
        ],
        "limits": [
          "Academic project: not in production.",
          "Refresh is by polling, not real time."
        ]
      },
      name: 'Comalli',
      tag: 'Academic project · Team · Mar.–Apr. 2026',
      what: 'Multi-franchise SaaS platform for restaurants: global menu, ingredient-level inventory, point of sale and kitchen display, with data isolation per franchise and branch.',
      did: [
        'Database structure (modifiers, coupons, cash register) and a multi-tenant filter by franchise and branch.',
        'Vue 3 + Inertia.js interfaces: point of sale (order taking), tables, recipes, products, ingredients, staff and admin dashboards.',
        'Recipes controller and per-franchise category selection.',
        'Automatic refresh (polling) on operational views.',
      ],
      result: 'According to git blame, about 7,400 of the current 23,000 lines are mine (32%), mostly frontend.',
      highlights: [
        { value: '32 %', label: 'of the current lines are mine (≈ 7,400 of 23,000)' },
        { value: 'Multi-tenant', label: 'data isolation per franchise and branch' },
        { value: 'POS', label: 'point of sale, tables, recipes and inventory' },
      ],
      stack: ['Laravel 12', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'Sanctum', 'PHPUnit'],
      links: [],
      shots: [
        { src: comPos, alt: 'Comalli operations dashboard showing branches, free and occupied tables and the day’s orders.' },
        { src: comProd, alt: 'A franchise’s menu products, with base price, stock and inventory metrics.' },
      ],
    },
    {
      id: 'sitciit',
      brand: 'Zenda',
      sub: 'SIT-CIIT: cargo telemetry for the Interoceanic Corridor',
      story: {
        "problem": "The Salina Cruz–Coatzacoalcos corridor has stretches with no mobile coverage. Cargo has to be tracked even if a device spends minutes or hours offline.",
        "mine": [
          "The mobile app, as lead developer.",
          "Part of the Node.js backend."
        ],
        "team": "Team project for HackaTec 2026. The web control centre, the infrastructure and the rest of the backend were shared work.",
        "flow": [
          {
            "name": "Node phone",
            "note": "Sensors and on-device impact detection"
          },
          {
            "name": "Local queue",
            "note": "Stores and forwards when signal returns"
          },
          {
            "name": "MQTT broker",
            "note": "Holds pending commands"
          },
          {
            "name": "Backend",
            "note": "Validates, deduplicates and watches nodes"
          },
          {
            "name": "Control centre",
            "note": "Live map and alerts"
          }
        ],
        "decisions": [
          {
            "title": "Store and forward",
            "why": "Each node writes to a SQLite queue and sends when the connection returns."
          },
          {
            "title": "Commands that are not lost",
            "why": "Each node keeps its MQTT session, so on reconnect it receives what was sent while offline."
          },
          {
            "title": "Deliver and deduplicate",
            "why": "QoS 1 plus an id per message to drop repeats."
          },
          {
            "title": "Time series on Postgres",
            "why": "TimescaleDB allows range queries without learning another engine."
          }
        ],
        "limits": [
          "It is a hackathon prototype using phones as nodes."
        ]
      },
      name: 'SIT-CIIT: cargo telemetry for the Interoceanic Corridor',
      tag: 'HackaTec 2026 · Team · Lead developer of the mobile app · 3rd place, regional (Region 5) · Sep. 2026',
      what: 'System that turns phones into cargo telemetry nodes and shows their status in a web control center with a map.',
      did: [
        'React Native (Expo) app that runs as a node (sensors, offline queue, MQTT) or as an operator (alerts and remote control with ACK confirmation).',
        'Alerts for impact, opening and over-speed.',
        'Part of the backend in Node.js, Fastify and TypeScript (hexagonal architecture, PostgreSQL).',
      ],
      result: '29 of 43 commits in the mobile app and 16 of 28 in the backend are mine.',
      highlights: [
        { value: '29 / 43', label: 'commits are mine in the mobile app' },
        { value: '16 / 28', label: 'commits are mine in the backend' },
        { value: '3rd place', label: 'regional (Region 5) · HackaTec 2026' },
      ],
      stack: ['React Native (Expo)', 'TypeScript', 'MQTT', 'Fastify', 'PostgreSQL/TimescaleDB', 'Docker Compose'],
      links: [
        { label: 'Mobile app', href: `${gh}/sit-ciit-mobile` },
        { label: 'Backend', href: `${gh}/sit-ciit-backend` },
        { label: 'Dashboard', href: `${gh}/sit-ciit-dashboard` },
        { label: 'Infrastructure', href: `${gh}/sit-ciit-infra` },
      ],
      shots: [
        { src: sitMapa, alt: 'Zenda control center: map of Line Z of the Interoceanic Corridor with road status and unit detections.', caption: 'The team’s web control center, with development data. My part is the mobile app and the backend; the dashboard is mostly other members’ work.' },
        { src: sitEventos, alt: 'Control center events screen: unconfirmed critical events, pending events and possible rollover alerts, with the detail of each detection.' },
      ],
    },
  ],
  experience: {
    role: 'Full Stack Developer (Freelance)',
    context: 'Vacation-rental booking platform',
    place: 'Oaxaca, Mexico',
    status: 'In production',
    bullets: [
      'Designed, built and deployed the platform with Laravel and React. It runs in production for a real client and supports adding new properties. Technical detail in the project above.',
      'Implemented automatic sync of external calendars through iCal feeds, with Laravel Jobs and Supervisor, to prevent double bookings across platforms.',
      'Set up Docker and Nginx deployment on a VPS and automated booking confirmation and reminder emails.',
    ],
    note: 'The codebase is being refactored and migrated.',
  },
  achievements: [
    { place: '2nd place, national', detail: 'HackaTec – InnovaTecNM 2026 · Volvo Buses challenge · Puebla, Nov. 2026' },
    { place: '3rd place, regional', detail: 'HackaTec – InnovaTecNM 2026 · SIT-CIIT (Region 5)' },
    { place: '1st place, local', detail: 'HackaTec 2026 · BachecITO (ITO)' },
  ],
  skills: [
    { group: 'Backend', items: 'Java 21 · Spring Boot · Spring Security · Laravel · PHP · Node.js (Fastify) · Python (FastAPI) · REST APIs' },
    { group: 'Frontend and mobile', items: 'React · TypeScript · Vue 3 · Inertia.js · Tailwind CSS · React Native (Expo)' },
    { group: 'Data', items: 'PostgreSQL · TimescaleDB · SQL · SQLite · Flyway' },
    { group: 'Security', items: 'JWT and MFA (TOTP) · role-based access control · AES-256-GCM · TLS/mTLS and PKI · STRIDE threat modeling' },
    { group: 'Messaging and IoT', items: 'MQTT · Mosquitto' },
    { group: 'Testing', items: 'Testcontainers · ArchUnit · Vitest · Jest · PHPUnit · Playwright' },
    { group: 'Infrastructure', items: 'Docker Compose · Nginx · Caddy · GitHub Actions · Linux · VPS deployment' },
    { group: 'AI', items: 'OpenAI API · local LLM (Ollama) · TOPSIS · AI-assisted development (Claude Code) · Google AI Essentials (Coursera, Apr. 2025)' },
    { group: 'Languages', items: 'Spanish (native) · English (intermediate: technical documentation and professional communication)' },
  ],
  cv: { href: '/CV_Carlos_Diaz_Vasquez_EN.pdf', file: 'CV_Carlos_Diaz_Vasquez_EN.pdf' },
};
