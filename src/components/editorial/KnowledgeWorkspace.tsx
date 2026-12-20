import type { CSSProperties } from 'react'
import { skills } from '@/data/portfolio'
import { skillIcons } from '@/data/skillIcons'
import styles from './Editorial.module.css'

const tools = Object.entries(skills).flatMap(([group, items]) => items.map(name => ({ group, name })))
const positions = [
  [5, 23, 1.12, -14], [17, 67, .78, 11], [25, 15, 1.18, 8],
  [77, 79, .91, -13], [43, 10, .88, -8], [94, 23, 1.29, 16],
  [5, 51, .84, 9], [78, 13, .81, -10], [15, 36, .84, 15],
  [42, 87, 1.12, -12], [27, 76, .95, 17], [95, 59, 1.12, -10],
  [61, 18, 1.26, -12], [88, 41, .93, -17], [6, 79, 1.28, 13],
  [59, 84, .82, 10], [94, 84, .88, -15],
]

export default function KnowledgeWorkspace({ es, title }: { es: boolean; title: string }) {
  return (
    <div className={styles.knowledgeStage} data-workspace-stage aria-hidden="true">
      <div className={styles.workspaceHeading} data-workspace-heading>
        <p className={styles.mono}>{es ? '04 / Tecnologías y procesos' : '04 / Technologies and process'}</p>
        <p className={styles.display}>{title}</p>
      </div>
      <div className={styles.folderBack} data-workspace-folder>
        <svg viewBox="0 0 420 300" fill="none">
          <path className={styles.folderShell} d="M20 258V60a18 18 0 0 1 18-18h104c10 0 13 4 19 11l13 16h206a20 20 0 0 1 20 20v169a20 20 0 0 1-20 20H40a20 20 0 0 1-20-20Z" />
          <path className={styles.folderSheet} data-folder-sheet d="M53 208V78a12 12 0 0 1 12-12h290a12 12 0 0 1 12 12v130Z" />
          <path className={styles.folderGuide} d="M72 88h25m-12-12v24m238-12h25m-12-12v24" />
        </svg>
      </div>
      <ul className={styles.workspaceTools}>
        {tools.map(({ group, name }, index) => {
          const [x, y, size, turn] = positions[index % positions.length]
          return (
            <li key={name} className={styles.workspaceTool} data-workspace-tool data-tool-group={group}
              style={{ '--tool-x': `${x}%`, '--tool-y': `${y}%`, '--tool-size': size, '--tool-turn': `${turn}deg`, '--tool-delay': `${index % 7 * -.61}s` } as CSSProperties}>
              <span className={styles.workspaceToolInner}>
                <span className={styles.workspaceToolBadge}><span className={styles.skillIcon} style={{ maskImage: `url(${skillIcons[name]})` }} /></span>
                <span>{name}</span>
              </span>
            </li>
          )
        })}
      </ul>
      <span className={styles.folderDrop} data-workspace-drop />
      <div className={styles.folderFront} data-workspace-folder>
        <svg viewBox="0 0 420 300" fill="none">
          <defs>
            <linearGradient id="knowledge-folder-fill" x1="8" x2="315" y1="105" y2="283" gradientUnits="userSpaceOnUse">
              <stop stopColor="#ecc3f2" />
              <stop offset=".53" stopColor="#ba9cf2" />
              <stop offset="1" stopColor="#9374d6" />
            </linearGradient>
          </defs>
          <path d="M9 129a18 18 0 0 1 18-20h366a18 18 0 0 1 18 20l-15 127a23 23 0 0 1-23 20H47a23 23 0 0 1-23-20Z" fill="url(#knowledge-folder-fill)" stroke="#4a3265" strokeWidth="1.5" />
          <path d="M31 117h358M47 249v9h9m307 0h9v-9" stroke="#fff" strokeOpacity=".56" />
          <path d="m210 140 18 10v20l-18 10-18-10v-20Zm0 0v20m-18-10 18 10 18-10m-18 10v20" stroke="#452d63" strokeWidth="1.5" />
          <path d="M56 214h23m-23 7h15m276 0h17" stroke="#452d63" strokeOpacity=".46" />
        </svg>
        <p className={styles.folderCaption} data-folder-caption>{es ? 'Cargando . . .' : 'Loading . . .'}</p>
      </div>
    </div>
  )
}
