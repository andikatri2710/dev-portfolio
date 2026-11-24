import type { ReactNode } from 'react'
import { cn } from '../utils/cn'

interface BentoCardProps {
  children: ReactNode
  className?: string
  glow?: boolean
  as?: 'div' | 'article' | 'section'
}

export function BentoCard({
  children,
  className,
  glow = false,
  as: Tag = 'div',
}: BentoCardProps) {
  return (
    <Tag className={cn(glow ? 'bento-glow' : 'bento border border-line', className)}>
      {children}
    </Tag>
  )
}
