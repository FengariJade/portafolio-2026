'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { useLang } from '@/lib/LangContext'
import styles from './BackToProjects.module.css'

export default function BackToProjects() {
  const { lang } = useLang()
  const slug = usePathname().split('/').filter(Boolean).pop()
  return (
    <Link href={slug ? `/#project-${slug}` : '/#projects'} className={styles.button} aria-label={lang === 'es' ? 'Volver a proyectos' : 'Back to projects'}>
      <ArrowLeft size={20} aria-hidden="true" />
    </Link>
  )
}
