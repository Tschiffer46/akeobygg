import { useTranslation } from 'react-i18next'
import FadeIn from '../components/ui/FadeIn'
import Button from '../components/ui/Button'
import { services } from '../data/services'

export default function Tjanster() {
  const { t } = useTranslation()

  return (
    <>
      {/* Page header */}
      <section className="bg-ak-charcoal pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-4xl font-bold text-white md:text-5xl">{t('services.title')}</h1>
          <p className="mt-4 text-lg text-white/70">{t('services.subtitle')}</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl space-y-20 px-6">
          {services.map((service, i) => (
            <FadeIn key={i}>
              <div className={`grid items-center gap-12 md:grid-cols-2 ${i % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                <img
                  src={service.image}
                  alt={t(service.titleKey)}
                  className="rounded-xl shadow-lg"
                />
                <div>
                  <h2 className="text-3xl font-bold text-ak-charcoal">{t(service.titleKey)}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ak-text-light">{t(service.descKey)}</p>
                  <ul className="mt-6 space-y-2">
                    {(t(service.featuresKey, { returnObjects: true }) as string[]).map((feature, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-ak-text">
                        <svg className="mt-0.5 h-5 w-5 shrink-0 text-ak-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Button as="link" to="/kontakt">{t('nav.cta')}</Button>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ak-charcoal py-16">
        <FadeIn className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-lg text-white/80">{t('services.cta_text')}</p>
          <div className="mt-6">
            <Button as="link" to="/kontakt">{t('home.cta_button')}</Button>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
