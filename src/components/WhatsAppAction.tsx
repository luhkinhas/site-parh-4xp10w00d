import { MessageCircle } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { getWhatsAppUrl } from '@/lib/safe-url'
import { siteConfig } from '@/config/site'

type WhatsAppActionProps = {
  className?: string
  compact?: boolean
  floating?: boolean
}

export function WhatsAppAction({
  className,
  compact = false,
  floating = false,
}: WhatsAppActionProps) {
  const href = getWhatsAppUrl(siteConfig.whatsappDigits)
  const label = compact ? 'WhatsApp' : 'Fale pelo WhatsApp'
  const classes = cn(
    'min-h-12 gap-2 rounded-lg text-base font-bold',
    floating
      ? 'border-[#1DA851] bg-[#25D366] px-4 text-[#092F19] shadow-xl hover:bg-[#20BD5A]'
      : 'border-[#14335C] bg-white text-[#14335C] hover:bg-[#F2F5F8]',
    className,
  )

  if (href) {
    return (
      <Button asChild variant={floating ? 'default' : 'outline'} className={classes}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="size-5" aria-hidden="true" />
          {label}
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </Button>
    )
  }

  return (
    <Button
      type="button"
      variant={floating ? 'default' : 'outline'}
      className={classes}
      asChild={false}
    >
      <MessageCircle className="size-5" aria-hidden="true" />
      {label}
    </Button>
  )
}
