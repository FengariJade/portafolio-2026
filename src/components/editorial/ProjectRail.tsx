'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCw } from 'lucide-react'
import { useLang } from '@/lib/LangContext'
import { projectStudies } from '@/data/caseStudies'
import { ProjectMotif } from './ProjectDecorations'
import { projectScrollRequest } from './portfolioMotionEvents'
import styles from './Editorial.module.css'

const allProjects = projectStudies

function ProjectCard({ project, index, es }: { project: typeof allProjects[number]; index: number; es: boolean }) {
  const [flipped, setFlipped] = useState(false)
  const frontButton = useRef<HTMLButtonElement>(null)
  const backButton = useRef<HTMLButtonElement>(null)
  const interacted = useRef(false)
  const locale = es ? 0 : 1
  const stack = project.stack
  const description = project.description[locale]
  const summary = project.summary?.[locale] ?? description
  const category = project.category[locale]
  const image = project.cover ?? project.captures[0].image
  const titleId = `project-title-${index}`
  const summaryId = `project-summary-${index}`
  const frontId = `project-front-${index}`
  const backId = `project-back-${index}`

  useEffect(() => {
    if (interacted.current) (flipped ? backButton : frontButton).current?.focus({ preventScroll: true })
  }, [flipped])

  function flip(next: boolean) {
    interacted.current = true
    setFlipped(next)
  }

  return (
    <li data-project-item data-project-slug={project.slug} style={{ '--case-color': project.accent } as React.CSSProperties}>
      <div className={styles.caseTrail} data-case-trail aria-hidden="true">
        <svg viewBox="0 0 480 48" fill="none" preserveAspectRatio="xMidYMid meet">
          <path d={index % 2 === 0 ? 'M8 9h129l29 27h184l29-27h93' : 'M8 36h96l28-27h185l29 27h126'} stroke="currentColor" strokeDasharray="2 6" strokeLinecap="round" />
          <path d="M8 4v10m464 17v10M234 14v20m-10-10h20" stroke="currentColor" opacity=".65" />
          <circle cx="166" cy="36" r="3" fill="currentColor" opacity={index % 2 === 0 ? '1' : '0'} />
          <circle cx="317" cy="9" r="3" fill="currentColor" opacity={index % 2 === 0 ? '0' : '1'} />
          <path d="m240 16 8 8-8 8-8-8z" stroke="currentColor" />
        </svg>
        <span className={styles.mono}>{String(index + 1).padStart(2, '0')} / {es ? 'ESTUDIO' : 'STUDY'}</span>
      </div>
      <article className={styles.caseCard} data-motion-case data-case-flipped={flipped}>
        <div className={styles.caseFlip} data-case-flip>
          <div id={frontId} className={`${styles.caseFace} ${styles.caseFront}`} aria-hidden={flipped}>
            <div className={styles.caseMeta}>
              <span className={styles.mono}>{String(index + 1).padStart(2, '0')} / {category}</span>
              <ProjectMotif index={index} slug={project.slug} />
            </div>
            <div className={styles.caseWindow} data-case-frame>
              <div className={styles.windowTop} aria-hidden="true"><span /><span /><span /></div>
              <div className={styles.caseImage}>
                {image && <Image src={image} alt="" fill sizes="(max-width: 767px) 82vw, min(45vw, 720px)" />}
                <span className={styles.windowSweep} data-window-sweep aria-hidden="true" />
              </div>
            </div>
            <div className={styles.caseStory} data-case-story>
              <h3 id={titleId}><span data-motion-card-title>{project.name}<i data-motion-case-highlight aria-hidden="true" /></span></h3>
              <p id={summaryId}>{summary}</p>
              <div className={styles.caseFooter}>
                <span className={`${styles.mono} ${styles.caseStack}`}>{stack.slice(0, 2).join(' / ')}</span>
                <span className={styles.caseAction} aria-hidden="true"><span>{es ? 'Ver detalles' : 'View details'}</span><span className={styles.caseArrow}><RotateCw size={20} /></span></span>
              </div>
            </div>
            <button ref={frontButton} type="button" className={styles.caseFlipButton} data-case-flip-open onClick={() => flip(true)} tabIndex={flipped ? -1 : 0} aria-label={`${es ? 'Ver detalles de' : 'View details for'} ${project.name}`} aria-describedby={summaryId} aria-controls={backId} aria-expanded={flipped} />
          </div>
          <div id={backId} className={`${styles.caseFace} ${styles.caseBack}`} aria-hidden={!flipped}>
            <div className={styles.caseBackHead}>
              <span className={styles.mono}>{String(index + 1).padStart(2, '0')} / {es ? 'Detalle del caso' : 'Case overview'}</span>
              <button ref={backButton} type="button" className={styles.caseReturn} data-case-flip-close onClick={() => flip(false)} tabIndex={flipped ? 0 : -1} aria-controls={frontId}><ArrowLeft size={16} aria-hidden="true" />{es ? 'Volver' : 'Back'}</button>
            </div>
            <div className={styles.caseBackBody} data-lenis-prevent tabIndex={flipped ? 0 : -1} role="region" aria-label={es ? 'Información del proyecto' : 'Project information'}>
              <h3>{project.name}</h3>
              <h4 className={styles.mono}>{es ? 'Tecnologías' : 'Technologies'}</h4>
              <ul className={styles.caseTechnologies}>{stack.map(technology => <li key={technology}>{technology}</li>)}</ul>
              <h4 className={styles.mono}>{es ? 'Resumen' : 'Overview'}</h4>
              <p>{description}</p>
              <h4 className={styles.mono}>{es ? 'Mi aporte' : 'My contribution'}</h4>
              <p>{project.role[locale]}</p>
            </div>
            <div className={styles.caseBackFooter}>
              <Link href={`/projects/${project.slug}`} prefetch={false} tabIndex={flipped ? 0 : -1} className={styles.caseProjectLink} aria-label={`${es ? 'Ver proyecto' : 'View project'}: ${project.name}`} onClick={event => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                window.history.replaceState(window.history.state, '', `#project-${project.slug}`)
              }}>
                {es ? 'Ver proyecto' : 'View project'} <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </li>
  )
}

