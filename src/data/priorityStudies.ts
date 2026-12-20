export type Localized = readonly [string, string]
export type ProjectCapture = {
  title: Localized
  description: Localized
  image: string
  dark?: string
  aspectRatio?: number
}

export type ProjectStudy = {
  name: string
  slug: string
  category: Localized
  description: Localized
  role: Localized
  problem: Localized
  solution: Localized
  result: Localized
  stack: string[]
  accent: string
  cover?: string
  summary?: Localized
  captures: ProjectCapture[]
}

const capture = (folder: string, file: string, title: Localized, description: Localized, darkFile?: string): ProjectCapture => ({
  title, description, image: `/showcase/captures/${folder}/${file}.jpg`, aspectRatio: 1440 / 900,
  ...(darkFile ? { dark: `/showcase/captures/${folder}/${darkFile}.jpg` } : {}),
})

export const priorityStudies: ProjectStudy[] = [
  {
    name: 'OBSERVA / NEXGUARD',
    slug: 'observa',
    summary: ['Detección, alertas y protección de información con IA.', 'Detection, alerts and AI-driven information protection.'],
    cover: '/showcase/captures/observa-demo/dashboard-dark.jpg',
    category: ['Seguridad y monitoreo', 'Security and monitoring'],
    description: ['Plataforma de protección de información que conecta agentes, sedes, reglas de detección y alertas para investigar posibles fugas de datos.', 'An information protection platform connecting agents, sites, detection rules and alerts to investigate potential data leaks.'],
    role: ['Desarrollo frontend de la consola de monitoreo y presentación del producto.', 'Frontend development of the monitoring console and product presentation.'],
    problem: ['Ayudar a equipos de seguridad a interpretar actividad, alertas y evidencias en un contexto de múltiples sedes.', 'Help security teams interpret activity, alerts and evidence across multiple sites.'],
    solution: ['Una consola con alcance por sede, acceso seguro y flujos diferenciados para monitoreo e investigación, junto a una landing que explica cómo se detecta y analiza la actividad.', 'A site-scoped console with secure access and dedicated monitoring and investigation flows, alongside a landing explaining how activity is detected and analyzed.'],
    result: ['Una experiencia que conecta la propuesta de seguridad con el trabajo diario de quienes revisan incidentes.', 'An experience connecting the security proposition with daily incident review.'],
    stack: ['Angular 20', 'TypeScript', 'REST API'],
    accent: '#95cabc',
    captures: [
      capture('observa-demo', 'dashboard-light', ['Centro de control', 'Control center'], ['Captura de la consola con datos ficticios de demostración para visualizar los indicadores y la actividad.', 'Console screenshot with fictional demonstration data to illustrate metrics and activity.'], 'dashboard-dark'),
      capture('observa-demo', 'alerts-light', ['Alertas', 'Alerts'], ['Vista de alertas en el entorno local de demostración.', 'Alerts view in the local demonstration environment.'], 'alerts-dark'),
      capture('observa', 'landing', ['Presentación de Nexguard', 'Nexguard introduction'], ['La propuesta comercial de protección de información.', 'The information protection product introduction.'], 'landing-dark'),
      capture('observa', 'login', ['Acceso a la consola', 'Console access'], ['Entrada a la plataforma de monitoreo por sede.', 'Entry to the site-scoped monitoring platform.'], 'login-dark'),
      capture('observa', 'features', ['Detección e investigación', 'Detection and investigation'], ['La secuencia que conecta las reglas, el análisis y las alertas.', 'The sequence connecting rules, analysis and alerts.'], 'features-dark'),
    ],
  },
  {
    name: 'BARTECH DELIVERY HUB',
    slug: 'delivery-hub',
    summary: ['Proyectos, tareas y coordinación de entregas en un espacio de trabajo.', 'Projects, tasks and delivery coordination in one workspace.'],
    cover: '/showcase/captures/delivery-hub/home-dark.jpg',
    category: ['Gestión de proyectos', 'Project management'],
    description: ['Espacio de trabajo para coordinar proyectos, tareas, comunicación del equipo y entregables a lo largo del ciclo de desarrollo.', 'A workspace for coordinating projects, tasks, team communication and deliverables throughout development.'],
    role: ['Diseño de interfaz y desarrollo frontend de un espacio de trabajo modular.', 'Interface design and frontend development of a modular workspace.'],
    problem: ['Mantener visibles las prioridades, el estado de cada proyecto y las responsabilidades del equipo durante la entrega.', 'Keep priorities, project status and team responsibilities visible throughout delivery.'],
    solution: ['Navegación por espacios de trabajo y proyectos, módulos de seguimiento y componentes compartidos para dar consistencia a la gestión.', 'Workspace and project navigation, tracking modules and shared components for a consistent management experience.'],
    result: ['Un entorno de trabajo que reúne la coordinación diaria y el seguimiento de entregas.', 'A workspace bringing daily coordination and delivery tracking together.'],
    stack: ['Angular 20', 'TypeScript', 'REST API'],
    accent: '#b9a2fb',
    captures: [
      capture('delivery-hub', 'home', ['Espacio de trabajo', 'Workspace'], ['Vista general de la aplicación de gestión.', 'Overview of the management application.'], 'home-dark'),
      capture('delivery-hub', 'projects', ['Proyectos', 'Projects'], ['Navegación orientada al seguimiento de entregas.', 'Navigation centered on delivery tracking.'], 'projects-dark'),
      capture('delivery-hub', 'tasks', ['Tareas', 'Tasks'], ['Organización de las actividades del equipo.', 'Organization of team activities.'], 'tasks-dark'),
    ],
  },
  {
    name: 'BARTECH FIELD',
    slug: 'bartech-field',
    cover: '/showcase/captures/field-app/dashboard-dark.jpg',
    summary: ['Planificación, técnicos y evidencias para operaciones de campo.', 'Planning, technicians and evidence for field operations.'],
    category: ['Operaciones de campo', 'Field operations'],
    description: ['Ecosistema de gestión de operaciones de campo que conecta planificación, técnicos, órdenes, logística, instalaciones y evidencias. Incluye una landing para presentar el SaaS y los servicios de Bartech Field.', 'A field operations ecosystem connecting planning, technicians, work orders, logistics, installations and evidence. It includes a landing presenting the SaaS and Bartech Field services.'],
    role: ['Desarrollo frontend de la plataforma operativa y de la experiencia web de presentación.', 'Frontend development of the operations platform and product website.'],
    problem: ['Dar visibilidad a operaciones distribuidas y a los diferentes procesos que intervienen desde la planificación hasta el cierre.', 'Provide visibility into distributed operations and the processes involved from planning to completion.'],
    solution: ['Módulos especializados para planificación, manifiestos, asignación de equipos, instalaciones y monitoreo, acompañados de una presentación comercial con dos recorridos.', 'Specialized modules for planning, manifests, team assignment, installations and monitoring, supported by a product website with two journeys.'],
    result: ['Una experiencia digital que conecta la preparación del trabajo, su ejecución y la supervisión operativa.', 'A digital experience connecting preparation, execution and operational supervision.'],
    stack: ['Angular 20', 'TypeScript', 'Tailwind CSS', 'REST API'],
    accent: '#93bbff',
    captures: [
      capture('field-app', 'dashboard-light', ['Dashboard gerencial', 'Management dashboard'], ['Centro de comando operativo con indicadores de avance, estados e instalaciones de demostración.', 'Operational command center with demonstration progress, statuses, and installation metrics.'], 'dashboard-dark'),
      capture('field-app', 'projects-demo-light', ['Gestión de proyectos', 'Project management'], ['Listado de proyectos de demostración con sus estados de configuración, actividad y etapas de trabajo.', 'Demonstration project list with setup states, activity, and work stages.'], 'projects-demo-dark'),
      capture('field-app', 'board-detail-light', ['Flujo y etapa del proyecto', 'Project workflow and phase'], ['Tablero interactivo con una etapa seleccionada, su progreso y las acciones asociadas, sobre registros de demostración.', 'Interactive board with a selected phase, its progress, and related actions using demonstration records.'], 'board-detail-dark'),
      capture('field-app', 'board-light', ['Tablero de fases', 'Phase board'], ['Vista de las fases del flujo operativo de un proyecto.', 'Overview of the phases in a project’s operational workflow.'], 'board-dark'),
      capture('field-app', 'sites-light', ['Seguimiento de sedes', 'Site tracking'], ['Indicadores y estados de las sedes en el dashboard operativo con cifras de demostración.', 'Site indicators and statuses in the operational dashboard with demonstration figures.'], 'sites-dark'),
      capture('field-app', 'equipment-light', ['Inventario de equipos', 'Equipment inventory'], ['Inventario de ejemplo con estados de almacén, asignación, configuración, tránsito e instalación.', 'Sample equipment inventory with warehouse, assignment, configuration, transit, and installation states.'], 'equipment-dark'),
      capture('field-app', 'crews-light', ['Gestión de cuadrillas', 'Crew management'], ['Organización de cuadrillas de demostración, disponibilidad y equipos asignados.', 'Organization of demonstration crews, availability, and assigned teams.'], 'crews-dark'),
      capture('field-app', 'manifests-light', ['Manifiestos de transporte', 'Transport manifests'], ['Seguimiento de manifiestos de ejemplo, destinos, estados y entregas de equipamiento.', 'Tracking of sample transport manifests, destinations, statuses, and equipment deliveries.'], 'manifests-dark'),
      capture('field-app', 'clients-light', ['Gestión de clientes', 'Client management'], ['Registro de empresas y responsables de trabajo mediante clientes ficticios de demostración.', 'Company and work-contact records using fictional demonstration clients.'], 'clients-dark'),
      capture('field-app', 'setup-project-light', ['Configuración del proyecto', 'Project setup'], ['Checklist de arranque y configuración base para preparar las fases de una operación.', 'Startup checklist and base configuration for preparing an operation’s phases.'], 'setup-project-dark'),
      capture('field-app', 'home-light', ['Inicio de operaciones', 'Operations home'], ['Navegación hacia los módulos de la aplicación.', 'Navigation to the application modules.'], 'home-dark'),
      capture('field-app', 'login-light', ['Acceso a la aplicación', 'Application access'], ['Interfaz de acceso de la nueva versión operativa.', 'Login interface of the new operational version.'], 'login-dark'),
      capture('bartech-field', 'landing-light', ['Landing · Plataforma SaaS', 'Landing · SaaS platform'], ['Presentación de la plataforma de control de campo.', 'Presentation of the field control platform.'], 'landing-dark'),
      capture('bartech-field', 'features-light', ['Funcionalidades', 'Features'], ['Recorrido por las capacidades de la plataforma.', 'A tour through the platform capabilities.'], 'features-dark'),
      capture('bartech-field', 'services-light', ['Landing · Servicios', 'Landing · Services'], ['Presentación de la metodología y el equipo técnico.', 'Presentation of the methodology and technical team.'], 'services-dark'),
    ],
  },
  {
    name: 'BARTECH',
    slug: 'bartech',
    summary: ['Nueva web corporativa de ingeniería y transformación digital.', 'New corporate website for engineering and digital transformation.'],
    category: ['Sitio corporativo', 'Corporate website'],
    description: ['Nueva web corporativa de Bartech, centrada en ingeniería, transformación digital y soluciones basadas en IA, con navegación por servicios, portafolio y equipo.', 'Bartech’s new corporate website, focused on engineering, digital transformation and AI-based solutions, with services, portfolio and team navigation.'],
    role: ['Desarrollo de la experiencia web, composición visual, animaciones y adaptación responsive.', 'Development of the website experience, visual composition, animations and responsive layouts.'],
    problem: ['Presentar una oferta tecnológica amplia mediante una experiencia coherente, flexible y fácil de explorar.', 'Present a broad technology offering through a coherent, flexible and explorable experience.'],
    solution: ['Un sitio en Astro con navegación multilingüe, cambios de tema, animación de entrada y secciones dedicadas a servicios, trabajos y cultura.', 'An Astro website with multilingual navigation, theme switching, an animated entry and sections for services, work and culture.'],
    result: ['Una presencia institucional renovada que reúne la propuesta de valor y el trabajo de la empresa.', 'A renewed corporate presence bringing together the company’s proposition and work.'],
    stack: ['Astro', 'TypeScript', 'GSAP', 'Lenis', 'Three.js'],
    accent: '#84afff',
    captures: [
      capture('bartech', 'home', ['Inicio', 'Homepage'], ['Presentación de la marca y su propuesta tecnológica.', 'Brand introduction and technology proposition.'], 'home-dark'),
      capture('bartech', 'about', ['Nosotros', 'About'], ['Identidad, equipo y enfoque de Bartech.', 'Bartech’s identity, team and approach.'], 'about-dark'),
      capture('bartech', 'services', ['Servicios', 'Services'], ['Exploración de soluciones tecnológicas.', 'Exploration of technology solutions.'], 'services-dark'),
      capture('bartech', 'portfolio', ['Portafolio', 'Portfolio'], ['Presentación de proyectos y experiencias.', 'Presentation of projects and experiences.'], 'portfolio-dark'),
    ],
  },
  {
    name: 'CRM BARTECH',
    slug: 'crm-bartech',
    summary: ['Leads, oportunidades y licitaciones en una plataforma comercial.', 'Leads, opportunities and procurement in one sales platform.'],
    category: ['Gestión comercial y licitaciones', 'Sales and procurement'],
    description: ['Plataforma de gestión comercial que centraliza leads, empresas, oportunidades, cotizaciones y seguimiento de licitaciones.', 'A sales management platform centralizing leads, companies, opportunities, quotes and procurement tracking.'],
    role: ['Desarrollo frontend de los módulos comerciales, navegación y componentes de interfaz.', 'Frontend development of sales modules, navigation and interface components.'],
    problem: ['Integrar el seguimiento comercial y las licitaciones con procesos y permisos diferentes dentro de una misma herramienta.', 'Integrate sales tracking and procurement with distinct workflows and permissions within one tool.'],
    solution: ['Una arquitectura modular con vistas de búsqueda, seguimiento de negocios, pipeline, permisos de acceso y recursos del asistente.', 'A modular architecture with search, deal tracking, pipeline, access permissions and assistant capabilities.'],
    result: ['Una interfaz comercial organizada alrededor de los flujos de trabajo y el acceso por rol.', 'A sales interface organized around workflows and role-based access.'],
    stack: ['Angular 22', 'TypeScript', 'RxJS', 'REST API'],
    accent: '#92b9f8',
    captures: [
      capture('crm-bartech', 'login', ['Acceso al CRM', 'CRM access'], ['Presentación del entorno de gestión comercial.', 'Introduction to the sales management environment.']),
      capture('crm-demo', 'roles', ['Administración de roles', 'Role administration'], ['Configuración de roles y permisos con la cuenta de prueba del proyecto.', 'Role and permission configuration using the project test account.']),
      capture('crm-bartech', 'recovery', ['Recuperación de acceso', 'Account recovery'], ['Flujo de recuperación de contraseña.', 'Password recovery flow.']),
    ],
  },
  {
    name: 'ZANVO',
    slug: 'zanvo',
    summary: ['Análisis conversacional, tableros y visualización con evidencia.', 'Conversational analytics, dashboards and evidence-based visualization.'],
    cover: '/showcase/captures/zanvo-system/panorama-dark.jpg',
    category: ['Análisis de datos e IA', 'Data analysis and AI'],
    description: ['Plataforma de análisis que conecta conversaciones, archivos, datos y visualizaciones con evidencia, para explorar información y tomar decisiones.', 'An analytics platform connecting conversations, files, data and visualizations with evidence, to explore information and make decisions.'],
    role: ['Diseño y desarrollo frontend de la experiencia de análisis y presentación del producto.', 'Frontend design and development of the analytics experience and product presentation.'],
    problem: ['Convertir fuentes de información complejas en análisis comprensibles, trazables y útiles.', 'Turn complex information sources into understandable, traceable and useful analysis.'],
    solution: ['Espacios de análisis, chat, tableros, componentes de visualización y una landing que explica la conexión entre preguntas, datos y evidencia.', 'Analysis spaces, chat, dashboards, visualization components and a landing explaining the connection between questions, data and evidence.'],
    result: ['Un espacio para explorar datos, visualizar resultados e interpretar el origen de las respuestas.', 'A space to explore data, visualize results and interpret the source of answers.'],
    stack: ['Angular 20', 'TypeScript', 'ECharts', 'Tailwind CSS'],
    accent: '#b3a5ff',
    captures: [
      capture('zanvo-system', 'panorama-light', ['Panorama de costos', 'Cost overview'], ['Vista principal de seguimiento del presupuesto, indicadores y desviaciones con valores de demostración.', 'Main overview of budget tracking, metrics, and variances using demonstration values.'], 'panorama-dark'),
      capture('zanvo-system', 'conversation-light', ['Conversación de análisis', 'Analysis conversation'], ['Espacio del copiloto con una pregunta, hallazgos, límites del análisis y próximos pasos de ejemplo.', 'Copilot workspace with a sample question, findings, analysis limitations, and next steps.'], 'conversation-dark'),
      capture('zanvo-system', 'analysis-light', ['Espacios de análisis', 'Analysis spaces'], ['Organización y filtrado de análisis con proyectos de demostración en distintos estados.', 'Organization and filtering of demonstration analyses across different states.'], 'analysis-dark'),
      capture('zanvo-system', 'dashboards-light', ['Biblioteca de tableros', 'Dashboard library'], ['Gestión de tableros e informes de ejemplo, con sus estados de publicación y seguimiento.', 'Management of sample dashboards and reports, including publication and tracking states.'], 'dashboards-dark'),
      capture('zanvo-system', 'sources-light', ['Fuentes de datos', 'Data sources'], ['Archivos y conexiones de demostración disponibles en la organización.', 'Demonstration files and connections available within the organization.'], 'sources-dark'),
      capture('zanvo-system', 'centers-light', ['Centros de costo', 'Cost centers'], ['Comparación de presupuesto, ejecución y estado de los centros de costo de ejemplo.', 'Comparison of budget, execution, and status across sample cost centers.'], 'centers-dark'),
      capture('zanvo-system', 'center-detail-light', ['Detalle de centro de costo', 'Cost center detail'], ['Desglose de gastos y variación presupuestaria de un centro de costo de demostración.', 'Expense breakdown and budget variance for a demonstration cost center.'], 'center-detail-dark'),
      capture('zanvo-system', 'new-analysis-light', ['Nuevo análisis', 'New analysis'], ['Inicio de una conversación de análisis, con acceso a archivos y contexto.', 'Start of an analysis conversation with access to files and context.'], 'new-analysis-dark'),
      capture('zanvo-system', 'setup-light', ['Configuración de costos', 'Cost setup'], ['Recorrido de configuración inicial de la organización y sus fuentes de datos.', 'Initial setup workflow for the organization and its data sources.'], 'setup-dark'),
      capture('zanvo-bi', 'bi-light', ['Biblioteca visual de BI', 'BI visualization library'], ['Vista de desarrollo con gráficos y datos sintéticos del propio proyecto.', 'Development preview with charts and synthetic data from the project.'], 'bi-dark'),
      capture('zanvo-bi', 'visualizations-light', ['Gráficos de evolución y categorías', 'Trend and category charts'], ['Biblioteca BI con visualizaciones de columnas, líneas y áreas a partir de datos sintéticos.', 'BI library with column, line, and area visualizations using synthetic data.'], 'visualizations-dark'),
      capture('zanvo-bi', 'advanced-charts-light', ['Visualizaciones comparativas', 'Comparative visualizations'], ['Ejemplos de representaciones apiladas y proporciones para comparar métricas.', 'Examples of stacked representations and proportions for comparing metrics.'], 'advanced-charts-dark'),
      capture('zanvo-bi', 'comparison-charts-light', ['Gráficos especializados', 'Specialized charts'], ['Ejemplos de gráficos de cascada, embudo y distribución disponibles en la biblioteca BI.', 'Examples of waterfall, funnel, and distribution charts available in the BI library.'], 'comparison-charts-dark'),
      capture('zanvo', 'login', ['Acceso a Zanvo', 'Zanvo access'], ['Entrada al espacio de análisis.', 'Entry to the analytics workspace.'], 'login-dark'),
      capture('zanvo', 'landing', ['Presentación del producto', 'Product introduction'], ['La propuesta de análisis con evidencia.', 'The evidence-based analytics proposition.'], 'landing-dark'),
      capture('zanvo', 'features', ['Experiencia de análisis', 'Analytics experience'], ['Vista de las capacidades de análisis que presenta la landing.', 'Analytics capabilities presented on the landing.'], 'features-dark'),
    ],
  },
  {
    name: 'SECOND BRAIN',
    slug: 'second-brain',
    summary: ['Notas, ideas, proyectos y calendario en un espacio personal.', 'Notes, ideas, projects and calendar in a personal workspace.'],
    cover: '/showcase/captures/second-brain/today-dark.jpg',
    category: ['Productividad personal', 'Personal productivity'],
    description: ['Espacio personal para reunir ideas, notas, proyectos, acciones y calendario en una experiencia que funciona localmente.', 'A personal workspace to bring together ideas, notes, projects, actions and calendar in a local-first experience.'],
    role: ['Diseño y desarrollo de la interfaz web, interacciones y organización del espacio personal.', 'Design and development of the web interface, interactions and personal workspace organization.'],
    problem: ['Reducir la dispersión de información entre notas, tareas y planes personales sin aumentar la carga cognitiva.', 'Reduce fragmentation between notes, tasks and personal plans while keeping the experience approachable.'],
    solution: ['Un espacio diario, captura rápida, organización de proyectos y áreas, calendario, navegación animada y temas claro y oscuro.', 'A daily space, quick capture, project and area organization, calendar, animated navigation and light and dark themes.'],
    result: ['Una herramienta personal para conectar lo que importa con el siguiente paso de cada día.', 'A personal tool connecting what matters with each day’s next step.'],
    stack: ['Angular 20', 'TypeScript', 'Dexie / IndexedDB', 'GSAP'],
    accent: '#c5e989',
    captures: [
      capture('second-brain', 'today', ['Hoy', 'Today'], ['La vista diaria conecta ideas, acciones y prioridades.', 'The daily view connects ideas, actions and priorities.'], 'today-dark'),
      capture('second-brain', 'projects', ['Proyectos', 'Projects'], ['Organización de ideas, áreas y proyectos personales.', 'Organization of ideas, areas and personal projects.'], 'projects-dark'),
      capture('second-brain', 'notes', ['Notas', 'Notes'], ['Un espacio de escritura y organización de conocimiento.', 'A space for writing and knowledge organization.'], 'notes-dark'),
      capture('second-brain', 'calendar', ['Calendario', 'Calendar'], ['Planificación del tiempo y recordatorios.', 'Time planning and reminders.'], 'calendar-dark'),
      capture('second-brain', 'inbox-light', ['Bandeja de ideas', 'Idea inbox'], ['Captura rápida y organización de ideas pendientes de desarrollar.', 'Quick capture and organization of ideas awaiting development.'], 'inbox-dark'),
      capture('second-brain', 'actions-light', ['Acciones', 'Actions'], ['Vista de próximos pasos personales y tareas pendientes.', 'View of personal next steps and pending tasks.'], 'actions-dark'),
      capture('second-brain', 'journal-light', ['Diario personal', 'Personal journal'], ['Espacio para registrar reflexiones, aprendizajes y momentos del día.', 'Space for recording reflections, lessons, and moments from the day.'], 'journal-dark'),
      capture('second-brain', 'vision-light', ['Visión personal', 'Personal vision'], ['Organización de metas y objetivos de largo plazo.', 'Organization of long-term goals and objectives.'], 'vision-dark'),
    ],
  },
]



