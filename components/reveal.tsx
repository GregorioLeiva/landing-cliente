'use client'

import { cn } from '@/lib/utils'
import { useReveal } from '@/hooks/use-reveal'
import type { ReactNode } from 'react'

/**
 * Envuelve cualquier contenido para animarlo suavemente al hacer scroll.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'li' | 'section' | 'article'
}) {
  const { ref, visible } = useReveal<HTMLDivElement>()
  return (
    <Tag
      // @ts-expect-error - ref shared across allowed tags
      ref={ref}
      className={cn('reveal', visible && 'is-visible', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}
