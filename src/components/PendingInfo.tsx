import { Info } from 'lucide-react'

import { cn } from '@/lib/utils'

type PendingInfoProps = {
  label?: string
  full?: boolean
  className?: string
}

export function PendingInfo({ label, full = false, className }: PendingInfoProps) {
  return (
    <span
      className={cn(
        'inline-flex min-h-7 items-center gap-1.5 rounded-full border border-[#C29435]/55 bg-[#FBF5E8] px-2.5 py-1 text-sm font-bold leading-snug text-[#624A19]',
        className,
      )}
    >
      <Info className="size-4 shrink-0" aria-hidden="true" />
      {label ? `${label}: ` : ''}
      {full ? 'Informação pendente de confirmação' : 'A confirmar'}
    </span>
  )
}
