type Props = {
  title: string
  subtitle?: string
  light?: boolean
  align?: 'center' | 'left'
}

export default function SectionHeading({ title, subtitle, light, align = 'center' }: Props) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center' : ''}`}>
      <h2 className={`text-3xl font-bold md:text-4xl ${light ? 'text-white' : 'text-ak-charcoal'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 text-lg ${light ? 'text-white/70' : 'text-ak-text-light'}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
