import { ReactNode } from 'react'

interface GlassmorphicCardProps {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function GlassmorphicCard({
  children,
  className = '',
  hover = true,
}: GlassmorphicCardProps) {
  return (
    <div
      className={`glass rounded-xl p-6 ${
        hover ? 'hover:bg-[rgba(20,18,38,0.95)] hover:shadow-lg' : ''
      } smooth-transition ${className}`}
    >
      {children}
    </div>
  )
}
