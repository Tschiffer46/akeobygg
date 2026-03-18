import { useTranslation } from 'react-i18next'
import Button from '../components/ui/Button'
import SectionHeading from '../components/ui/SectionHeading'
import ProjectCard from '../components/ui/ProjectCard'
import FadeIn from '../components/ui/FadeIn'
import { featuredProjects } from '../data/projects'

const testimonials = [
  { quote: 'Axel och hans team levererade över förväntan. Huset blev precis som vi drömt om.', name: 'Maria & Johan', location: 'Hjärup' },
  { quote: 'Professionellt från start till mål. Alltid tillgänglig och lyhörd för våra önskemål.', name: 'Erik L.', location: 'Lomma' },
  { quote: 'Vår tillbyggnad blev fantastisk. Rekommenderar AKEO Bygg varmt!', name: 'Anna S.', location: 'Staffanstorp' },
]

export default function Hem() {
  const { t } = useTranslation()

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center">
        <img
          src="/images/hero-house.jpeg"
          alt="AKEO Bygg projekt"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 px-6 text-center">
          <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
            {t('home.hero_title')}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/80 md:text-xl">
            {t('home.hero_subtitle')}
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button as="link" to="/kontakt">{t('home.hero_cta_quote')}</Button>
            <Button as="link" to="/projekt" variant="outline-light">
              {t('home.hero_cta_projects')}
            </Button>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white py-20">
        <FadeIn className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold text-ak-charcoal md:text-4xl">{t('home.intro_title')}</h2>
          <p className="mt-6 text-lg leading-relaxed text-ak-text-light">{t('home.intro_text')}</p>
        </FadeIn>
      </section>

      {/* Featured projects */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading title={t('home.featured_title')} subtitle={t('home.featured_subtitle')} />
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <FadeIn key={i}>
                <ProjectCard image={project.image} title={t(project.titleKey)} description={t(project.descKey)} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <FadeIn>
            <SectionHeading title={t('home.testimonials_title')} />
          </FadeIn>
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((item, i) => (
              <FadeIn key={i}>
                <blockquote className="rounded-xl bg-ak-cream p-6">
                  <p className="text-ak-text italic leading-relaxed">"{item.quote}"</p>
                  <footer className="mt-4 text-sm font-semibold text-ak-charcoal">
                    {item.name} <span className="font-normal text-ak-text-light">— {item.location}</span>
                  </footer>
                </blockquote>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-ak-charcoal py-20">
        <FadeIn className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">{t('home.cta_title')}</h2>
          <p className="mt-4 text-lg text-white/70">{t('home.cta_subtitle')}</p>
          <div className="mt-8">
            <Button as="link" to="/kontakt">{t('home.cta_button')}</Button>
          </div>
        </FadeIn>
      </section>
    </>
  )
}
