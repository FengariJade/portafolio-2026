import styles from './Editorial.module.css'

export default function SectionIndex({ number, label }: { number: string; label: string }) {
  return (
    <div className={styles.sectionIndex}>
      <span className={styles.mono}>{label}</span>
      <span className={styles.sectionNumber} data-motion-number aria-hidden="true">{number}</span>
    </div>
  )
}
