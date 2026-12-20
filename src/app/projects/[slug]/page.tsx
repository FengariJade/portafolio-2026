import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import CaseStudy from '@/components/projects/CaseStudy'
import { priorityStudies } from '@/data/priorityStudies'

const studies = priorityStudies.filter(project => project.slug !== 'bartech' && project.slug !== 'bartech-field')
export const dynamicParams = false

export function generateStaticParams() {
  return studies.map(project => ({ slug: project.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const study = studies.find(project => project.slug === params.slug)
  return study ? { title: `${study.name} | Kevin Velez`, description: study.description[0] } : {}
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const study = studies.find(project => project.slug === params.slug)
  if (!study) notFound()
  return <CaseStudy project={study} />
}
