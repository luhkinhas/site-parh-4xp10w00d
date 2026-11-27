import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

type BrandLogoProps = {
  light?: boolean
  className?: string
}

export function BrandLogo({ light = false, className }: BrandLogoProps) {
  return (
    <Link
      to="/"
      aria-label="PARH Aposentadoria — ir para o início"
      className={cn(
        'group inline-flex min-h-11 shrink-0 items-center rounded-md px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C29435] focus-visible:ring-offset-2',
        light && 'focus-visible:ring-offset-[#0E2647]',
        className,
      )}
    >
      <svg
        viewBox="0 0 205 64"
        width="205"
        height="64"
        role="img"
        aria-label="PARH Aposentadoria"
        className="h-14 w-auto max-w-[12.5rem]"
      >
        <path d="M18 27C40 1 116 1 147 21C119 9 58 10 18 27Z" fill="#C29435" />
        <path d="M30 25C53 8 111 9 141 23C105 14 61 15 30 25Z" fill="#F0D58F" />
        <text
          x="43"
          y="43"
          fill={light ? '#FFFFFF' : '#14335C'}
          fontFamily="Lora, Georgia, serif"
          fontSize="31"
          fontWeight="700"
          letterSpacing="1"
        >
          PARH
        </text>
        <text
          x="42"
          y="60"
          fill={light ? '#FFFFFF' : '#14335C'}
          fontFamily="Inter, Arial, sans-serif"
          fontSize="14"
          fontWeight="600"
        >
          Aposentadoria
        </text>
      </svg>
    </Link>
  )
}
