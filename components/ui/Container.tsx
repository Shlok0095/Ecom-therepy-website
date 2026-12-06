import type { ComponentPropsWithoutRef, ElementType } from 'react'

import { cn } from '@/lib/cn'

type ContainerProps<T extends ElementType> = { as?: T } & ComponentPropsWithoutRef<T>

/** Standard page gutter + max width. */
export default function Container<T extends ElementType = 'div'>({
  as,
  className,
  ...props
}: ContainerProps<T>) {
  const Tag = (as ?? 'div') as ElementType
  return <Tag className={cn('mx-auto w-full max-w-site px-6 lg:px-10', className)} {...props} />
}
