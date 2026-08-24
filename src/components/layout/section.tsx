import { cn } from '@/lib/utils'

const spacing = {
  none: '',
  sm: 'py-10',
  default: 'py-16 md:py-20',
  lg: 'py-20 md:py-28',
} as const

export function Section({
  className,
  spacing: space = 'default',
  ...props
}: React.ComponentProps<'section'> & { spacing?: keyof typeof spacing }) {
  return <section className={cn(spacing[space], className)} {...props} />
}