export default function ProjectRail() {
  const { lang } = useLang()
  const track = useRef<HTMLUListElement>(null)
  const [{ atStart, atEnd }, setBounds] = useState({ atStart: true, atEnd: false })

  useEffect(() => {
    const rail = track.current
    if (!rail) return
    function updateBounds() {
      if (!rail) return
      const start = rail.scrollLeft <= 1
      const end = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1
      setBounds(previous => previous.atStart === start && previous.atEnd === end ? previous : { atStart: start, atEnd: end })
    }
    const resize = new ResizeObserver(updateBounds)
    function restoreCard() {
      if (!rail) return
      const pin = window.matchMedia('(min-width: 768px) and (min-height: 560px)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (pin) return
      const slug = window.location.hash.slice('#project-'.length)
      if (!window.location.hash.startsWith('#project-')) return
      const cards = Array.from(rail.querySelectorAll<HTMLElement>('[data-project-item]'))
      const index = cards.findIndex(item => item.dataset.projectSlug === slug)
      if (index < 0) return
      const left = window.matchMedia('(min-width: 768px)').matches
        ? Math.floor(index / 2) * (rail.scrollWidth - rail.clientWidth) / Math.max(1, Math.ceil(cards.length / 2) - 1)
        : cards[index].offsetLeft - cards[0].offsetLeft
      rail.scrollTo({ left, behavior: 'instant' })
      window.scrollTo({ top: rail.getBoundingClientRect().top + window.scrollY - 80, behavior: 'instant' })
    }
    updateBounds()
    const frame = requestAnimationFrame(restoreCard)
    window.addEventListener('hashchange', restoreCard)
    resize.observe(rail)
    rail.addEventListener('scroll', updateBounds, { passive: true })
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('hashchange', restoreCard)
      rail.removeEventListener('scroll', updateBounds)
    }
  }, [])

  function step(direction: -1 | 1) {
    const rail = track.current
    if (!rail) return
    const cards = Array.from(rail.querySelectorAll<HTMLElement>('[data-project-item]'))
    if (!cards.length) return
    const firstOffset = cards[0].offsetLeft
    const max = rail.scrollWidth - rail.clientWidth
    const paired = window.matchMedia('(min-width: 768px)').matches
    const pageCount = Math.ceil(cards.length / 2)
    const offsets = paired
      ? Array.from({ length: pageCount }, (_, index) => Math.round(index * max / Math.max(1, pageCount - 1)))
      : cards.map(card => card.offsetLeft - firstOffset)
    const positions = Array.from(new Set(offsets.map(offset => Math.min(max, offset))))
    const next = direction === 1
      ? positions.find(position => position > rail.scrollLeft + 2)
      : positions.reverse().find(position => position < rail.scrollLeft - 2)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (next === undefined) return
    const request = new CustomEvent(projectScrollRequest, { detail: next, cancelable: true })
    if (rail.dispatchEvent(request)) rail.scrollTo({ left: next, behavior: reduce ? 'instant' : 'smooth' })
  }

  return (
    <div className={styles.projectRail} data-project-rail>
      <div className={styles.railTools}>
        <p className={styles.mono}>{String(allProjects.length).padStart(2, '0')} {lang === 'es' ? 'casos de estudio' : 'case studies'}</p>
        <p className={`${styles.mono} ${styles.scrollHint}`}>{lang === 'es' ? 'Desplázate para explorar ↓' : 'Scroll to explore ↓'}</p>
        <div className={styles.railButtons}>
          <button type="button" className={styles.iconButton} disabled={atStart} aria-label={lang === 'es' ? 'Vista anterior' : 'Previous view'} aria-controls="project-track" onClick={() => step(-1)}><ArrowLeft size={18} aria-hidden="true" /></button>
          <button type="button" className={styles.iconButton} disabled={atEnd} aria-label={lang === 'es' ? 'Vista siguiente' : 'Next view'} aria-controls="project-track" onClick={() => step(1)}><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
      <ul
        ref={track}
        id="project-track"
        className={styles.track}
        tabIndex={0}
        data-lenis-prevent-horizontal
        aria-label={lang === 'es' ? 'Carril de proyectos' : 'Project rail'}
        onKeyDown={event => {
          if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
          event.preventDefault()
          step(event.key === 'ArrowLeft' ? -1 : 1)
        }}
      >
        {allProjects.map((project, index) => <ProjectCard key={project.slug} project={project} index={index} es={lang === 'es'} />)}
      </ul>
      <div className={styles.railProgress} aria-hidden="true"><span data-motion-progress /></div>
    </div>
  )
}


