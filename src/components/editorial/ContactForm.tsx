'use client'

import { useId, useState } from 'react'
import { useLang } from '@/lib/LangContext'
import { ArrowUpRight } from 'lucide-react'
import { portfolioContact } from './portfolioContact'
import styles from './Editorial.module.css'

const address = portfolioContact.email
const contactEndpoint = `https://formsubmit.co/ajax/${address}`

export default function ContactForm() {
  const { t } = useLang()
  const id = useId()
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [website, setWebsite] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (status === 'success' || status === 'error') setStatus('idle')
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (status === 'sending' || website) return
    if (!form.name.trim() || !form.message.trim()) {
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
          _subject: `Nuevo mensaje del portafolio - ${form.name.trim()}`,
          _template: 'table',
          _honey: website,
        }),
      })
      const result = await response.json()
      if (!response.ok || (result.success !== true && result.success !== 'true')) {
        throw new Error('Contact form submission failed')
      }
      setForm({ name: '', email: '', message: '' })
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form method="post" action={`https://formsubmit.co/${address}`} onSubmit={handleSubmit} className={styles.form} aria-busy={status === 'sending'}>
      <fieldset disabled={status === 'sending'}>
        <label htmlFor={`${id}-name`}>
          {t('contact.name')}
          <input
            id={`${id}-name`}
            name="name"
            value={form.name}
            onChange={handleChange}
            autoComplete="name"
            maxLength={100}
            required
          />
        </label>
        <label htmlFor={`${id}-email`}>
          {t('contact.email')}
          <input
            id={`${id}-email`}
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            autoComplete="email"
            maxLength={254}
            required
          />
        </label>
        <label htmlFor={`${id}-message`} className={styles.formWide}>
          {t('contact.message')}
          <textarea
            id={`${id}-message`}
            name="message"
            value={form.message}
            onChange={handleChange}
            rows={5}
            maxLength={5000}
            required
          />
        </label>
        <input
          name="_honey"
          value={website}
          onChange={e => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className={styles.honeypot}
        />
        <button type="submit" className={styles.primary}>
          {status === 'sending' ? t('contact.sending') : t('contact.send')} <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </fieldset>
      <p role="status" className={styles.formStatus} data-error={status === 'error'}>
        {status === 'success' ? t('contact.success') : status === 'error' ? t('contact.error') : ''}
      </p>
    </form>
  )
}
