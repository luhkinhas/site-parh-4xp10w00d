import { ChevronRight, Home } from 'lucide-react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

type Breadcrumb = {
  label: string
  to?: string
}

type PageHeaderProps = {
  title: string
  description?: string
  breadcrumbs?: Breadcrumb[]
  compact?: boolean
}

export function PageHeader({
  title,
  description,
  breadcrumbs = [],
  compact = false,
}: PageHeaderProps) {
  return (
    <header
      className={cn(
        'relative overflow-hidden bg-gradient-to-br from-[#0E2647] via-[#14335C] to-[#1B477A] text-white',
        compact ? 'py-10 sm:py-12' : 'py-14 sm:py-20',
      )}
    >
      <div
        className="absolute -right-24 -top-32 size-80 rounded-full border-[2.25rem] border-[#C29435]/20"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 right-[15%] size-48 rounded-full border-2 border-[#C29435]/35"
        aria-hidden="true"
      />
      <div className="page-container relative">
        <nav aria-label="Caminho da página" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-base text-[#E3EBF4]" role="list">
            <li>
              <Link
                to="/"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-1 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
              >
                <Home className="size-4" aria-hidden="true" />
                Início
              </Link>
            </li>
            {breadcrumbs.map((item) => (
              <li key={`${item.label}-${item.to ?? 'atual'}`} className="flex items-center gap-1.5">
                <ChevronRight className="size-4 text-[#E8C46D]" aria-hidden="true" />
                {item.to ? (
                  <Link
                    to={item.to}
                    className="inline-flex min-h-11 items-center rounded-md px-1 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page">{item.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="max-w-4xl font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#E3EBF4] sm:text-xl">
            {description}
          </p>
        ) : null}
        <span className="mt-6 block h-1 w-20 rounded-full bg-[#C29435]" aria-hidden="true" />
      </div>
    </header>
  )
}
