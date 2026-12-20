import styles from './Editorial.module.css'

export default function PrismArtwork() {
  return (
    <div className={styles.prismStage} data-prism-stage aria-hidden="true">
      <svg viewBox="0 0 640 640" fill="none" className={styles.prismBlueprint}>
        <defs>
          <linearGradient id="prismField" x1="45" y1="24" x2="618" y2="615" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e7c6fb" />
            <stop offset=".5" stopColor="#af8df1" />
            <stop offset="1" stopColor="#6652a9" />
          </linearGradient>
          <pattern id="prismGrid" width="64" height="64" patternUnits="userSpaceOnUse">
            <path d="M64 0H0v64" stroke="#231731" strokeOpacity=".19" />
          </pattern>
          <linearGradient id="prismFace" x1="149" y1="119" x2="495" y2="491" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fff3fb" />
            <stop offset=".45" stopColor="#ebc0fa" />
            <stop offset="1" stopColor="#a485e8" />
          </linearGradient>
        </defs>
        <path fill="url(#prismField)" d="M0 0h640v640H0z" />
        <path fill="url(#prismGrid)" d="M0 0h640v640H0z" />
        <g stroke="#251c39" strokeOpacity=".37">
          <circle cx="320" cy="320" r="245" strokeDasharray="3 7" />
          <circle cx="320" cy="320" r="200" />
          <path d="M320 63v514M63 320h514M124 507l391-374M133 128l377 384" strokeDasharray="3 7" />
          <path d="M39 48h18m-9-9v18m544-9h18m-9-9v18M39 592h18m-9-9v18m544-9h18m-9-9v18" strokeOpacity=".75" />
        </g>
        <g className={styles.prismFallback} data-prism-fallback stroke="#342348" strokeWidth="1.6" strokeLinejoin="round">
          <path d="m136 245 254-98 121 104-48 146-254 98-121-104z" fill="#6953a8" transform="translate(35 36)" />
          <path d="m136 245 254-98 121 104-48 146-254 98-121-104zM208 280l-27 82 63 55 156-61 26-80-64-55z" fill="url(#prismFace)" fillRule="evenodd" />
          <path d="m390 147 35 36 121 104-35-36z" fill="#f4d9fc" />
          <path d="m511 251 35 36-48 146-35-36z" fill="#966fd5" />
          <path d="m463 397 35 36-254 98-35-36z" fill="#7456b8" />
          <path d="m209 495 35 36-121-104-35-36z" fill="#a984e3" />
          <path d="m208 280 154-59 64 55-33-4-62-49-138 54z" fill="#8b68c2" />
        </g>
        <circle cx="126" cy="191" r="4" fill="#21152d" />
        <circle cx="502" cy="484" r="5" fill="#f8e7ff" />
      </svg>
      <canvas className={styles.prismCanvas} data-prism-canvas />
    </div>
  )
}
