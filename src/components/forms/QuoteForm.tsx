import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'

const FORMSPREE_ID = 'xYOURFORM2' // Replace with your Formspree form ID

export default function QuoteForm() {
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
        <p className="text-lg font-medium text-green-800">{t('contact.quote_success')}</p>
      </div>
    )
  }

  const inputCls = 'w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm focus:border-ak-accent focus:ring-1 focus:ring-ak-accent focus:outline-none'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.form_name')}</label>
        <input name="name" required className={inputCls} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.form_email')}</label>
          <input name="email" type="email" required className={inputCls} />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.form_phone')}</label>
          <input name="phone" type="tel" className={inputCls} />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.quote_project_type')}</label>
        <select name="project_type" required className={inputCls}>
          <option value="">&mdash;</option>
          <option value="nybyggnation">{t('contact.quote_type_new')}</option>
          <option value="tillbyggnad">{t('contact.quote_type_extension')}</option>
          <option value="annat">{t('contact.quote_type_other')}</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.quote_budget')}</label>
        <input name="budget" placeholder={t('contact.quote_budget_placeholder')} className={inputCls} />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-ak-charcoal">{t('contact.quote_description')}</label>
        <textarea name="description" rows={4} required className={inputCls} />
      </div>
      <button type="submit" className="w-full rounded-lg bg-ak-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ak-accent-dark">
        {t('contact.quote_submit')}
      </button>
    </form>
  )
}
