interface BadgeProps {
  children: string
  variant?: 'primary' | 'secondary' | 'accent'
}

const variantStyles = {
  primary: 'bg-[rgba(192,132,252,0.2)] text-[#C084FC] border border-[#C084FC]',
  secondary: 'bg-[rgba(123,60,237,0.2)] text-[#A855F7] border border-[#A855F7]',
  accent: 'bg-[rgba(16,185,129,0.2)] text-[#10B981] border border-[#10B981]',
}

export function Badge({ children, variant = 'primary' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${variantStyles[variant]}`}
    >
      {children}
    </span>
  )
}
