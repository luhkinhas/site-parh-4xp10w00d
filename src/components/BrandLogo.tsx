import { useId } from 'react'
import { Link } from 'react-router-dom'

import { cn } from '@/lib/utils'

type BrandLogoProps = {
  /**
   * "split": cabeçalho. A linha entre o azul-marinho e o branco passa no meio de "parh":
   * metade superior branca (sobre o azul-marinho), metade inferior preta (sobre o branco).
   * "mono": fundo azul-marinho sem divisão (rodapé), tudo branco.
   */
  variant?: 'split' | 'mono'
  className?: string
}

// Pilha de fontes geométricas, próxima da arte original (Futura/Century Gothic).
const SANS_STACK =
  "'Century Gothic', CenturyGothic, AppleGothic, Futura, 'Avenir Next', 'Trebuchet MS', Arial, sans-serif"

// Geometria do SVG: 340 x 185. A linha de divisão (y = 86) fica no meio das letras "parh".
const SPLIT_Y = 86
const PARH_PROPS = {
  x: 170,
  y: 110,
  textAnchor: 'middle' as const,
  fontFamily: SANS_STACK,
  fontSize: 96,
  fontWeight: 700,
  letterSpacing: -3,
}

/**
 * Marca oficial da PARH Aposentadoria, recriada em SVG a partir da arte enviada
 * (apenas o logotipo "parh APOSENTADORIA", sem o bloco de horários).
 * O tamanho vem da variável CSS --logo-h; a largura acompanha pela proporção do viewBox.
 * O SVG não tem fundo: a parte de cima é transparente e fica sobre a faixa azul-marinho.
 */
export function BrandLogo({ variant = 'split', className }: BrandLogoProps) {
  const id = useId().replace(/:/g, '')
  const split = variant === 'split'

  return (
    <Link
      to="/"
      aria-label="PARH Aposentadoria — ir para o início"
      className={cn(
        'inline-flex shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]',
        className,
      )}
    >
      <svg
        viewBox="0 0 340 185"
        aria-hidden="true"
        focusable="false"
        className="block"
        style={{
          height: 'var(--logo-h, 9rem)',
          width: 'calc(var(--logo-h, 9rem) * 340 / 185)',
        }}
      >
        {split ? (
          <>
            <defs>
              <clipPath id={`${id}-top`}>
                <rect x="0" y="0" width="340" height={SPLIT_Y} />
              </clipPath>
              <clipPath id={`${id}-bottom`}>
                <rect x="0" y={SPLIT_Y} width="340" height={185 - SPLIT_Y} />
              </clipPath>
            </defs>
            {/* Metade superior das letras: branca, sobre o azul-marinho */}
            <text {...PARH_PROPS} fill="#FFFFFF" clipPath={`url(#${id}-top)`}>
              parh
            </text>
            {/* Metade inferior das letras: preta, sobre o branco */}
            <text {...PARH_PROPS} fill="#000000" clipPath={`url(#${id}-bottom)`}>
              parh
            </text>
            {/* Retângulo preto com "APOSENTADORIA" branca, na parte branca do cabeçalho */}
            <rect x="20" y="140" width="300" height="45" fill="#000000" />
            <text
              x="170"
              y="172"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={SANS_STACK}
              fontSize="27"
              fontWeight="700"
              letterSpacing="3.5"
            >
              APOSENTADORIA
            </text>
          </>
        ) : (
          <>
            <text {...PARH_PROPS} fill="#FFFFFF">
              parh
            </text>
            <rect x="20" y="140" width="300" height="45" fill="#000000" />
            <text
              x="170"
              y="172"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily={SANS_STACK}
              fontSize="27"
              fontWeight="700"
              letterSpacing="3.5"
            >
              APOSENTADORIA
            </text>
          </>
        )}
      </svg>
    </Link>
  )
}
