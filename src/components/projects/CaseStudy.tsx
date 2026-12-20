'use client'

import '@fontsource-variable/instrument-sans'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import { Fragment, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight, Home, LayoutGrid } from 'lucide-react'
import { useLang } from '@/lib/LangContext'
import { projectStudies } from '@/data/caseStudies'
import { getCaptureGroups, getProductNarrative } from '@/data/projectNarratives'
import type { ProjectStudy } from '@/data/priorityStudies'
import PortfolioControls from '../editorial/PortfolioControls'
import { useMotionEnabled } from '../editorial/motionPreference'
import CaptureViewer from './CaptureViewer'
import styles from './CaseStudy.module.css'

export default function CaseStudy({ project, children }: { project: ProjectStudy; children?: ReactNode }) {
  const { lang } = useLang()
  const es = lang === 'es'
  const locale = es ? 0 : 1
  const [demoOpen, setDemoOpen] = useState(false)
  const motionEnabled = useMotionEnabled()
  const detailRoot = useRef<HTMLElement>(null)
  const narrative = getProductNarrative(project)
  const { system, website } = getCaptureGroups(project)
  const index = projectStudies.findIndex(study => study.slug === project.slug)
  const previous = projectStudies[index - 1]
  const next = projectStudies[index + 1]
  const returnHref = `/#project-${project.slug}`

  useEffect(() => {
    const root = detailRoot.current
    if (!root || demoOpen || !motionEnabled) return
    let disposed = false
    let cleanup: (() => void) | undefined
    void import('./caseStudyMotion').then(({ mountCaseStudyMotion }) => {
      if (!disposed) cleanup = mountCaseStudyMotion(root)
    }).catch(error => console.warn('Case study motion could not start', error))
    return () => { disposed = true; cleanup?.() }
  }, [project.slug, demoOpen, motionEnabled])

  function toggleDemo(open: boolean) {
    setDemoOpen(open)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <PortfolioControls detail>
      {demoOpen && children ? (
        <>
          <button className={styles.demoReturn} onClick={() => toggleDemo(false)}><ArrowLeft size={18} /> {es ? 'Volver al caso' : 'Back to case'}</button>
          {children}
        </>
      ) : (
        <main ref={detailRoot} id="main-content" className={styles.page} style={{ '--project-accent': project.accent } as CSSProperties}>
          <header className={styles.header}>
            <Link className={styles.headerLink} href="/#intro"><Home size={18} /> <span>{es ? 'Inicio' : 'Home'}</span></Link>
            <Link href="/#intro" className={styles.wordmark}>Kevin <em>Velez.</em></Link>
            <Link href={returnHref} className={styles.headerLink}><LayoutGrid size={17} /> <span>{es ? 'Volver al proyecto' : 'Back to project'}</span></Link>
            <span className={styles.readingProgress} data-case-scroll-progress aria-hidden="true" />
          </header>

          <div className={styles.content}>
            <section className={styles.intro} data-case-intro aria-labelledby="case-title">
              <div>
                <div className={styles.kicker} data-case-kicker><span />{project.category[locale]}</div>
                <h1 id="case-title" aria-label={project.name}>
                  {project.name.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className={styles.titleWord}><span data-case-title-word>{word}</span></span></Fragment>)}
                </h1>
              </div>
              <div className={styles.introCopy}>
                <p data-case-intro-copy>{project.description[locale]}</p>
                <ul className={styles.stack} aria-label={es ? 'Tecnologías' : 'Technologies'}>
                  {project.stack.map(tech => <li key={tech} data-case-tech>{tech}</li>)}
                </ul>
              </div>
            </section>

            <figure className={styles.presentation} data-case-presentation aria-label={es ? 'Presentación web y móvil del producto' : 'Web and mobile product presentation'}>
              <div className={styles.presentationArt} data-case-device-art>
                <div className={styles.deviceGlow} data-case-device-glow aria-hidden="true" />
                <div className={styles.desktopPosition} data-case-desktop-drift>
                  <div className={styles.desktopDevice} data-case-desktop>
                    <div className={styles.desktopTop} aria-hidden="true"><span /><span /><span /><i>{project.name}</i></div>
                    <Image src={narrative.desktop} alt={es ? `Vista web de ${project.name}` : `Desktop view of ${project.name}`} width={1440} height={900} sizes="(max-width: 700px) 95vw, 80vw" priority />
                  </div>
                </div>
                <div className={styles.phonePosition} data-case-phone-drift>
                  <div className={styles.phoneDevice} data-case-phone>
                    <div className={styles.phoneScreen}>
                      <Image src={`/showcase/captures/responsive/${project.slug}.jpg`} alt={es ? `Versión responsive de ${project.name}` : `Responsive version of ${project.name}`} width={390} height={844} sizes="(max-width: 700px) 32vw, 23vw" priority />
                      <span className={styles.phoneCamera} aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
              <figcaption className={styles.presentationCaption} data-case-device-caption><span>{project.name}</span><span>{es ? 'Escritorio / Móvil' : 'Desktop / Mobile'}</span></figcaption>
            </figure>

            <section className={styles.overview} data-case-section="overview" aria-labelledby="overview-title">
              <div>
                <p className={styles.kicker} data-case-kicker><span />{es ? 'Sobre el producto' : 'About the product'}</p>
                <h2 id="overview-title" data-case-heading>{narrative.headline[locale]}</h2>
              </div>
              <div className={styles.overviewCopy}>
                {narrative.overview.map(copy => <p key={copy[0]} data-case-copy>{copy[locale]}</p>)}
              </div>
            </section>

            <section className={styles.features} data-case-section="features" aria-labelledby="features-title">
              <div className={styles.sectionHeading}><h2 id="features-title" data-case-heading>{es ? 'Qué ofrece el producto' : 'What the product offers'}</h2></div>
              <div className={styles.featureGrid}>
                {narrative.features.map(feature => (
                  <article key={feature.title[0]} className={styles.feature} data-case-feature>
                    <span className={styles.featureMark} data-case-feature-mark aria-hidden="true" />
                    <h3>{feature.title[locale]}</h3>
                    <p>{feature.text[locale]}</p>
                  </article>
                ))}
              </div>
            </section>

            {system.length > 0 && <CaptureViewer key={`${project.slug}-system`} captures={system} title={es ? 'Interfaz del sistema' : 'System interface'} es={es} />}
            {website.length > 0 && <CaptureViewer key={`${project.slug}-website`} captures={website} title={es ? (project.slug === 'bartech' ? 'Sitio web' : 'Landing page y sitio web') : (project.slug === 'bartech' ? 'Website' : 'Landing page and website')} es={es} />}

            <section className={styles.story} data-case-section="story" aria-labelledby="story-heading">
              <div><div className={styles.kicker} data-case-kicker><span /> {es ? 'El caso de estudio' : 'The case study'}</div><h2 id="story-heading" data-case-heading>{es ? 'Detrás de la' : 'Behind the'} <em>{es ? 'interfaz.' : 'interface.'}</em></h2></div>
              <div className={styles.storyList}>
                {([
                  [es ? 'El desafío' : 'The challenge', project.problem],
                  [es ? 'Mi aporte' : 'My contribution', project.role],
                  [es ? 'La solución' : 'The solution', project.solution],
                  [es ? 'El resultado' : 'The outcome', project.result],
                ] as const).map(([title, copy], i) => <article key={i} data-case-story-item><h3>{title}</h3><p>{copy[locale]}</p></article>)}
              </div>
            </section>

            {children && (
              <section className={styles.demo} data-case-demo>
                <div><h2>{es ? 'Explora la experiencia' : 'Explore the experience'}</h2><p>{es ? 'Recorre la demostración interactiva del proyecto y descubre sus pantallas.' : 'Explore the interactive project demo and discover its screens.'}</p></div>
                <button type="button" onClick={() => toggleDemo(true)}>{es ? 'Abrir demostración' : 'Open demo'} <ArrowUpRight size={19} /></button>
              </section>
            )}

            <nav className={styles.projectNav} data-case-navigation aria-label={es ? 'Más casos de estudio' : 'More case studies'}>
              {previous ? <Link href={`/projects/${previous.slug}`}><span><ArrowLeft size={16} /> {es ? 'Anterior' : 'Previous'}</span><strong>{previous.name}</strong></Link> : <Link href={returnHref}><span><LayoutGrid size={16} /> {es ? 'Galería' : 'Gallery'}</span><strong>{es ? 'Todos los proyectos' : 'All projects'}</strong></Link>}
              {next ? <Link href={`/projects/${next.slug}`}><span>{es ? 'Siguiente' : 'Next'} <ArrowRight size={16} /></span><strong>{next.name}</strong></Link> : <Link href={returnHref}><span>{es ? 'Galería' : 'Gallery'} <LayoutGrid size={16} /></span><strong>{es ? 'Todos los proyectos' : 'All projects'}</strong></Link>}
            </nav>
            <Link href={returnHref} className={styles.returnLink} data-case-return><LayoutGrid size={17} />{es ? 'Volver a la tarjeta del proyecto' : 'Return to the project card'}</Link>
          </div>
        </main>
      )}
    </PortfolioControls>
  )
}
