'use client'

import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight } from 'lucide-react'
import { designWork } from '@/data/designWork'
import { useLang } from '@/lib/LangContext'
import BackgroundSections from './BackgroundSections'
import ContactForm from './ContactForm'
import PortfolioControls from './PortfolioControls'
import { DesignTitle, ProjectTitleAccents } from './ProjectDecorations'
import ProjectRail from './ProjectRail'
import PrismArtwork from './PrismArtwork'
import ScrollHint from './ScrollHint'
import SectionIndex from './SectionIndex'
import { portfolioContact } from './portfolioContact'
import styles from './Editorial.module.css'

function ConstructionDiagram({ isEs }: { isEs: boolean }) {
  return (
    <figure className={styles.diagram}>
      <svg viewBox="0 0 400 240" fill="none" aria-hidden="true">
        <g stroke="currentColor" opacity=".3">
          <path d="M42 37h316v166H42zM42 120h316M200 37v166M65 60h270v120H65z" strokeDasharray="4 5" />
          <path d="M42 25h316m-316-5v10m316-10v10M30 37v166m-5-166h10m-10 166h10" />
          <circle cx="200" cy="120" r="83" />
          <circle cx="200" cy="120" r="60" />
        </g>
        <g stroke="currentColor" strokeWidth="2">
          <path d="m144 95 67-24 49 33-16 44-67 24-49-33zm26 15 39-14 25 17-9 23-39 14-25-17zm-26-15 26 15m41-39-2 25m51 8-26 9m10 35-19-12m-48 36 9-22m-58-11 33-6" />
        </g>
        <g fill="currentColor" fontSize="10" fontFamily="monospace">
          <text x="190" y="17">4×</text>
          <text x="12" y="124">2×</text>
          <text x="315" y="222">[ SVG ]</text>
        </g>
      </svg>
      <figcaption className={styles.mono}>{isEs ? 'Figura 01 / Símbolo y ejes de construcción' : 'Figure 01 / Mark and construction axes'}</figcaption>
    </figure>
  )
}

