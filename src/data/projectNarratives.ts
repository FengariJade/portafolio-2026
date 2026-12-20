import type { Localized, ProjectCapture, ProjectStudy } from './priorityStudies'

type Narrative = {
  headline: Localized
  overview: Localized[]
  features: { title: Localized; text: Localized }[]
  desktop: string
  websiteViews?: string[]
}

const narratives: Record<string, Narrative> = {
  bartech: {
    headline: ['Una identidad digital para la ingeniería del futuro.', 'A digital identity for the future of engineering.'],
    overview: [
      ['La nueva web de Bartech es el punto de entrada a una empresa de tecnología que desarrolla soluciones digitales para organizaciones. Su objetivo es explicar qué hace el equipo, qué problemas puede resolver y cómo convierte desafíos operativos en productos concretos.', 'The new Bartech website is the entry point to a technology company building digital solutions for organizations. It explains what the team does, the problems it can solve, and how it turns operational challenges into tangible products.'],
      ['El recorrido combina una apertura animada, una presentación de la propuesta de valor y páginas dedicadas a servicios, trabajos realizados y cultura de la empresa. La identidad azul, la composición tipográfica y los elementos tridimensionales mantienen continuidad entre secciones y dispositivos.', 'The journey combines an animated opening, a value proposition, and pages dedicated to services, completed work, and company culture. The blue identity, typographic composition, and three-dimensional elements remain coherent across sections and devices.'],
    ],
    features: [
      { title: ['Identidad e inicio', 'Identity and homepage'], text: ['La apertura interactiva introduce la marca y conduce al hero, donde el mensaje comercial y los recursos visuales establecen el tono del sitio.', 'The interactive opening introduces the brand and leads to the hero, where commercial messaging and visual resources establish the tone.'] },
      { title: ['Servicios y portafolio', 'Services and portfolio'], text: ['La navegación permite explorar soluciones tecnológicas y conocer proyectos que dan contexto a las capacidades de la empresa.', 'Navigation lets visitors explore technology solutions and projects that contextualize the company’s capabilities.'] },
      { title: ['Experiencia adaptable', 'Adaptable experience'], text: ['Las rutas multilingües, los temas claro y oscuro y la navegación responsive acompañan distintas preferencias y tamaños de pantalla.', 'Multilingual routes, light and dark themes, and responsive navigation accommodate different preferences and screen sizes.'] },
    ],
    desktop: '/showcase/captures/bartech/home.jpg',
    websiteViews: ['home.jpg', 'about.jpg', 'services.jpg', 'portfolio.jpg'],
  },
  'bartech-field': {
    headline: ['Del trabajo planificado al trabajo en campo.', 'From planned work to field operations.'],
    overview: [
      ['Bartech Field es una plataforma B2B para organizar operaciones de equipos técnicos distribuidos. Conecta a quienes preparan un proyecto, asignan recursos y rutas, ejecutan instalaciones o intervenciones y supervisan las evidencias y resultados.', 'Bartech Field is a B2B platform organizing operations for distributed technical teams. It connects people preparing projects, assigning resources and routes, executing installations or interventions, and supervising evidence and results.'],
      ['La plataforma web funciona como espacio de coordinación. Cada proyecto dispone de fases y módulos para gestionar sedes, equipos, cuadrillas, manifiestos e instalaciones. La landing presenta dos propuestas: el SaaS para organizaciones con su propio equipo y los servicios de operación de Bartech Field.', 'The web platform is a coordination workspace. Each project has phases and modules for managing sites, equipment, crews, manifests, and installations. The landing presents two offerings: SaaS for organizations with their own teams and Bartech Field’s operational services.'],
    ],
    features: [
      { title: ['Preparación de proyectos', 'Project preparation'], text: ['Se configura la estructura, las sedes y los recursos antes de iniciar una operación. Las vistas de gestión distinguen proyectos activos de aquellos que aún requieren configuración.', 'The structure, sites, and resources are configured before work begins. Management views distinguish active projects from those still requiring setup.'] },
      { title: ['Planificación y ejecución', 'Planning and execution'], text: ['La asignación de equipos y rutas se vincula con órdenes de trabajo, manifiestos e instalaciones. Cada módulo corresponde a una fase del proceso operativo.', 'Team and route assignments connect to work orders, manifests, and installations. Each module corresponds to a phase of the operational process.'] },
      { title: ['Supervisión y evidencias', 'Supervision and evidence'], text: ['El monitoreo, la torre de control y las herramientas de calidad ayudan a revisar avances, incidencias y evidencias durante la operación.', 'Monitoring, control tower, and quality tools help review progress, incidents, and evidence during operations.'] },
      { title: ['Presentación comercial', 'Product presentation'], text: ['La landing explica las capacidades de la plataforma y la metodología de los servicios mediante dos recorridos con una identidad visual compartida.', 'The landing explains platform capabilities and service methodology through two journeys with a shared visual identity.'] },
    ],
    desktop: '/showcase/captures/bartech-field/landing-light.jpg',
    websiteViews: ['landing-light.jpg', 'features-light.jpg', 'services-light.jpg'],
  },
  zanvo: {
    headline: ['Preguntas que se convierten en análisis con evidencia.', 'Questions that turn into analysis with evidence.'],
    overview: [
      ['Zanvo es un espacio de análisis que permite conversar sobre datos, incorporar archivos y hojas de cálculo, y transformar respuestas en visualizaciones. Está pensado para personas y equipos que necesitan interpretar fuentes de información complejas y comprender el origen de los resultados.', 'Zanvo is an analytics workspace for discussing data, incorporating files and spreadsheets, and transforming answers into visualizations. It is designed for teams that need to interpret complex sources and understand where results come from.'],
      ['La experiencia organiza el trabajo en organizaciones, espacios de análisis, conversaciones y tableros. El motor de BI dispone de una biblioteca de gráficos y diferentes superficies de presentación para informes, dashboards y respuestas conversacionales.', 'The experience organizes work into organizations, analysis spaces, conversations, and dashboards. The BI engine includes a chart library and different presentation surfaces for reports, dashboards, and conversational responses.'],
    ],
    features: [
      { title: ['Espacios y conversación', 'Spaces and conversation'], text: ['Cada análisis conserva su propio contexto, de modo que las preguntas, los archivos y sus respuestas se mantienen relacionados durante la exploración.', 'Each analysis retains its own context, keeping questions, files, and answers connected during exploration.'] },
      { title: ['Visualización y evidencia', 'Visualization and evidence'], text: ['Los componentes de BI representan resultados con gráficos, tablas e indicadores y permiten explorar la evidencia asociada a cada cálculo.', 'BI components represent results through charts, tables, and indicators and allow exploration of the evidence associated with each calculation.'] },
      { title: ['Control y colaboración', 'Control and collaboration'], text: ['La aplicación contempla organizaciones, espacios compartidos, tableros publicados y configuración de centros de costos.', 'The application includes organizations, shared spaces, published dashboards, and cost-center configuration.'] },
      { title: ['Landing de producto', 'Product landing page'], text: ['El sitio público explica el recorrido desde una pregunta hasta un resultado que puede interpretarse y comprobarse.', 'The public website explains the journey from a question to an interpretable and verifiable result.'] },
    ],
    desktop: '/showcase/captures/zanvo/landing.jpg',
    websiteViews: ['landing.jpg', 'features.jpg'],
  },
  'delivery-hub': {
    headline: ['Un espacio común para coordinar cada entrega.', 'A shared workspace to coordinate every delivery.'],
    overview: [
      ['Bartech Delivery Hub reúne el seguimiento del trabajo que se desarrolla en distintos proyectos. Su estructura de workspace facilita pasar de una visión global del equipo al contexto de una entrega, consultar prioridades y organizar responsabilidades.', 'Bartech Delivery Hub brings together work tracking across projects. Its workspace structure makes it easy to move from a team-wide overview to a delivery context, review priorities, and organize responsibilities.'],
      ['La aplicación incorpora módulos de proyectos, tareas, actividad, comentarios y comunicación. Los componentes compartidos mantienen consistencia entre paneles, listas, formularios y herramientas de seguimiento, facilitando el trabajo cotidiano de los equipos.', 'The application incorporates project, task, activity, comment, and communication modules. Shared components maintain consistency across dashboards, lists, forms, and tracking tools, supporting daily team work.'],
    ],
    features: [
      { title: ['Vista general del workspace', 'Workspace overview'], text: ['El panel de inicio reúne los indicadores y actividad que permiten comprender el estado del trabajo.', 'The home dashboard brings together metrics and activity to understand the state of work.'] },
      { title: ['Proyectos y tareas', 'Projects and tasks'], text: ['Los espacios de proyecto organizan las entregas y las vistas de tareas ayudan a detectar qué actividades requieren seguimiento.', 'Project spaces organize deliveries while task views help identify work requiring follow-up.'] },
      { title: ['Colaboración', 'Collaboration'], text: ['Los comentarios, mensajes, notificaciones y actividad aportan contexto compartido entre los participantes.', 'Comments, messages, notifications, and activity provide shared context among participants.'] },
    ],
    desktop: '/showcase/captures/delivery-hub/home.jpg',
  },
  'crm-bartech': {
    headline: ['Una operación comercial organizada alrededor de sus oportunidades.', 'A commercial operation organized around its opportunities.'],
    overview: [
      ['CRM Bartech centraliza procesos comerciales desde el ingreso de un lead hasta el seguimiento de una oportunidad, una cotización o una relación con una empresa. Incluye el trabajo de licitaciones, con su propio recorrido de búsqueda, evaluación y seguimiento de negocios.', 'CRM Bartech centralizes sales processes from incoming leads to opportunity, quote, and company relationship tracking. It includes procurement work, with its own search, evaluation, and deal-tracking journey.'],
      ['Los módulos y permisos delimitan qué puede consultar y administrar cada perfil. Las bandejas, búsquedas, pipelines y herramientas de gestión mantienen una estructura común que ayuda a diferentes equipos a trabajar con información relevante.', 'Modules and permissions define what each profile can view and manage. Inboxes, searches, pipelines, and management tools share a structure that helps different teams work with relevant information.'],
    ],
    features: [
      { title: ['CRM comercial', 'Sales CRM'], text: ['Leads, contactos, empresas, oportunidades y cotizaciones se organizan como entidades relacionadas para dar continuidad al proceso comercial.', 'Leads, contacts, companies, opportunities, and quotes are organized as related entities to maintain continuity throughout the sales process.'] },
      { title: ['Licitaciones', 'Procurement'], text: ['El módulo permite buscar convocatorias, dar seguimiento a negocios y organizar las fases de cada licitación.', 'The module supports tender searches, deal tracking, and organization of each procurement phase.'] },
      { title: ['Administración y acceso', 'Administration and access'], text: ['Roles, usuarios, equipos y permisos adaptan las herramientas al contexto de trabajo de cada persona.', 'Roles, users, teams, and permissions adapt tools to each person’s work context.'] },
    ],
    desktop: '/showcase/captures/crm-bartech/login.jpg',
  },
  'second-brain': {
    headline: ['Un espacio para pensar, recordar y actuar.', 'A space to think, remember, and act.'],
    overview: [
      ['Second Brain es una aplicación de productividad personal para organizar conocimiento y convertirlo en acciones. Reúne captura de ideas, notas, proyectos, tareas, calendario, diario y visión personal en una experiencia que conserva información localmente.', 'Second Brain is a personal productivity app for organizing knowledge and turning it into action. It brings idea capture, notes, projects, tasks, calendar, journal, and personal vision into an experience that stores information locally.'],
      ['La vista Hoy es el punto de partida para el día; las demás áreas permiten desarrollar ideas, vincularlas con proyectos y volver a encontrarlas. Las transiciones, formas orgánicas, navegación alternativa y ambos temas visuales mantienen una experiencia tranquila y flexible.', 'The Today view is the daily starting point; other areas allow ideas to be developed, connected to projects, and rediscovered. Transitions, organic shapes, alternative navigation, and both visual themes create a calm and flexible experience.'],
    ],
    features: [
      { title: ['Captura y conocimiento', 'Capture and knowledge'], text: ['La bandeja de entrada y las notas permiten registrar ideas rápidamente, desarrollarlas y relacionarlas con el resto del sistema.', 'The inbox and notes allow users to record ideas quickly, develop them, and connect them to the rest of the system.'] },
      { title: ['Proyectos y acciones', 'Projects and actions'], text: ['Los proyectos y áreas organizan objetivos que pueden convertirse en acciones concretas, mientras la vista diaria recupera las prioridades.', 'Projects and areas organize goals that can become concrete actions, while the daily view surfaces priorities.'] },
      { title: ['Calendario y reflexión', 'Calendar and reflection'], text: ['El calendario reúne recordatorios; el diario y la visión permiten registrar reflexiones y objetivos a largo plazo.', 'The calendar brings together reminders; the journal and vision support reflections and long-term goals.'] },
      { title: ['Personalización', 'Personalization'], text: ['Los temas claro y oscuro y el almacenamiento local refuerzan el carácter individual de la aplicación.', 'Light and dark themes and local storage reinforce the individual nature of the application.'] },
    ],
    desktop: '/showcase/captures/second-brain/today.jpg',
  },
  'crm-sat': {
    headline: ['Conversaciones y atención centralizadas.', 'Centralized conversations and customer service.'],
    overview: [
      ['CRM-SAT es una plataforma empresarial omnicanal pensada para equipos de atención que responden a clientes desde múltiples medios. Reúne conversaciones procedentes de WhatsApp, Telegram, webchat, correo y llamadas en un entorno de trabajo común.', 'CRM-SAT is an omnichannel enterprise platform designed for support teams responding across multiple channels. It brings conversations from WhatsApp, Telegram, webchat, email, and calls into a shared workspace.'],
      ['El reto visual está en la densidad de información: cada conversación tiene un contexto, un responsable y un estado. La experiencia conecta el panel de conversaciones con los detalles del cliente y las acciones disponibles.', 'The visual challenge centers on information density: each conversation has context, an owner, and a status. The experience connects the conversation panel with customer details and available actions.'],
    ],
    features: [
      { title: ['Bandeja omnicanal', 'Omnichannel inbox'], text: ['La lista de conversaciones permite alternar entre canales y consultar el historial de atención.', 'The conversation list allows switching channels and reviewing support history.'] },
      { title: ['Contexto del cliente', 'Customer context'], text: ['El detalle de contacto y los estados de seguimiento acompañan el diálogo para facilitar decisiones durante la atención.', 'Contact details and follow-up states accompany conversations to support decisions during service.'] },
      { title: ['Supervisión', 'Supervision'], text: ['Los paneles y herramientas de seguimiento ofrecen una lectura visual de la actividad del equipo.', 'Dashboards and tracking tools provide a visual overview of team activity.'] },
    ],
    desktop: '/showcase/captures/legacy/crm-sat/demo.jpg',
  },
  hereditatem: {
    headline: ['Patrimonio cultural, servicios y gestión.', 'Cultural heritage, services, and management.'],
    overview: [
      ['Hereditatem ofrece servicios relacionados con la arqueología y la conservación cultural. El proyecto reúne una web institucional orientada a presentar sus especialidades y una aplicación independiente que acompaña la gestión interna.', 'Hereditatem offers archaeology and cultural conservation services. The project combines a corporate website presenting its specialties with a separate application supporting internal management.'],
      ['La web utiliza fotografías territoriales, composición editorial y recursos visuales que comunican el valor del patrimonio. La navegación permite descubrir áreas de servicio y conocer el enfoque del equipo.', 'The website uses landscape photography, editorial composition, and visual resources that communicate the value of heritage. Navigation helps visitors discover service areas and learn about the team’s approach.'],
    ],
    features: [
      { title: ['Web institucional', 'Corporate website'], text: ['Presenta la identidad, misión y áreas de trabajo de la empresa mediante un recorrido visual accesible.', 'Presents the company identity, mission, and areas of work through an accessible visual journey.'] },
      { title: ['Servicios especializados', 'Specialized services'], text: ['Las páginas permiten explorar gestión arqueológica, museografía, contenidos y otros servicios técnicos.', 'Pages let visitors explore archaeological management, museum content, and other technical services.'] },
      { title: ['Aplicación de gestión', 'Management application'], text: ['La herramienta de gestión tiene un acceso independiente y forma parte de la presencia digital de Hereditatem.', 'The management tool has a separate access point and forms part of Hereditatem’s digital presence.'] },
    ],
    desktop: '/showcase/captures/legacy/hereditatem/demo.jpg',
    websiteViews: ['hereditatem-preview.jpg', 'demo.jpg', 'Hero.png', 'banner_gestion_arqueologica_detalle.png'],
  },
  dalo: {
    headline: ['Conectar necesidades cotidianas con quienes pueden resolverlas.', 'Connecting everyday needs with people who can solve them.'],
    overview: [
      ['Dalo es una propuesta de marketplace que conecta a personas que necesitan servicios con profesionales de diferentes oficios. La landing explica cómo funciona la plataforma para ambos públicos, qué categorías existen y cómo iniciar cada recorrido.', 'Dalo is a marketplace concept connecting people who need services with professionals in different trades. The landing explains how the platform works for both audiences, available categories, and how to start each journey.'],
      ['La presentación utiliza una identidad amarilla y azul, referencias a la experiencia móvil y componentes interactivos para explorar categorías y cambiar de perfil. Los recorridos de clientes y profesionales responden a sus necesidades respectivas.', 'The presentation uses a yellow and blue identity, mobile experience references, and interactive components to explore categories and change profiles. Customer and professional journeys address their respective needs.'],
    ],
    features: [
      { title: ['Recorrido del cliente', 'Customer journey'], text: ['La presentación guía al usuario desde una necesidad hacia las categorías y la búsqueda de un profesional.', 'The presentation guides users from a need toward categories and finding a professional.'] },
      { title: ['Recorrido profesional', 'Professional journey'], text: ['La propuesta para profesionales muestra cómo ofrecer servicios y participar en la plataforma.', 'The professional journey explains how to offer services and participate in the platform.'] },
      { title: ['Diseño móvil', 'Mobile design'], text: ['Las pantallas y recursos responsive ayudan a comprender la experiencia de ambos perfiles.', 'Screens and responsive resources help communicate the experience of both profiles.'] },
    ],
    desktop: '/showcase/captures/legacy/dalo/demo.jpg',
    websiteViews: ['demo.jpg'],
  },
  intime: {
    headline: ['El ecosistema que conecta personas, asistencia y evidencia.', 'The ecosystem connecting people, attendance, and evidence.'],
    overview: [
      ['InTime es un ecosistema de control de asistencia que presenta soluciones para registrar, supervisar y administrar la asistencia del personal. La web explica cómo participan reconocimiento facial, ubicación y herramientas de administración en un mismo flujo.', 'InTime is an attendance-control ecosystem presenting solutions for recording, supervising, and managing workforce attendance. The website explains how facial recognition, location, and administration tools participate in a common workflow.'],
      ['La landing combina fotografía, movimiento, acentos naranja y secciones que muestran la relación entre InTime Web, Tick, Admin y Face. Su composición permite comprender el ecosistema antes de entrar en detalles de cada producto.', 'The landing combines photography, motion, orange accents, and sections showing how InTime Web, Tick, Admin, and Face relate. Its composition helps visitors understand the ecosystem before individual product details.'],
    ],
    features: [
      { title: ['Marcación y ubicación', 'Clock-ins and location'], text: ['Presentación de herramientas para registrar asistencia y vincularla con información del contexto de trabajo.', 'Presentation of tools for recording attendance and linking it to work context.'] },
      { title: ['Identidad y supervisión', 'Identity and supervision'], text: ['Los módulos de reconocimiento y gestión administrativa muestran cómo se relacionan las personas y sus registros.', 'Recognition and administrative modules show how people and attendance records relate.'] },
      { title: ['Ecosistema de productos', 'Product ecosystem'], text: ['La página permite recorrer cada producto dentro de una narrativa común.', 'The page lets visitors explore each product within a shared narrative.'] },
    ],
    desktop: '/showcase/captures/legacy/intime/demo.jpg',
    websiteViews: ['demo.jpg', 'og.png'],
  },
  'nouz-intranet': {
    headline: ['Un asistente personal para organizar lo cotidiano.', 'A personal assistant for everyday organization.'],
    overview: [
      ['NOUZ Intranet es el área interna de una propuesta de productividad que reúne tareas, notas, calendarios y recordatorios. Su concepto es ayudar a organizar la vida cotidiana desde un espacio amigable.', 'NOUZ Intranet is the internal area of a productivity concept bringing together tasks, notes, calendars, and reminders. Its concept is to help organize everyday life through a friendly workspace.'],
      ['La identidad utiliza formas suaves, colores luminosos y un asistente visual que acompaña la experiencia. Las vistas se estructuran mediante paneles y módulos que priorizan la lectura rápida y la recuperación de información.', 'The identity uses soft shapes, bright colors, and a visual assistant accompanying the experience. Views are structured through panels and modules prioritizing quick reading and information retrieval.'],
    ],
    features: [
      { title: ['Inicio personal', 'Personal homepage'], text: ['El resumen diario ofrece información útil, recordatorios y accesos a las diferentes áreas de trabajo.', 'The daily overview presents useful information, reminders, and workspace shortcuts.'] },
      { title: ['Organización', 'Organization'], text: ['Calendario, notas y tareas conforman espacios diferenciados con un lenguaje visual compartido.', 'Calendar, notes, and tasks form distinct spaces with a shared visual language.'] },
      { title: ['Asistente visual', 'Visual assistant'], text: ['Los recursos gráficos y la narrativa de asistencia acompañan la navegación y las acciones.', 'Graphic resources and the assistance narrative accompany navigation and actions.'] },
    ],
    desktop: '/showcase/captures/legacy/nouz-intranet/demo.jpg',
  },
  'nouz-website': {
    headline: ['Una presentación que hace visible el valor de organizarse.', 'A presentation that makes the value of organization visible.'],
    overview: [
      ['La web de NOUZ presenta una herramienta de productividad personal y su asistente. La landing explica los beneficios de reunir tareas, recordatorios y organización en una experiencia atractiva y fácil de comprender.', 'The NOUZ website presents a personal productivity tool and assistant. The landing explains the benefits of bringing tasks, reminders, and organization into an attractive and understandable experience.'],
      ['La identidad utiliza colores vibrantes, composiciones tipográficas y recursos tridimensionales del asistente. Las secciones acompañan al visitante desde la propuesta inicial hasta las funcionalidades y los planes ilustrativos del producto.', 'The identity uses vibrant colors, typographic compositions, and three-dimensional assistant assets. Sections guide visitors from the initial proposition to features and illustrative product plans.'],
    ],
    features: [
      { title: ['Propuesta de valor', 'Value proposition'], text: ['El hero introduce el asistente y comunica cómo puede ayudar a liberar espacio mental.', 'The hero introduces the assistant and communicates how it can help free mental space.'] },
      { title: ['Funcionalidades y planes', 'Features and plans'], text: ['Las secciones permiten descubrir capacidades y entender las opciones del producto.', 'Sections allow visitors to discover capabilities and understand product options.'] },
      { title: ['Identidad y movimiento', 'Identity and motion'], text: ['La combinación de ilustración, recursos visuales y animación sostiene una experiencia reconocible.', 'The combination of illustration, visual resources, and animation maintains a recognizable experience.'] },
    ],
    desktop: '/showcase/captures/legacy/nouz-website/demo.jpg',
    websiteViews: ['nouz1.webp', 'demo.jpg'],
  },
  observa: {
    headline: ['Una consola para comprender la actividad de seguridad.', 'A console for understanding security activity.'],
    overview: [
      ['Observa, presentado comercialmente como Nexguard, es un sistema de protección de información y monitoreo para organizaciones. Conecta agentes instalados en equipos, sedes, políticas y reglas de detección con una consola de investigación que ayuda a revisar actividad y señales que requieren atención.', 'Observa, commercially presented as Nexguard, is an information protection and monitoring system. It connects device agents, sites, policies, and detection rules with an investigation console for reviewing activity and signals requiring attention.'],
      ['La consola organiza la información en un centro de control, alertas, incidentes, equipos y vistas de actividad. El alcance por sede y los permisos delimitan el contexto consultable. La landing explica cómo se relacionan las reglas, el análisis y la investigación.', 'The console organizes information into a control center, alerts, incidents, devices, and activity views. Site scope and permissions define accessible context. The landing explains how rules, analysis, and investigation are connected.'],
    ],
    features: [
      { title: ['Centro de control', 'Control center'], text: ['La vista general permite observar eventos recibidos, equipos conectados, incidentes pendientes y actividad por fecha y severidad.', 'The overview shows received events, connected devices, pending incidents, and activity by date and severity.'] },
      { title: ['Alertas e investigación', 'Alerts and investigation'], text: ['Los flujos de detección e incidentes permiten consultar evidencias, clasificar prioridades y documentar el seguimiento de eventos.', 'Detection and incident flows allow users to consult evidence, prioritize cases, and document event review.'] },
      { title: ['Sedes, agentes y políticas', 'Sites, agents, and policies'], text: ['La configuración organiza dispositivos, reglas y fuentes de actividad según cada sede y los permisos establecidos.', 'Configuration organizes devices, rules, and activity sources according to each site and established permissions.'] },
      { title: ['Landing Nexguard', 'Nexguard landing page'], text: ['El sitio público explica las capacidades, el proceso de detección y sus controles mediante una presentación independiente de la consola.', 'The public website explains capabilities, the detection process, and controls through a presentation separate from the console.'] },
    ],
    desktop: '/showcase/captures/observa/landing.jpg',
    websiteViews: ['landing.jpg', 'features.jpg'],
  },
}

export function getProductNarrative(project: ProjectStudy) {
  return narratives[project.slug]
}

export function getCaptureGroups(project: ProjectStudy) {
  const narrative = getProductNarrative(project)
  const website = new Set(narrative.websiteViews ?? [])
  const isWebsite = (capture: ProjectCapture) => website.has(capture.image.split('/').pop()!)
  const responsive: ProjectCapture = {
    title: ['Versión móvil', 'Mobile version'],
    description: ['Captura en formato vertical de la interfaz responsive.', 'Portrait screenshot of the responsive interface.'],
    image: `/showcase/captures/responsive/${project.slug}.jpg`,
    aspectRatio: 390 / 844,
    ...(['bartech', 'bartech-field', 'zanvo', 'delivery-hub', 'second-brain', 'observa'].includes(project.slug) ? { dark: `/showcase/captures/responsive/${project.slug}-dark.jpg` } : {}),
  }
  const system = project.captures.filter(capture => !isWebsite(capture))
  const landing = project.captures.filter(isWebsite)
  if (website.has(narrative.desktop.split('/').pop()!)) landing.push(responsive)
  else system.push(responsive)
  return { system, website: landing }
}
