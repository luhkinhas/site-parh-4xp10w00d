import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  centered?: boolean
  light?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn(centered && 'mx-auto text-center', className)}>
      {eyebrow ? (
        <p
          className={cn(
            'mb-2 text-sm font-extrabold uppercase tracking-[0.14em]',
            light ? 'text-[#E8C46D]' : 'text-[#8A651E]',
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          'font-serif text-3xl font-bold leading-tight sm:text-4xl',
          light ? 'text-white' : 'text-[#14335C]',
        )}
      >
        {title}
      </h2>
      <span
        className={cn('mt-4 block h-1 w-16 rounded-full bg-[#C29435]', centered && 'mx-auto')}
        aria-hidden="true"
      />
      {description ? (
        <p
          className={cn(
            'mt-5 max-w-3xl text-lg leading-relaxed',
            centered && 'mx-auto',
            light ? 'text-[#D7E1EC]' : 'text-[#43566B]',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
