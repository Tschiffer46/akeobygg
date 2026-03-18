import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

const FORMSPREE_ID = 'xYOURFORM' // Replace with your Formspree form ID

export default function ContactForm() {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' },
    })
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-green-50 p-8 text-center">
        <p className="text-lg font-medium text-green-800">{t('contact.form_success')}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.form_name')}</label>
        <input name="name" required className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-ak-accent focus:ring-1 focus:ring-ak-accent focus:outline-none" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.form_email')}</label>
        <input name="email" type="email" required className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-ak-accent focus:ring-1 focus:ring-ak-accent focus:outline-none" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.form_phone')}</label>
        <input name="phone" type="tel" className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-ak-accent focus:ring-1 focus:ring-ak-accent focus:outline-none" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.form_message')}</label>
        <textarea name="message" rows={4} required className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-ak-accent focus:ring-1 focus:ring-ak-accent focus:outline-none" />
      </div>
      <button type="submit" className="w-full rounded-lg bg-ak-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ak-accent-dark">
        {t('contact.form_submit')}
      </button>
    </form>
  )
}
