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

export const es: Content = {
  lang: 'es',
  htmlLang: 'es-MX',
  path: '/',
  altPath: '/en/',
  title: 'Carlos Díaz Vásquez · Desarrollador de software junior',
  description:
    'Desarrollador junior backend y full stack en Oaxaca, México. Java, Spring Boot, Laravel y React. 2º lugar nacional en HackaTec 2026.',
  ogLocale: 'es_MX',
  ui: {
    skip: 'Saltar al contenido',
    nav: 'Principal',
    langName: 'English',
    langCode: 'EN',
    langLabel: 'Switch to English',
    navProjects: 'Proyectos',
    navExperience: 'Experiencia',
    navAchievements: 'Logros',
    navSkills: 'Habilidades',
    navContact: 'Contacto',
    btnProjects: 'Ver proyectos',
    btnCv: 'Descargar CV',
    btnContact: 'Contacto',
    about: 'Sobre mí',
    projects: 'Proyectos',
    projectsIntro: 'Seis proyectos. Abre cada uno para ver el detalle: qué hice yo, qué hizo el equipo, resultados y repositorios.',
    availLine: 'Oaxaca · Disponible',
    filters: 'Filtrar proyectos',
    fAll: 'Todos',
    fMobile: 'Móvil',
    fSaas: 'SaaS',
    fHack: 'Hackatón',
    fProd: 'En producción',
    contactHire: 'Contratarme',
    contactCode: 'Ver mi código',
    contactMeet: 'Conocerme',
    did: 'Qué hice',
    result: 'Resultado',
    scope: 'Alcance',
    stack: 'Stack',
    repos: 'Repositorios',
    noRepo: 'Repositorio privado: no hay enlace público.',
    experience: 'Experiencia',
    achievements: 'Logros',
    skills: 'Habilidades',
    skillsIntro: 'Ordenadas por evidencia: primero lo que respaldan mis proyectos.',
    contact: 'Contacto',
    contactLead: '¿Buscas un desarrollador junior? Escríbeme.',
    email: 'Correo',
    footer: '© 2026 Carlos Díaz Vásquez',
    top: 'Volver arriba',
    cvEn: 'CV en inglés',
    figure: 'Captura',
    open: 'Ver detalle',
    close: 'Cerrar',
    prevProject: 'Proyecto anterior',
    nextProject: 'Proyecto siguiente',
    pause: 'Pausar rotación de capturas',
    play: 'Reanudar rotación de capturas',
    of: 'de',
    motionPause: 'Pausar animaciones',
    motionPlay: 'Reanudar animaciones',
    themeToDark: 'Cambiar a modo oscuro',
    themeToLight: 'Cambiar a modo claro',
    project: 'Proyecto',
    gallery: 'Capturas del proyecto',
  },
  hero: {
    role: 'Desarrollador de software junior · Backend y Full Stack',
    value:
      'Construyo APIs y aplicaciones web y móviles con Java, Laravel y React. Una plataforma mía está en producción para un cliente real.',
    meta: 'Oaxaca, México · Presencial, híbrido o remoto · Disponible para reubicarme en México',
  },
  about: [
    'Estudio Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Oaxaca (TecNM). Egreso en junio de 2027.',
    'Trabajo sobre todo en backend con Java y Spring Boot y con Laravel, y en interfaces con React.',
    'Gané el 2º lugar nacional en HackaTec – InnovaTecNM 2026 con el reto de Volvo Buses.',
    'Uso Claude Code como asistente de desarrollo.',
  ],
  facts: {
    stackLabel: 'Stack de trabajo',
    stack: ['Java 21', 'Spring Boot', 'PostgreSQL', 'Laravel', 'React', 'TypeScript', 'Docker'],
    focusLabel: 'Enfoque',
    focus: 'APIs REST, seguridad y pruebas automatizadas',
    langLabel: 'Idiomas',
    langs: 'Español (nativo) · Inglés (intermedio)',
  },
  projects: [
    {
      id: 'volvo',
      name: 'Telemetría cibersegura para autobuses',
      tag: 'Reto Volvo Buses · HackaTec – InnovaTecNM 2026 · Equipo de 4 · 2º lugar nacional',
      what: 'Prototipo que captura variables de carrocería de un autobús con un celular, las cifra y las transmite a un backend que las verifica, almacena y muestra en un tablero web.',
      did: [
        'Backend en Java 21 y Spring Boot con arquitectura hexagonal: ingesta, flotas, autenticación y auditoría.',
        'Seguridad: cifrado AES-256-GCM de extremo a extremo, protección contra repetición, JWT con MFA (TOTP) y aislamiento de datos por flota.',
        'Nodo sensor móvil en React Native (Expo) y puente en Python (FastAPI) con cola sin conexión.',
        'Infraestructura con Docker Compose, PKI propia y Mosquitto con TLS 1.3 y mTLS.',
        'Modelo de lenguaje local (Ollama) que explica alertas a partir de reglas, sin IA en la nube.',
      ],
      result:
        'En una prueba automatizada con corte de red y celular simulado se recuperaron 32 de 32 muestras, frente a 22 de 32 sin la cola.',
      scope:
        'El bus CAN y la flota son simulados; no hubo autobús ni hardware real. Los demás módulos fueron trabajo de equipo.',
      highlights: [
        { value: '32 / 32', label: 'muestras recuperadas tras un corte de red, frente a 22 / 32 sin la cola' },
        { value: 'AES-256-GCM', label: 'cifrado de extremo a extremo, con JWT y MFA (TOTP)' },
        { value: '2º lugar', label: 'nacional · HackaTec 2026 · equipo de 4' },
      ],
      stack: ['Java 21', 'Spring Boot', 'PostgreSQL/TimescaleDB', 'React Native (Expo)', 'FastAPI', 'Docker Compose', 'Mosquitto', 'Ollama'],
      links: [{ label: 'App móvil y puente (volvoApp)', href: `${gh}/volvoApp` }],
      shots: [{ src: volvoAud, alt: 'Pantalla de auditoría del tablero: 414 registros verificados en una cadena de hashes íntegra, con una tabla de inicios de sesión correctos y fallidos.' }],
    },
    {
      id: 'reservas',
      name: 'Plataforma de reservas de alquileres vacacionales',
      tag: 'Freelance · Cliente real · En producción · Individual',
      what: 'Plataforma de reservas para cabañas vacacionales en Oaxaca: sitio público, panel de administración, reseñas de huéspedes y sincronización de calendarios con las plataformas de alquiler.',
      did: [
        'Backend en Laravel 12 y PostgreSQL con capa de servicios: la creación de reservas usa transacción y bloqueo de filas (lockForUpdate) para evitar reservas simultáneas de las mismas fechas.',
        'Sincronización de calendarios mediante feeds iCal: importación con Laravel Jobs y Supervisor, y exportación de un .ics por propiedad.',
        'Autorización por roles con 8 políticas y 9 enums de dominio; correos de confirmación y recordatorio de la reserva; reseñas por enlace con token.',
        'Frontend en React 19 y Vite con sitio público, panel de administración y soporte en español e inglés (react-i18next).',
        'Despliegue con Docker y Nginx en un VPS; integración continua con Pint y Larastan en GitHub Actions.',
      ],
      result:
        'Dos repositorios, back y front, con 46 de 48 y 70 de 70 commits míos. 17 archivos de prueba en el backend (autorización de endpoints, disponibilidad, enums, administradores).',
      scope:
        'Código de un cliente: los repositorios son privados. El código se está refactorizando y migrando.',
      highlights: [
        { value: '46 / 48 · 70 / 70', label: 'commits míos en el backend y en el frontend' },
        { value: '17', label: 'archivos de prueba en el backend' },
        { value: '8 + 9', label: 'políticas de autorización y enums de dominio' },
      ],
      stack: ['Laravel 12', 'PHP 8.2', 'PostgreSQL 16', 'React 19', 'Vite', 'react-i18next', 'Docker', 'Nginx', 'Supervisor', 'GitHub Actions'],
      links: [],
      shots: [
        { src: resInicio, alt: 'Página de inicio del sitio público de la plataforma: foto de una cabaña en el bosque y buscador por destino, fechas y huéspedes.', caption: 'Sitio público en producción (capturas del sitio en vivo, sin datos de huéspedes).' },
        { src: resCabana, alt: 'Página de una cabaña con galería de fotos, capacidad, horarios de llegada y salida y precio por noche.' },
        { src: resCal, alt: 'Calendario de disponibilidad con fechas ocupadas tachadas y la estancia mínima de noches.', caption: 'Calendario de disponibilidad: las fechas no disponibles aparecen tachadas.' },
      ],
    },
    {
      id: 'nutrisaas',
      name: 'NutriSaaS',
      tag: 'Proyecto escolar (ITO, Scrum) · Individual · Oct.–Dic. 2026',
      what: 'Plataforma SaaS para consultorios de nutrición: pacientes, agenda, expediente, planes de alimentación y una app móvil para el paciente con progreso y notificaciones push.',
      did: [
        'Todo el sistema, de forma individual: API REST en Spring Boot (JWT con renovación, roles, límites de intentos).',
        'Web en React y app móvil en React Native.',
        'Infraestructura con Docker Compose, Caddy y GitHub Actions: CI, pruebas E2E y despliegue con aprobación manual y reversión.',
      ],
      result: '541 pruebas automatizadas en el backend con 97.6 % de cobertura de líneas (versión 0.3.0).',
      scope: 'Datos de demostración; no hay demo pública. La entrega de notificaciones push en un teléfono real no se ha verificado.',
      highlights: [
        { value: '541', label: 'pruebas automatizadas en el backend (v0.3.0)' },
        { value: '97.6 %', label: 'cobertura de líneas' },
        { value: '4', label: 'repositorios: backend, web, móvil e infraestructura' },
      ],
      stack: ['Java 17', 'Spring Boot 3', 'PostgreSQL', 'Flyway', 'React', 'React Native (Expo)', 'Testcontainers', 'Playwright', 'Docker', 'GitHub Actions'],
      links: [
        { label: 'Backend', href: `${gh}/nutrisaas-backend` },
        { label: 'Web', href: `${gh}/nutrisaas-web` },
        { label: 'App móvil', href: `${gh}/nutrisaas-mobile` },
        { label: 'Infraestructura', href: `${gh}/nutrisaas-infra` },
      ],
      shots: [
        { src: nutriPac, alt: 'Lista de pacientes de NutriSaaS con búsqueda, filtros y paginación; datos de ejemplo.' },
        { src: nutriAge, alt: 'Agenda semanal de NutriSaaS con citas de ejemplo coloreadas por estado.' },
      ],
    },
    {
      id: 'bachesito',
      name: 'BachesITO',
      tag: 'HackaTec 2026 · Equipo · 1er lugar etapa local (ITO)',
      what: 'Plataforma de gestión vial: los ciudadanos reportan baches con foto y el gobierno prioriza cuáles atender primero.',
      did: [
        'API en Laravel con autenticación Sanctum y frontend en React + Vite con mapa operativo (Leaflet/OpenStreetMap).',
        'Análisis de imágenes con IA (OpenAI GPT-4o).',
        'Motor de priorización multicriterio: score ponderado y TOPSIS, con escenarios de pesos personalizables que deben sumar 100.',
        'Proceso ETL de limpieza de reportes, registro de anomalías y exportación a Excel de 5 hojas.',
      ],
      result: '69 de los 87 commits del repositorio del panel de gobierno son míos.',
      highlights: [
        { value: '69 / 87', label: 'commits míos en el panel de gobierno' },
        { value: 'TOPSIS', label: 'priorización multicriterio con pesos que suman 100' },
        { value: '1er lugar', label: 'etapa local (ITO) · HackaTec 2026' },
      ],
      stack: ['Laravel', 'Sanctum', 'React', 'Vite', 'Tailwind CSS', 'Leaflet', 'OpenAI API', 'SQLite'],
      links: [
        { label: 'Panel de gobierno', href: `${gh}/bachesito-gobierno` },
        { label: 'App ciudadana', href: `${gh}/bachesito-ciudadano` },
      ],
      shots: [
        { src: bacMapa, alt: 'Mapa de baches sobre Oaxaca con filtros por prioridad y estado y una lista de reportes con su score.' },
        { src: bacPri, alt: 'Centro de análisis y priorización con escenarios de pesos, filtros e indicadores del ranking TOPSIS.' },
      ],
    },
    {
      id: 'comalli',
      name: 'Comalli',
      tag: 'Proyecto académico · Equipo · Mar.–Abr. 2026',
      what: 'Plataforma SaaS multi-franquicia para restaurantes: menú global, inventario por insumo, punto de venta y pantalla de cocina, con aislamiento de datos por franquicia y sucursal.',
      did: [
        'Estructura de la base de datos (modificadores, cupones, caja) y filtro multi-tenant por franquicia y sucursal.',
        'Interfaces en Vue 3 + Inertia.js: punto de venta (toma de pedidos), mesas, recetas, productos, insumos, personal y paneles de administración.',
        'Controlador de recetas y selección de categorías por franquicia.',
        'Refresco automático (polling) en las vistas operativas.',
      ],
      result: 'Según git blame, unas 7,400 de las 23,000 líneas actuales son mías (32 %), sobre todo en el frontend.',
      highlights: [
        { value: '32 %', label: 'de las líneas actuales son mías (≈ 7,400 de 23,000)' },
        { value: 'Multi-tenant', label: 'aislamiento de datos por franquicia y sucursal' },
        { value: 'POS', label: 'punto de venta, mesas, recetas e inventario' },
      ],
      stack: ['Laravel 12', 'Vue 3', 'Inertia.js', 'Tailwind CSS', 'Sanctum', 'PHPUnit'],
      links: [],
      shots: [
        { src: comPos, alt: 'Dashboard operacional de Comalli con sucursales, mesas libres y ocupadas y órdenes del día.' },
        { src: comProd, alt: 'Productos del menú de una franquicia, con precio base, stock y métricas de inventario.' },
      ],
    },
    {
      id: 'sitciit',
      name: 'SIT-CIIT: telemetría de carga para el Corredor Interoceánico',
      tag: 'HackaTec 2026 · Equipo · Desarrollador principal de la app móvil · 3er lugar regional (Región 5) · Sep. 2026',
      what: 'Sistema que convierte celulares en nodos de telemetría de carga y muestra su estado en un centro de control web con mapa.',
      did: [
        'App en React Native (Expo) que funciona como nodo (sensores, cola sin conexión, MQTT) o como operador (alertas y control remoto con confirmación ACK).',
        'Alertas por impacto, apertura y exceso de velocidad.',
        'Parte del backend en Node.js, Fastify y TypeScript (arquitectura hexagonal, PostgreSQL).',
      ],
      result: '29 de 43 commits de la app móvil y 16 de 28 del backend son míos.',
      highlights: [
        { value: '29 / 43', label: 'commits míos en la app móvil' },
        { value: '16 / 28', label: 'commits míos en el backend' },
        { value: '3er lugar', label: 'regional (Región 5) · HackaTec 2026' },
      ],
      stack: ['React Native (Expo)', 'TypeScript', 'MQTT', 'Fastify', 'PostgreSQL/TimescaleDB', 'Docker Compose'],
      links: [
        { label: 'App móvil', href: `${gh}/sit-ciit-mobile` },
        { label: 'Backend', href: `${gh}/sit-ciit-backend` },
        { label: 'Dashboard', href: `${gh}/sit-ciit-dashboard` },
        { label: 'Infraestructura', href: `${gh}/sit-ciit-infra` },
      ],
      shots: [
        { src: sitMapa, alt: 'Centro de control Zenda: mapa de la Línea Z del Corredor Interoceánico con el estado de la vía y las detecciones de las unidades.', caption: 'Centro de control web del equipo, con datos de desarrollo. Mi parte es la app móvil y el backend; el dashboard es en su mayoría de otros integrantes.' },
        { src: sitEventos, alt: 'Pantalla de eventos del centro de control: eventos críticos sin confirmar, pendientes y alertas de posible volcadura, con el detalle de cada detección.' },
      ],
    },
  ],
  experience: {
    role: 'Full Stack Developer (Freelance)',
    context: 'Plataforma de reservas de alquileres vacacionales',
    place: 'Oaxaca, México',
    status: 'En producción',
    bullets: [
      'Diseñé, desarrollé y desplegué la plataforma en Laravel y React. Está en producción para un cliente real y admite nuevas propiedades. Detalle técnico en el proyecto de arriba.',
      'Implementé la sincronización automática de calendarios externos mediante feeds iCal, con Laravel Jobs y Supervisor, para evitar la sobre-reserva entre plataformas.',
      'Configuré el despliegue con Docker y Nginx en un VPS y automaticé los correos de confirmación y recordatorio de la reserva.',
    ],
    note: 'El código se está refactorizando y migrando.',
  },
  achievements: [
    { place: '2º lugar nacional', detail: 'HackaTec – InnovaTecNM 2026 · Reto Volvo Buses · Puebla, nov. 2026' },
    { place: '3er lugar regional', detail: 'HackaTec – InnovaTecNM 2026 · SIT-CIIT (Región 5)' },
    { place: '1er lugar local', detail: 'HackaTec 2026 · BachesITO (ITO)' },
  ],
  skills: [
    { group: 'Backend', items: 'Java 21 · Spring Boot · Spring Security · Laravel · PHP · Node.js (Fastify) · Python (FastAPI) · APIs REST' },
    { group: 'Frontend y móvil', items: 'React · TypeScript · Vue 3 · Inertia.js · Tailwind CSS · React Native (Expo)' },
    { group: 'Datos', items: 'PostgreSQL · TimescaleDB · SQL · SQLite · Flyway' },
    { group: 'Seguridad', items: 'JWT y MFA (TOTP) · control de acceso por roles · AES-256-GCM · TLS/mTLS y PKI · modelado de amenazas STRIDE' },
    { group: 'Mensajería e IoT', items: 'MQTT · Mosquitto' },
    { group: 'Pruebas', items: 'Testcontainers · ArchUnit · Vitest · Jest · PHPUnit · Playwright' },
    { group: 'Infraestructura', items: 'Docker Compose · Nginx · Caddy · GitHub Actions · Linux · despliegue en VPS' },
    { group: 'IA', items: 'OpenAI API · LLM local (Ollama) · TOPSIS · desarrollo asistido por IA (Claude Code) · Google AI Essentials (Coursera, abr. 2025)' },
    { group: 'Idiomas', items: 'Español (nativo) · Inglés (intermedio: documentación técnica y comunicación profesional)' },
  ],
  cv: { href: '/CV_Carlos_Diaz_Vasquez.pdf', file: 'CV_Carlos_Diaz_Vasquez.pdf' },
};
