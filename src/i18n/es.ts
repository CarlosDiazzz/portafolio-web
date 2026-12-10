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
    stRole: 'Mi rol',
    stFlow: 'Cómo funciona',
    stDecisions: 'Decisiones técnicas',
    stProblem: 'El problema',
    stMine: 'Mi parte',
    stTeam: 'El equipo',
    stLimits: 'Límites actuales',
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
      brand: 'Volvo VAKT',
      sub: 'Telemetría cibersegura para autobuses',
      story: {
        problem: 'El reto de Volvo Buses pedía detectar lo que pasa en la carrocería de un autobús y transmitirlo sin que nadie pueda leerlo, falsificarlo o repetirlo en el camino. Sin autobús disponible, un celular hace de nodo sensor y el bus CAN se simula.',
        mine: [
          'App móvil: sensores, cifrado, emparejamiento por QR y cola sin conexión.',
          'Puente en Python entre el celular y el broker.',
          'Backend: flotas, autenticación, auditoría, explicaciones con IA local y la mayor parte de la telemetría.',
          'Infraestructura: Docker Compose, certificados propios y broker con mTLS.',
        ],
        team: 'Fue un equipo de 4. El resto del equipo hizo, entre otras cosas, el gateway y el simulador del bus, el centro de seguridad, el gemelo 3D y el mantenimiento predictivo. El tablero web lo construimos entre los cuatro.',
        flow: [
          { name: 'Celular', note: 'Mide, cifra cada muestra y la encola' },
          { name: 'Puente', note: 'Reenvía sin poder descifrar' },
          { name: 'Broker MQTT', note: 'Solo entra quien tiene certificado' },
          { name: 'Backend', note: 'Único punto que descifra y verifica' },
          { name: 'Base de datos', note: 'Lecturas y auditoría de solo inserción' },
          { name: 'Tablero', note: 'HTTPS con JWT y segundo factor' },
        ],
        decisions: [
          { title: 'Desconfiar del camino', why: 'El puente y el broker se tratan como si ya estuvieran comprometidos. La muestra va cifrada de extremo a extremo con AES-256-GCM: si alguien la altera, el backend lo detecta y no la guarda.' },
          { title: 'Una clave y un contador por dispositivo', why: 'Cada celular cifra con su propia clave y numera sus muestras. Una muestra repetida se rechaza y se registra como evento de seguridad.' },
          { title: 'Guardar antes de enviar', why: 'Cada muestra se escribe en una cola en disco y solo se borra cuando llega la confirmación. En la prueba con corte de red se recuperaron 32 de 32; sin la cola, 22 de 32.' },
          { title: 'IA local y atada a reglas', why: 'Un modelo local redacta las explicaciones a partir de hechos calculados por reglas, con validadores. Los datos no salen a servicios de IA en la nube.' },
        ],
        limits: [
          'No hubo autobús ni hardware real: el bus CAN y la flota son simulados.',
          'El cifrado en reposo es parcial.',
          'El nivel de sonido se mide en el celular, pero todavía no se transmite.',
        ],
      },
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
      brand: 'Casas Calenda',
      sub: 'Plataforma de reservas de alquileres vacacionales',
      story: {
        "problem": "Rentar cabañas en varias plataformas a la vez provoca el peor error del negocio: dos huéspedes con las mismas fechas. El cliente necesitaba un sitio propio para reservar y un panel que mantuviera los calendarios de acuerdo.",
        "mine": [
          "Backend, frontend y despliegue, de forma individual.",
          "Reservas, sincronización de calendarios, permisos y correos."
        ],
        "team": "Proyecto individual como freelance, para un cliente real.",
        "flow": [
          {
            "name": "Huésped",
            "note": "Consulta disponibilidad y reserva en español o inglés"
          },
          {
            "name": "Sitio en React",
            "note": "También es el panel de administración"
          },
          {
            "name": "API en Laravel",
            "note": "Autoriza y delega en una capa de servicios"
          },
          {
            "name": "PostgreSQL",
            "note": "Reservas con transacción y bloqueo de filas"
          },
          {
            "name": "Trabajos en cola",
            "note": "Importan calendarios iCal y envían correos"
          }
        ],
        "decisions": [
          {
            "title": "Bloquear antes de reservar",
            "why": "La reserva se crea dentro de una transacción y bloquea las filas con lockForUpdate: dos personas no pueden quedarse con las mismas fechas."
          },
          {
            "title": "Un estándar para los calendarios",
            "why": "Se importan y exportan feeds iCal, un .ics por propiedad, para convivir con las plataformas de alquiler."
          },
          {
            "title": "Sincronizar en segundo plano",
            "why": "La importación corre como trabajos de Laravel supervisados, sin hacer esperar a quien navega."
          },
          {
            "title": "Permisos explícitos",
            "why": "Cada recurso protegido se decide en una política según el rol: 8 políticas y 9 enums de dominio."
          }
        ],
        "limits": [
          "El código es de un cliente y los repositorios son privados.",
          "Se está refactorizando y migrando."
        ]
      },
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
      brand: 'NutriSaaS',
      sub: 'Plataforma para consultorios de nutrición',
      story: {
        "problem": "Un consultorio de nutrición lleva pacientes, citas, expediente y planes de alimentación, y el paciente necesita seguir su avance desde el teléfono.",
        "mine": [
          "Todo: API, web, app móvil, infraestructura y pruebas."
        ],
        "team": "Proyecto escolar del Instituto Tecnológico de Oaxaca, con metodología Scrum, hecho de forma individual.",
        "flow": [
          {
            "name": "Web en React",
            "note": "La usa el consultorio"
          },
          {
            "name": "App móvil",
            "note": "El paciente ve progreso y recibe notificaciones"
          },
          {
            "name": "API en Spring Boot",
            "note": "JWT con renovación, roles y límite de intentos"
          },
          {
            "name": "PostgreSQL",
            "note": "Cambios de esquema versionados con Flyway"
          },
          {
            "name": "GitHub Actions",
            "note": "Pruebas y despliegue con aprobación"
          }
        ],
        "decisions": [
          {
            "title": "Probar contra una base real",
            "why": "Las pruebas de integración levantan PostgreSQL con Testcontainers: 541 pruebas y 97.6 % de líneas cubiertas en la versión 0.3.0."
          },
          {
            "title": "Sesiones que se renuevan",
            "why": "El acceso usa JWT con renovación, roles y límite de intentos."
          },
          {
            "title": "Desplegar con freno",
            "why": "El despliegue pide aprobación manual y se puede revertir."
          },
          {
            "title": "Respaldos con un objetivo claro",
            "why": "Un respaldo diario, aceptando perder como máximo 24 horas de datos."
          }
        ],
        "limits": [
          "Los datos son de demostración y no hay demo pública.",
          "No se ha verificado la entrega de notificaciones push en un teléfono real."
        ]
      },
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
      brand: 'BachecITO',
      sub: 'Reporte y priorización de baches',
      story: {
        "problem": "Un municipio recibe muchos reportes de baches y no puede repararlos todos a la vez: hace falta decidir cuáles primero y poder explicar por qué.",
        "mine": [
          "Panel de gobierno: 69 de los 87 commits del repositorio son míos."
        ],
        "team": "Proyecto en equipo para HackaTec 2026. La app ciudadana vive en un repositorio aparte.",
        "flow": [
          {
            "name": "Ciudadano",
            "note": "Reporta el bache con una foto"
          },
          {
            "name": "IA de visión",
            "note": "GPT-4o analiza la imagen"
          },
          {
            "name": "ETL",
            "note": "Limpia reportes y registra anomalías"
          },
          {
            "name": "Priorización",
            "note": "Score ponderado y TOPSIS"
          },
          {
            "name": "Panel y mapa",
            "note": "El gobierno decide qué atender"
          }
        ],
        "decisions": [
          {
            "title": "Dos métodos para priorizar",
            "why": "Un score ponderado y TOPSIS ordenan los reportes según varios criterios a la vez."
          },
          {
            "title": "Pesos que se pueden discutir",
            "why": "Los escenarios de pesos son personalizables y deben sumar 100, así cada prioridad tiene explicación."
          },
          {
            "title": "Limpiar antes de decidir",
            "why": "Un proceso ETL revisa los reportes y deja registrada cada anomalía."
          },
          {
            "title": "Salida para la oficina",
            "why": "Los resultados se exportan a un Excel de cinco hojas."
          }
        ],
        "limits": [
          "Es un prototipo de hackatón.",
          "El entorno usa SQLite."
        ]
      },
      name: 'BachecITO',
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
      brand: 'Comalli',
      sub: 'SaaS multi-franquicia para restaurantes',
      story: {
        "problem": "Una franquicia de restaurantes necesita un menú común, pero cada sucursal maneja su inventario, su caja y sus mesas sin ver los datos de las demás.",
        "mine": [
          "Estructura de base de datos para modificadores, cupones y caja.",
          "Filtro por franquicia y sucursal.",
          "Interfaces: punto de venta, mesas, recetas, productos, insumos y personal."
        ],
        "team": "Proyecto académico en equipo. Según git blame, cerca del 32 % de las líneas actuales son mías, sobre todo en el frontend.",
        "flow": [
          {
            "name": "Mesero",
            "note": "Toma el pedido en el punto de venta"
          },
          {
            "name": "Vue + Inertia",
            "note": "Pantallas sin una API aparte"
          },
          {
            "name": "Laravel",
            "note": "Filtra todo por franquicia y sucursal"
          },
          {
            "name": "Base de datos",
            "note": "Menú global e inventario por insumo"
          },
          {
            "name": "Cocina",
            "note": "Ve los pedidos y actualiza su estado"
          }
        ],
        "decisions": [
          {
            "title": "Aislar por franquicia",
            "why": "Cada consulta se acota a la franquicia y sucursal activas."
          },
          {
            "title": "Una sola aplicación",
            "why": "Inertia.js une Laravel y Vue sin mantener una API separada."
          },
          {
            "title": "Inventario por insumo",
            "why": "Las recetas relacionan cada producto con sus insumos."
          },
          {
            "title": "Refresco automático",
            "why": "Las vistas operativas consultan cada cierto tiempo para mostrar cambios."
          }
        ],
        "limits": [
          "Proyecto académico: no está en producción.",
          "El refresco es por consultas periódicas, no en tiempo real."
        ]
      },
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
      brand: 'Zenda',
      sub: 'SIT-CIIT: telemetría de carga para el Corredor Interoceánico',
      story: {
        "problem": "En el corredor Salina Cruz–Coatzacoalcos hay tramos sin cobertura celular. La carga debe seguirse aunque el equipo pase minutos u horas sin conexión.",
        "mine": [
          "La app móvil, como desarrollador principal.",
          "Parte del backend en Node.js."
        ],
        "team": "Proyecto en equipo para HackaTec 2026. El centro de control web, la infraestructura y el resto del backend fueron trabajo compartido.",
        "flow": [
          {
            "name": "Celular nodo",
            "note": "Sensores y detección de impactos en el propio equipo"
          },
          {
            "name": "Cola local",
            "note": "Guarda y reenvía cuando vuelve la señal"
          },
          {
            "name": "Broker MQTT",
            "note": "Retiene los comandos pendientes"
          },
          {
            "name": "Backend",
            "note": "Valida, quita duplicados y vigila los nodos"
          },
          {
            "name": "Centro de control",
            "note": "Mapa y alertas en vivo"
          }
        ],
        "decisions": [
          {
            "title": "Guardar y reenviar",
            "why": "Cada nodo escribe en una cola SQLite y envía cuando recupera la conexión."
          },
          {
            "title": "Comandos que no se pierden",
            "why": "Cada nodo mantiene su sesión MQTT, así recibe al reconectar lo que se le envió estando fuera de línea."
          },
          {
            "title": "Entregar y deduplicar",
            "why": "Se usa QoS 1 y un identificador por mensaje para descartar repetidos."
          },
          {
            "title": "Series de tiempo sobre Postgres",
            "why": "TimescaleDB permite consultar por rangos sin aprender otro motor."
          }
        ],
        "limits": [
          "Es un prototipo de hackatón que usa celulares como nodos."
        ]
      },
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
    { place: '1er lugar local', detail: 'HackaTec 2026 · BachecITO (ITO)' },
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
