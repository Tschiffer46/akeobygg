import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import FadeIn from '../components/ui/FadeIn'
import ContactForm from '../components/forms/ContactForm'
import QuoteForm from '../components/forms/QuoteForm'

export default function Kontakt() {
  const { t } = useTranslation()
  const [tab, setTab] = useState<'contact' | 'quote'>('quote')

  return (
    <>
      {/* Page header */}
      <section className="bg-ak-charcoal pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-4xl font-bold text-white md:text-5xl">{t('contact.title')}</h1>
          <p className="mt-4 text-lg text-white/70">{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-3">
          {/* Contact info */}
          <FadeIn>
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-ak-charcoal">{t('contact.info_title')}</h2>
              <div className="space-y-3 text-sm text-ak-text-light">
                <p className="font-semibold text-ak-charcoal">{t('contact.company')}</p>
                <p>{t('contact.org_nr')}</p>
                <p>{t('contact.address')}</p>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=M%C3%A5ns+V%C3%A4g+21+245+63+Hj%C3%A4rup"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm font-medium text-ak-accent transition-colors hover:text-ak-accent-dark"
              >
                {t('contact.map_link')} &rarr;
              </a>
              <div className="pt-4">
                <a
                  href="https://www.instagram.com/akeo_bygg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-ak-accent transition-colors hover:text-ak-accent-dark"
                >
                  Instagram: @akeo_bygg
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Forms */}
          <FadeIn className="md:col-span-2">
            <div className="rounded-xl bg-white p-8 shadow-md">
              {/* Tabs */}
              <div className="mb-8 flex gap-4 border-b border-gray-200">
                <button
                  onClick={() => setTab('quote')}
                  className={`pb-3 text-sm font-semibold transition-colors ${
                    tab === 'quote'
                      ? 'border-b-2 border-ak-accent text-ak-accent'
                      : 'text-ak-text-light hover:text-ak-charcoal'
                  }`}
                >
                  {t('contact.quote_title')}
                </button>
                <button
                  onClick={() => setTab('contact')}
                  className={`pb-3 text-sm font-semibold transition-colors ${
                    tab === 'contact'
                      ? 'border-b-2 border-ak-accent text-ak-accent'
                      : 'text-ak-text-light hover:text-ak-charcoal'
                  }`}
                >
                  {t('contact.form_title')}
                </button>
              </div>

              {tab === 'quote' ? <QuoteForm /> : <ContactForm />}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
