import { experiences, experienceStats, skills, studies } from '@/data/portfolio'
import { skillIcons } from '@/data/skillIcons'
import { useLang } from '@/lib/LangContext'
import KnowledgeWorkspace from './KnowledgeWorkspace'
import SectionIndex from './SectionIndex'
import styles from './Editorial.module.css'

export default function BackgroundSections() {
  const { lang, t } = useLang()
  const es = lang === 'es'
  const locale = es ? 0 : 1
  const groups = [
    { id: 'languages', title: t('skills.languages'), items: skills.languages },
    { id: 'frameworks', title: es ? 'Frameworks y bibliotecas' : 'Frameworks and libraries', items: skills.frameworks },
    { id: 'design', title: t('skills.design'), items: skills.design },
    { id: 'others', title: t('skills.others'), items: skills.others },
  ]

  return (
    <>
      <section id="trajectory" className={`${styles.section} ${styles.trajectory}`} aria-labelledby="trajectory-title">
        <SectionIndex number="03" label={es ? 'Trayectoria profesional' : 'Professional background'} />
        <div className={styles.sectionHeading}>
          <h2 id="trajectory-title" className={styles.display}><span data-motion-heading>{es ? 'Experiencia' : 'Experience'}</span>{' '}<em data-motion-heading>{es ? 'y formación.' : 'and education.'}</em></h2>
          <p className={styles.lead} data-motion-copy>{es ? 'Mi recorrido entre el desarrollo de aplicaciones, el diseño de interfaces y la comunicación visual.' : 'My background in application development, interface design, and visual communication.'}</p>
        </div>

        <div className={styles.trajectoryGrid}>
          <section id="experience" aria-labelledby="experience-title">
            <h3 id="experience-title" className={styles.recordHeading} data-motion-copy>{t('exp.title')}</h3>
            <ul className={styles.experienceStats} data-motion-record>
              {experienceStats.map(({ value, label }) => (
                <li key={label}><strong>{value}</strong><span className={styles.mono}>{t(label)}</span></li>
              ))}
            </ul>
            <ol className={styles.records}>
              {experiences.map(item => (
                <li key={item.company} className={styles.record} data-motion-record>
                  <div className={styles.recordTop}>
                    <h4>{item.company}</h4>
                    <p className={styles.mono}>{item.period.replace('Present', t('exp.current'))}</p>
                  </div>
                  <p>{es ? item.descEs : item.descEn}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="studies" aria-labelledby="studies-title">
            <h3 id="studies-title" className={styles.recordHeading} data-motion-copy>{es ? 'Estudios e idiomas' : 'Education and languages'}</h3>
            <ol className={styles.records}>
              {studies.map(item => (
                <li key={item.title} className={styles.record} data-motion-record>
                  <div className={styles.recordTop}>
                    <h4>{item.title.split(' / ')[locale] ?? item.title}</h4>
                    <p className={styles.mono}>{item.period}</p>
                  </div>
                  <p>{item.place.split(' / ')[locale] ?? item.place}</p>
                </li>
              ))}
            </ol>
            <div className={styles.languagesPanel} data-motion-record>
              <h4>{t('studies.languages')}</h4>
              <dl>
                <div><dt>{t('studies.spanish')}</dt><dd>{t('studies.native')}</dd></div>
                <div><dt>{t('studies.english')}</dt><dd>{t('studies.grammar')}<br />{t('studies.phonetics')}</dd></div>
              </dl>
            </div>
          </section>
        </div>
      </section>

      <section id="skills" className={`${styles.section} ${styles.knowledge}`} aria-labelledby="skills-title">
        <KnowledgeWorkspace es={es} title={t('skills.title')} />
        <div className={styles.knowledgeContent} data-workspace-content>
          <SectionIndex number="04" label={es ? 'Tecnologías y procesos' : 'Technologies and process'} />
          <div className={styles.sectionHeading}>
            <h2 id="skills-title" className={styles.display}><span data-motion-heading>{t('skills.title')}</span></h2>
            <p data-motion-copy className={styles.lead}>{es ? 'Herramientas que uso para prototipar, construir y dar movimiento a interfaces web.' : 'The tools I use to prototype, build, and animate web interfaces.'}</p>
          </div>
          <div className={styles.skillBoard}>
            {groups.map((group, index) => (
              <section className={styles.skillGroup} key={group.id} data-motion-skill-group>
                <h3><span className={styles.mono} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{group.title}</h3>
                <ul className={styles.skillGrid}>
                  {group.items.map(name => (
                    <li className={styles.skillTile} key={name} data-motion-skill>
                      <span className={styles.skillIcon} aria-hidden="true" style={{ maskImage: `url(${skillIcons[name]})` }} />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
