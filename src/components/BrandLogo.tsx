import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

type BrandLogoProps = {
  /** Versão clara (branca e azul) para fundos azul-marinho, como cabeçalho e rodapé. */
  light?: boolean
  /** Versão compacta para o cabeçalho contraído ao rolar. */
  compact?: boolean
  className?: string
}

// Pilha de fontes geométricas, próxima da arte original (Futura/Century Gothic).
const SANS_STACK =
  "'Century Gothic', CenturyGothic, AppleGothic, Futura, 'Avenir Next', 'Trebuchet MS', Arial, sans-serif"

// Paleta da marca: azul-marinho do site, azul médio e branco.
const NAVY = '#0E2647'
const BLUE = '#2E6DB4'
const WHITE = '#FFFFFF'

/**
 * Marca oficial da PARH Aposentadoria, recriada em SVG a partir da arte enviada
 * (apenas o logotipo "parh APOSENTADORIA", sem o bloco de horários de atendimento).
 * Composição em três camadas: faixa superior sólida, nome "parh" entre faixas
 * (sobre faixa azul, para ler sobre o azul-marinho) e faixa inferior com "APOSENTADORIA".
 */
export function BrandLogo({ light = false, compact = false, className }: BrandLogoProps) {
  // Versão clara: faixas brancas e azul, texto azul-marinho na faixa inferior.
  // Versão escura (fundo claro): faixas em azul-marinho, texto branco.
  const topFill = light ? WHITE : NAVY
  const midFill = light ? BLUE : NAVY
  const midText = WHITE
  const bottomFill = light ? WHITE : NAVY
  const bottomText = light ? NAVY : WHITE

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
        {/* Faixa superior */}
        <rect x="0" y="0" width="340" height="50" fill={topFill} />
        {/* Nome "parh" entre as faixas */}
        <rect x="0" y="56" width="340" height="80" fill={midFill} />
        <text
          x="170"
          y="116"
          textAnchor="middle"
          fill={midText}
          fontFamily={SANS_STACK}
          fontSize="80"
          fontWeight="700"
          letterSpacing="-3"
        >
          parh
        </text>
        {/* Faixa inferior com o nome da atividade */}
        <rect x="0" y="142" width="340" height="48" fill={bottomFill} />
        <text
          x="170"
          y="175"
          textAnchor="middle"
          fill={bottomText}
          fontFamily={SANS_STACK}
          fontSize="26"
          fontWeight="700"
          letterSpacing="3.5"
        >
          APOSENTADORIA
        </text>
      </svg>
    </Link>
  )
}
