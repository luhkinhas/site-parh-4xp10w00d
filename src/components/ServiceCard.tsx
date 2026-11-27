import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { ServiceIcon } from '@/components/ServiceIcon'
import type { Service } from '@/data/services'
import { cn } from '@/lib/utils'

type ServiceCardProps = {
  service: Service
  compact?: boolean
  className?: string
}

export function ServiceCard({ service, compact = false, className }: ServiceCardProps) {
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col rounded-2xl border border-[#DDE4EC] bg-white shadow-[0_2px_12px_rgba(20,51,92,0.08)] transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(20,51,92,0.14)]',
        compact ? 'p-5' : 'p-6',
        className,
      )}
    >
      <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-[#FBF5E8] text-[#8A651E]">
        <ServiceIcon name={service.icon} className="size-7" />
      </div>
      <h3 className="font-serif text-xl font-bold leading-snug text-[#14335C]">
        <Link
          to={`/servicos/${service.slug}`}
          className="rounded-sm after:absolute after:inset-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B711F] focus-visible:ring-offset-4"
        >
          {compact ? service.shortTitle : service.title}
        </Link>
      </h3>
      <p className="mt-3 flex-1 text-base leading-relaxed text-[#43566B]">{service.summary}</p>
      <span
        className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-[#775718]"
        aria-hidden="true"
      >
        Saiba mais
        <ArrowRight className="size-5 transition-transform duration-200 motion-safe:group-hover:translate-x-1" />
      </span>
    </article>
  )
}
