import type { ButtonHTMLAttributes, ReactNode } from 'react'

type BaseProps = {
  children: ReactNode
  className?: string
  variant?: 'primary' | 'ghost'
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonAsLink = BaseProps & {
  href: string
  children: ReactNode
}

export type ButtonProps = ButtonAsButton | ButtonAsLink

export function Button(props: ButtonProps) {
  if ('href' in props && props.href) {
    const { href, children, className = '', variant = 'primary' } = props
    const combined = buttonClassName(variant, className)
    return (
      <a href={href} className={combined}>
        {children}
      </a>
    )
  }

  const {
    children,
    className = '',
    variant = 'primary',
    type = 'button',
    ...rest
  } = props as ButtonAsButton

  const combined = buttonClassName(variant, className)

  return (
    <button type={type} className={combined} {...rest}>
      {children}
    </button>
  )
}

function buttonClassName(variant: 'primary' | 'ghost', className: string) {
  const base =
    'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

  const variants = {
    primary:
      'bg-accent text-white hover:bg-[#e64500] active:scale-[0.98]',
    ghost:
      'border border-zinc-700 bg-transparent text-zinc-100 hover:border-zinc-500 hover:bg-zinc-900/80',
  }

  return `${base} ${variants[variant]} ${className}`
}