export default function EditorialPortfolio() {
  const { lang } = useLang()
  const es = lang === 'es'

  return (
    <PortfolioControls>
      <main id="main-content">
        <div className={styles.heroPortal} data-hero-portal aria-hidden="true">
          <div className={styles.heroPortalField} data-portal-field />
        </div>
        <section id="intro" className={styles.hero} aria-labelledby="hero-title">
          <div className={styles.heroComposition} data-hero-composition>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow} data-hero-enter><span aria-hidden="true" /> {es ? 'FRONTEND DEVELOPER / DISEÑADOR UI/UX' : 'FRONTEND DEVELOPER / UI/UX DESIGNER'}</p>
              <h1 id="hero-title" className={styles.heroName}><span data-hero-line data-portal-gap="Ke">Kevin</span>{' '}<em data-hero-line>Velez<span>.</span></em></h1>
              <p className={styles.heroIntro} data-hero-enter>{es ? 'Diseño y desarrollo interfaces para productos digitales, desde la primera idea hasta el código.' : 'I design and build interfaces for digital products, from the first idea to code.'}</p>
              <div className={styles.actions} data-hero-enter data-portal-controls>
                <a href="#projects" className={styles.primary} data-magnetic>{es ? 'Explorar proyectos' : 'Explore projects'} <ArrowDown size={17} aria-hidden="true" /></a>
                <a href="#contact" className={styles.pill} data-magnetic>{es ? 'Hablemos' : 'Let’s talk'} <ArrowUpRight size={17} aria-hidden="true" /></a>
              </div>
            </div>
            <figure className={styles.heroFigure} data-hero-figure>
              <div className={styles.heroVisual}>
                <PrismArtwork />
                <span className={styles.artLabel}>KV / 001</span>
                <span className={styles.artLabel}>FIG. 01</span>
              </div>
              <figcaption className={styles.mono}><span>{es ? 'Estudio de forma 01' : 'Form study 01'}</span><span>{es ? 'PRISMA FACETADO' : 'FACETED PRISM'}</span></figcaption>
            </figure>
          </div>
          <ScrollHint label={es ? 'Deslice' : 'Scroll'} />
        </section>

        <section id="about" className={`${styles.section} ${styles.about}`} aria-labelledby="about-title">
          <div data-about-content>
            <SectionIndex number="02" label={es ? 'Perfil e identidad' : 'Profile and identity'} />
            <div className={styles.aboutGrid}>
              <div>
                <h2 id="about-title" className={styles.display}><span data-motion-heading data-portal-gap={es ? 'se' : 'es'}>{es ? 'Diseño que' : 'Design that'}</span>{' '}<em data-motion-heading>{es ? 'se construye.' : 'gets built.'}</em></h2>
                <p className={styles.lead} data-motion-copy>{es ? 'Soy Kevin Velez. Trabajo entre el diseño de interacción y la ingeniería frontend. Con Angular, React y TypeScript, convierto flujos complejos en interfaces que se entienden y se mantienen.' : 'I’m Kevin Velez. I work across interaction design and frontend engineering. With Angular, React and TypeScript, I turn complex workflows into interfaces people can use and teams can maintain.'}</p>
                <div className={styles.profile}>
                  <Image src="/image/perfil.webp" alt="" width={68} height={68} />
                  <div><strong>Kevin Velez</strong><p className={styles.mono}>Frontend / UI &amp; UX</p></div>
                </div>
              </div>
              <ConstructionDiagram isEs={es} />
            </div>
          </div>
        </section>

        <BackgroundSections />

        <section id="projects" className={`${styles.section} ${styles.work}`} aria-labelledby="projects-title">
          <SectionIndex number="05" label={es ? 'Trabajo seleccionado' : 'Selected work'} />
          <div className={styles.projectScroll} data-project-scroll>
            <div className={styles.projectIntro} data-project-intro>
              <ProjectTitleAccents es={es} />
              <h2 id="projects-title" className={`${styles.display} ${styles.projectTitle}`} tabIndex={-1} aria-label={es ? 'Proyectos destacados.' : 'Featured projects.'}>
                <span data-project-word>{Array.from(es ? 'Proyectos' : 'Featured', (letter, index) => <span key={index} data-project-letter>{letter}</span>)}</span>{' '}
                <em data-project-word>{Array.from(es ? 'destacados.' : 'projects.', (letter, index) => <span key={index} data-project-letter>{letter}</span>)}</em>
              </h2>
              <div className={styles.projectCaption} data-project-caption>
                <p className={styles.lead}>{es ? 'Aplicaciones, sitios web y plataformas operativas que diseñé o desarrollé.' : 'Apps, websites and operational platforms I designed or developed.'}</p>
                <button type="button" className={styles.projectEnter} data-project-enter>{es ? 'Explorar proyectos' : 'Explore projects'} <ArrowRight size={18} aria-hidden="true" /></button>
              </div>
            </div>
            <ProjectRail />
            <DesignTitle first={es ? 'Diseño gráfico' : 'Graphic design'} second="UI/UX" es={es} />
          </div>
          <div id="design" className={styles.design}>
            <h3><span data-design-heading>{es ? 'Diseño UI/UX y gráfico' : 'UI/UX and graphic design'}</span></h3>
            <ul className={styles.designGrid}>
              {designWork.map((project, index) => (
                <li key={project.name} style={{ '--design-tone': project.color } as React.CSSProperties}>
                  <figure className={styles.designCard} data-design-card>
                    <div className={styles.designImage} data-design-image>
                      <span className={styles.designOrbit} data-design-orbit aria-hidden="true" />
                      <div className={styles.designArtwork}>
                        <Image src={project.image} alt={es ? `Vista de ${project.name}` : `${project.name} preview`} fill sizes="(max-width: 767px) 90vw, min(44vw, 710px)" />
                      </div>
                      <span className={styles.designNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <figcaption className={styles.designCaption} data-design-caption>
                      <span className={styles.mono}>{es ? project.category : project.categoryEn}</span>
                      <h4>{project.name}</h4>
                      <p>{es ? project.descEs : project.descEn}</p>
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className={styles.footer} aria-labelledby="contact-title">
        <div className={styles.footerInner}>
          <SectionIndex number="06" label={es ? 'Contacto' : 'Contact'} />
          <div className={styles.footerGrid}>
            <div>
              <h2 id="contact-title" className={styles.display}><span data-motion-heading>{es ? 'Tu próximo' : 'Your next'}</span>{' '}<em data-motion-heading>{es ? 'proyecto.' : 'project.'}</em></h2>
              <p className={styles.lead} data-motion-copy>{es ? 'Cuéntame qué quieres construir y en qué etapa estás.' : 'Tell me what you want to build and where you are in the process.'}</p>
              <a className={styles.footerEmail} href={`mailto:${portfolioContact.email}`}>{portfolioContact.email} <ArrowUpRight size={17} aria-hidden="true" /></a>
              <a className={styles.footerPhone} href={`tel:${portfolioContact.tel}`}>{portfolioContact.phone}</a>
            </div>
            <ContactForm />
          </div>
          <div className={styles.footerUtility}><small className={styles.mono}>© {new Date().getFullYear()} Kevin Velez</small><a href="#intro" className={styles.mono}>{es ? 'Volver arriba' : 'Back to top'} <ArrowUp size={14} aria-hidden="true" /></a></div>
          <div className={styles.wordmark} data-motion-wordmark aria-hidden="true">Kevin <em>Velez.</em></div>
        </div>
      </footer>
    </PortfolioControls>
  )
}
