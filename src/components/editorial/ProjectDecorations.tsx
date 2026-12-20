import styles from './Editorial.module.css'
import SolidVisual from './SolidVisual'

const marks: Record<string, string> = {
  bartech: '/showcase/bartech/images/home/brand-b-mask.svg',
  'crm-bartech': '/showcase/bartech/images/home/brand-b-mask.svg',
  'crm-sat': '/showcase/crm-sat/logo.svg',
  'bartech-field': '/showcase/bartech-field/logo.svg',
  hereditatem: '/showcase/hereditatem/Recurso%201.svg',
  dalo: '/showcase/dalo/DALO%20LOGO.svg',
  intime: '/showcase/intime/Logo%20Naranja.svg',
}

const forms = [
  'M18 70V20h50v50zM32 84V34h50v50zM18 20l14 14m36-14 14 14M18 70l14 14m36-14 14 14',
  'M10 71 50 15l40 56zM28 80l22-45 22 45zM50 10v76',
  'M20 20h40v40H20zM40 40h40v40H40zM20 80l60-60M14 50h72',
  'M50 12 88 50 50 88 12 50zM50 30 70 50 50 70 30 50zM50 12v76M12 50h76',
  'M15 70h70M15 50h70M15 30h70M30 15v70m20-70v70m20-70v70M15 85l70-70',
]

export function ProjectMotif({ index, slug }: { index: number; slug: string }) {
  const logo = marks[slug]
  const wordmark = slug.startsWith('nouz-') ? 'NOUZ' : null
  return (
    <div className={styles.motif} aria-hidden="true">
      <div className={styles.motifFigure} data-motif-figure>
        <svg viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="42" stroke="currentColor" strokeDasharray="2 5" opacity=".6" />
          <path d="M50 6v12m0 64v12M6 50h12m64 0h12" stroke="currentColor" opacity=".65" />
          {logo || wordmark
            ? <ellipse cx="50" cy="50" rx="46" ry="24" transform="rotate(-32 50 50)" stroke="currentColor" opacity=".45" />
            : <path d="m50 19 24 18v26L50 81 26 63V37zm0 0v62m-24-44 48 26m0-26L26 63" stroke="currentColor" strokeLinejoin="round" />}
          <circle cx="82" cy="23" r="3" fill="currentColor" />
        </svg>
        {logo && <span className={styles.motifLogo} style={{ maskImage: `url(${logo})` }} />}
        {wordmark && <span className={styles.motifWordmark}>{wordmark}</span>}
      </div>
      <svg className={styles.constructionMark} data-case-geometry viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
        <path d={forms[index % forms.length]} />
        <path d="M7 16V7h9m68 0h9v9M7 84v9h9m68 0h9v-9" opacity=".54" />
        <circle cx="50" cy="50" r="3" fill="currentColor" stroke="none" />
      </svg>
      <span className={styles.caseCoordinates} data-case-coordinate><b>+</b> {String(index + 1).padStart(2, '0')} / FIELD</span>
    </div>
  )
}

export function ProjectTitleAccents({ es }: { es: boolean }) {
  const stickers = [
    { id: 'interface', label: 'Interfaces' },
    { id: 'usability', label: es ? 'Usabilidad' : 'Usability' },
    { id: 'interaction', label: es ? 'Interacción' : 'Interaction' },
    { id: 'craft', label: es ? 'Diseño + código' : 'Design + code' },
    { id: 'responsive', label: 'Responsive' },
    { id: 'development', label: 'Frontend' },
  ]
  return (
    <div className={styles.titleAccents} aria-hidden="true">
      {stickers.map(({ id, label }) => (
        <span key={id} className={`${styles.titleAccent} ${styles.titleStickerAnchor}`} data-title-accent={id}>
          <span className={styles.titleSticker} data-accent-motion>{label}</span>
        </span>
      ))}
      <span className={styles.titleAccent} data-title-accent="prism"><span className={styles.titlePrism} data-accent-motion><SolidVisual kind="prism" /></span></span>
    </div>
  )
}

export function DesignTitle({ first, second, es }: { first: string; second: string; es: boolean }) {
  return (
    <div className={styles.designBridge} data-design-bridge aria-hidden="true">
      <span className={styles.designSolid} data-design-solid="prism"><SolidVisual kind="prism" /></span>
      <span className={`${styles.titleAccent} ${styles.titleStickerAnchor}`} data-design-sticker="prototype"><span className={styles.titleSticker} data-accent-motion>{es ? 'Prototipos' : 'Prototypes'}</span></span>
      <span className={`${styles.titleAccent} ${styles.titleStickerAnchor}`} data-design-sticker="identity"><span className={styles.titleSticker} data-accent-motion>{es ? 'Identidad visual' : 'Visual identity'}</span></span>
      <div className={styles.designBridgeTitle} data-design-bridge-title>
        {[first, second].map((line, row) => (
          <div key={row} data-design-line={row}>
            {Array.from(line, (letter, index) => (
              <span key={index} data-design-letter>{letter === ' ' ? '\u00a0' : letter}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

