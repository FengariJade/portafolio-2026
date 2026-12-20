import styles from './Editorial.module.css'

export default function SolidVisual({ kind }: { kind: string }) {
  return <span className={styles.solidVisual} data-solid={kind} aria-hidden="true">
    <span className={styles.solidFallback} />
    <canvas />
  </span>
}
