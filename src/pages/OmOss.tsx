import { useTranslation } from 'react-i18next'
import FadeIn from '../components/ui/FadeIn'
import SectionHeading from '../components/ui/SectionHeading'
import { partners } from '../data/partners'

const values = [
  { titleKey: 'about.value_quality_title', textKey: 'about.value_quality_text', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
  { titleKey: 'about.value_communication_title', textKey: 'about.value_communication_text', icon: 'M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z' },
  { titleKey: 'about.value_personal_title', textKey: 'about.value_personal_text', icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z' },
]

const steps = [
  { titleKey: 'about.step1_title', textKey: 'about.step1_text', num: '01' },
  { titleKey: 'about.step2_title', textKey: 'about.step2_text', num: '02' },
  { titleKey: 'about.step3_title', textKey: 'about.step3_text', num: '03' },
  { titleKey: 'about.step4_title', textKey: 'about.step4_text', num: '04' },
]

export default function OmOss() {
  const { t } = useTranslation()

  return (
    <>
      {/* Page header */}
      <section className="bg-ak-charcoal pt-32 pb-20">
        <div className="mx-auto max-w-7xl px-6">
          <h1 className="text-4xl font-bold text-white md:text-5xl">{t('about.title')}</h1>
        </div>
      </section>

      {/* Intro with Axel's photo */}
      <section className="py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
          <FadeIn>
            <img
              src="/images/axel-working.jpeg"
              alt="Axel Olsson"
              className="rounded-xl shadow-lg"
            />
          </FadeIn>
          <FadeIn>
            <p className="text-lg leading-relaxed text-ak-text-light">{t('about.intro')}</p>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading title={t('about.values_title')} />
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-3">
            {values.map((v, i) => (
              <FadeIn key={i}>
                <div className="rounded-xl bg-ak-cream p-8 text-center">
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ak-accent/10">
                    <svg className="h-7 w-7 text-ak-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d={v.icon} />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-ak-charcoal">{t(v.titleKey)}</h3>
                  <p className="mt-2 text-sm text-ak-text-light">{t(v.textKey)}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading title={t('about.process_title')} />
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-4">
            {steps.map((step, i) => (
              <FadeIn key={i}>
                <div className="text-center">
                  <span className="text-4xl font-bold text-ak-accent">{step.num}</span>
                  <h3 className="mt-3 text-lg font-semibold text-ak-charcoal">{t(step.titleKey)}</h3>
                  <p className="mt-2 text-sm text-ak-text-light">{t(step.textKey)}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Network */}
      <section className="bg-white py-20">
        <FadeIn className="mx-auto max-w-3xl px-6 text-center">
          <SectionHeading title={t('about.network_title')} />
          <p className="text-lg leading-relaxed text-ak-text-light">{t('about.network_text')}</p>
          <img
            src="/images/detail-hands.jpeg"
            alt="Hantverk"
            className="mx-auto mt-10 max-w-md rounded-xl shadow-lg"
          />
        </FadeIn>
      </section>

      {/* Partners */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading title={t('about.partners_title')} subtitle={t('about.partners_subtitle')} />
          </FadeIn>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {partners.map((partner, i) => (
              <FadeIn key={i}>
                <div className="rounded-xl bg-white p-6 shadow-md">
                  <span className="mb-3 inline-block rounded-full bg-ak-accent/10 px-3 py-1 text-xs font-semibold text-ak-accent">
                    {partner.category}
                  </span>
                  <h3 className="text-lg font-semibold text-ak-charcoal">{partner.name}</h3>
                  <p className="mt-2 text-sm text-ak-text-light">{partner.description}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
