import type { Metadata } from 'next'
import CaseStudy from '@/components/projects/CaseStudy'
import { getProjectStudy } from '@/data/caseStudies'

const project = getProjectStudy('bartech-field')
export const metadata: Metadata = { title: `${project.name} | Kevin Velez`, description: project.description[0] }

export default function ProjectPage() {
  return <CaseStudy project={project} />
}
