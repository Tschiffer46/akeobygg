import { type ComponentPropsWithoutRef } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type Variant = 'primary' | 'secondary' | 'outline' | 'outline-light'

type ButtonProps = {
  variant?: Variant
} & (
  | ({ as?: 'button' } & ComponentPropsWithoutRef<'button'>)
  | ({ as: 'link' } & LinkProps)
)

const variants: Record<Variant, string> = {
  primary: 'bg-ak-accent text-white hover:bg-ak-accent-dark',
  secondary: 'bg-ak-charcoal text-white hover:bg-ak-charcoal-dark',
  outline: 'border-2 border-ak-charcoal text-ak-charcoal hover:bg-ak-charcoal hover:text-white',
  'outline-light': 'border-2 border-white text-white hover:bg-white hover:text-ak-charcoal',
}

const base = 'inline-block rounded-lg px-6 py-3 text-sm font-semibold transition-colors text-center'

export default function Button({ variant = 'primary', ...props }: ButtonProps) {
  const cls = `${base} ${variants[variant]}`

  if (props.as === 'link') {
    const { as: _, ...linkProps } = props
    return <Link className={cls} {...linkProps} />
  }

  const { as: _, ...buttonProps } = props as { as?: 'button' } & ComponentPropsWithoutRef<'button'>
  return <button className={cls} {...buttonProps} />
}
