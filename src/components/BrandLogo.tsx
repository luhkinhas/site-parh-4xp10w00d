import { useId } from 'react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

type BrandLogoProps = {
  /** Versão clara (branca) para fundos azul-marinho, como cabeçalho e rodapé. */
  light?: boolean
  /** Versão compacta para o cabeçalho contraído ao rolar. */
  compact?: boolean
  className?: string
}

// Pilha de fontes geométricas, próxima da arte original (Futura/Century Gothic).
const SANS_STACK =
  "'Century Gothic', CenturyGothic, AppleGothic, Futura, 'Avenir Next', 'Trebuchet MS', Arial, sans-serif"

/**
 * Marca oficial da PARH Aposentadoria, recriada em SVG a partir da arte enviada
 * (apenas o logotipo "parh APOSENTADORIA", sem o bloco de horários de atendimento).
 * Letras minúsculas "parh" cortadas por uma faixa (transparente) e faixa sólida
 * com "APOSENTADORIA" em cor contrastante.
 */
export function BrandLogo({ light = false, compact = false, className }: BrandLogoProps) {
  const rawId = useId()
  // useId devolve ids que podem conter ":" — invalido em url(#id); remove tudo que não for [A-Za-z0-9_-].
  const maskId = `parh-faixa-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`
  const ink = light ? '#FFFFFF' : '#1D1D1B'
  const bandText = light ? '#0E2647' : '#FFFFFF'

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
        viewBox="0 0 340 190"
        width="340"
        height="190"
        role="img"
        aria-label="PARH Aposentadoria"
        className={cn('w-auto', compact ? 'h-9 sm:h-10' : 'h-12 sm:h-14')}
      >
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="340" height="190">
          <rect x="0" y="0" width="340" height="190" fill="#fff" />
          <rect x="0" y="70" width="340" height="28" fill="#000" />
        </mask>
        <text
          x="170"
          y="124"
          textAnchor="middle"
          fill={ink}
          fontFamily={SANS_STACK}
          fontSize="148"
          fontWeight="700"
          letterSpacing="-4"
          mask={`url(#${maskId})`}
        >
          parh
        </text>
        <rect x="0" y="128" width="340" height="60" fill={ink} />
        <text
          x="170"
          y="168"
          textAnchor="middle"
          fill={bandText}
          fontFamily={SANS_STACK}
          fontSize="28"
          fontWeight="700"
          letterSpacing="3.5"
        >
          APOSENTADORIA
        </text>
      </svg>
    </Link>
  )
}
