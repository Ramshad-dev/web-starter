import type { ElementType, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface ContainerProps {
  as?: ElementType
  className?: string
  children: ReactNode
}

export function Container({ as: Component = 'div', className, children }: ContainerProps) {
  return <Component className={cn('container-app', className)}>{children}</Component>
}
