import { ArrowUpRight, Github, Linkedin, Mail, Phone, X } from 'lucide-react'
import { useLang } from '@/lib/LangContext'
import type { RefObject } from 'react'
import ContactForm from './ContactForm'
import { portfolioContact } from './portfolioContact'
import { contactCloseRequest } from './portfolioMotionEvents'
import styles from './Editorial.module.css'

function requestClose(dialog: HTMLDialogElement) {
  if (dialog.open && dialog.dispatchEvent(new Event(contactCloseRequest, { cancelable: true }))) dialog.close()
}

export default function ContactDialog({ dialogRef }: { dialogRef: RefObject<HTMLDialogElement> }) {
  const { lang } = useLang()
  const es = lang === 'es'
  const { email, phone, tel, github, githubName, linkedin, linkedinName } = portfolioContact
  const links = [
    { label: es ? 'Teléfono' : 'Phone', value: phone, href: `tel:${tel}`, icon: Phone },
    { label: es ? 'Correo' : 'Email', value: email, href: `mailto:${email}`, icon: Mail },
    { label: 'GitHub', value: githubName, href: github, icon: Github },
    { label: 'LinkedIn', value: linkedinName, href: linkedin, icon: Linkedin },
  ]

  return (
    <dialog
      ref={dialogRef}
      id="portfolio-contact-dialog"
      className={styles.contactDialog}
      data-contact-dialog
      data-lenis-prevent
      aria-labelledby="portfolio-contact-heading"
      onClick={event => {
        if (event.target === event.currentTarget) requestClose(event.currentTarget)
      }}
      onCancel={event => {
        event.preventDefault()
        requestClose(event.currentTarget)
      }}
      onKeyDown={event => {
        if (event.key !== 'Escape') return
        event.preventDefault()
        event.stopPropagation()
        requestClose(event.currentTarget)
      }}
    >
      <div className={styles.contactDialogPanel}>
        <div className={styles.contactTop}>
          <span className={styles.mono}>{es ? 'Contacto' : 'Contact'}</span>
          <button type="button" className={styles.iconButton} onClick={() => { if (dialogRef.current) requestClose(dialogRef.current) }} aria-label={es ? 'Cerrar contacto' : 'Close contact'} autoFocus>
            <X size={19} aria-hidden="true" />
          </button>
        </div>
        <h2 id="portfolio-contact-heading" className={styles.display}>{es ? 'Tu próximo' : 'Your next'} <em>{es ? 'proyecto.' : 'project.'}</em></h2>
        <p className={styles.lead} data-contact-intro>{es ? 'Cuéntame qué quieres construir y en qué etapa estás.' : 'Tell me what you want to build and where you are in the process.'}</p>
        <div className={styles.contactDialogGrid}>
          <ContactForm />
          <ul className={styles.contactLinks} aria-label={es ? 'Datos de contacto' : 'Contact details'}>
            {links.map(({ label, value, href, icon: Icon }) => (
              <li key={href}>
                <a href={href} target={href.startsWith('https:') ? '_blank' : undefined} rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}>
                  <Icon size={18} aria-hidden="true" />
                  <span><span className={styles.mono}>{label}</span><strong>{value}</strong></span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </dialog>
  )
}
