import { featuredProject, moreProjects } from './portfolio'
import { priorityStudies, type ProjectStudy, type Localized } from './priorityStudies'

const legacyDetails: Record<string, { category: Localized; accent: string; aspectRatio: number; image?: string; extra?: ProjectStudy['captures'] }> = {
  'crm-sat': { category: ['CRM omnicanal', 'Omnichannel CRM'], accent: '#b69dff', aspectRatio: 1842 / 938 },
  hereditatem: {
    category: ['Web + app de gestión', 'Website + management app'], accent: '#d7ac80', image: '/image/projects/hereditatem-preview.jpg', aspectRatio: 1312 / 794,
    extra: [
      { title: ['Identidad y patrimonio', 'Identity and heritage'], description: ['Composición visual de la web de patrimonio cultural.', 'Visual composition of the cultural heritage website.'], image: '/showcase/hereditatem/Hero.png', aspectRatio: 864 / 1821 },
      { title: ['Gestión arqueológica', 'Archaeological management'], description: ['Recursos visuales de la presentación de servicios.', 'Visual resources for the services presentation.'], image: '/showcase/hereditatem/banner_gestion_arqueologica_detalle.png', aspectRatio: 1916 / 821 },
    ],
  },
  dalo: { category: ['Landing de producto', 'Product landing page'], accent: '#f7c94a', aspectRatio: 1536 / 554 },
  intime: { category: ['Landing de producto', 'Product landing page'], accent: '#ff9d75', aspectRatio: 1200 / 630 },
  'nouz-intranet': { category: ['App de productividad', 'Productivity app'], accent: '#91e0c2', aspectRatio: 1838 / 930 },
  'nouz-website': { category: ['Landing de producto', 'Product landing page'], accent: '#96e5f6', aspectRatio: 2670 / 1340 },
}

export const legacyStudies: ProjectStudy[] = [featuredProject, ...moreProjects].map(project => {
  const slug = project.url.split('/').pop()!
  const details = legacyDetails[slug]
  return {
    name: project.name,
    slug,
    category: details.category,
    accent: details.accent,
    description: [project.descEs, project.descEn],
    role: [project.roleEs, project.roleEn],
    problem: [project.problemEs, project.problemEn],
    solution: [project.solutionEs, project.solutionEn],
    result: [project.resultEs, project.resultEn],
    stack: 'techStack' in project ? project.techStack : project.stack,
    captures: [
      {
        title: ['Vista del proyecto', 'Project preview'],
        description: ['Material visual de la interfaz del proyecto.', 'Visual material from the project interface.'],
        image: details.image ?? project.image,
        aspectRatio: details.aspectRatio,
      },
      {
        title: ['Vista de la demostración', 'Demo preview'],
        description: ['Captura de la demostración interactiva disponible dentro del caso de estudio.', 'Screenshot of the interactive demonstration available inside the case study.'],
        image: `/showcase/captures/legacy/${slug}/demo.jpg`,
        aspectRatio: 1440 / 900,
      },
      ...(details.extra ?? []),
    ],
  }
})

const priorityOrder = ['bartech', 'bartech-field', 'zanvo', 'delivery-hub', 'crm-bartech', 'second-brain']

export const projectStudies = [
  ...priorityOrder.map(slug => priorityStudies.find(project => project.slug === slug)!),
  ...legacyStudies,
  ...priorityStudies.filter(project => project.slug === 'observa'),
]

export function getProjectStudy(slug: string) {
  const project = projectStudies.find(study => study.slug === slug)
  if (!project) throw new Error(`Unknown project: ${slug}`)
  return project
}


