import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

export default function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="bg-ak-charcoal-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        {/* Company info */}
        <div>
          <img src="/images/logo.jpg" alt="AKEO Bygg" className="mb-4 h-12 rounded" />
          <p className="text-sm leading-relaxed text-white/70">
            {t('footer.description')}
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-ak-accent">
            {t('footer.quick_links')}
          </h3>
          <ul className="space-y-2">
            {[
              { to: '/', label: t('nav.home') },
              { to: '/om-oss', label: t('nav.about') },
              { to: '/tjanster', label: t('nav.services') },
              { to: '/projekt', label: t('nav.projects') },
              { to: '/kontakt', label: t('nav.contact') },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="text-sm text-white/70 transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-ak-accent">
            {t('footer.contact')}
          </h3>
          <div className="space-y-2 text-sm text-white/70">
            <p>{t('contact.company')}</p>
            <p>{t('contact.org_nr')}</p>
            <p>{t('contact.address')}</p>
            <a
              href="https://www.instagram.com/akeo_bygg/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-ak-accent transition-colors hover:text-ak-accent-light"
            >
              Instagram: @akeo_bygg
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-6 py-6 sm:flex-row sm:justify-between">
          <p className="text-xs text-white/50">{t('footer.copyright')}</p>
          <a
            href="https://hemsidor.agiletransition.se"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-white/40 transition-colors hover:text-white/60"
          >
            {t('footer.credit')}
          </a>
        </div>
      </div>
    </footer>
  )
}
