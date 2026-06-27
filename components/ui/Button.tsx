import Link from 'next/link'
import { ReactNode } from 'react'

interface ButtonProps {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  target?: string
  rel?: string
}

const variantStyles = {
  primary: 'gradient-purple text-white hover:shadow-[0_0_20px_rgba(192,132,252,0.3)]',
  secondary:
    'bg-[rgba(192,132,252,0.1)] text-[#C084FC] border border-[#C084FC] hover:bg-[rgba(192,132,252,0.2)]',
  outline:
    'border border-purple-cyber text-body-cyber hover:bg-[rgba(192,132,252,0.05)]',
}

const sizeStyles = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center rounded-lg font-semibold smooth-transition disabled:opacity-50 disabled:cursor-not-allowed'
  const variantClass = variantStyles[variant]
  const sizeClass = sizeStyles[size]
  const combinedClassName = `${baseStyles} ${variantClass} ${sizeClass} ${className}`

  if (href) {
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    )
  }

  return (
    <button className={combinedClassName} {...(props as any)}>
      {children}
    </button>
  )
}
