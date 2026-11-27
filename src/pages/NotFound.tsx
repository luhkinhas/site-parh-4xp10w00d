import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { usePageMeta } from '@/hooks/use-page-meta'

export default function NotFound() {
  usePageMeta('Página não encontrada')

  return (
    <section className="page-container py-20 text-center sm:py-28">
      <Compass className="mx-auto size-14 text-[#8A651E]" aria-hidden="true" />
      <p className="mt-5 text-sm font-extrabold uppercase tracking-[0.14em] text-[#8A651E]">
        Erro 404
      </p>
      <h1 className="mt-2 font-serif text-4xl font-bold text-[#14335C] sm:text-5xl">
        Página não encontrada
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#43566B]">
        O endereço pode ter mudado ou não existir. Volte ao início para continuar navegando pelo
        site da PARH.
      </p>
      <Button
        asChild
        className="mt-8 min-h-12 bg-[#14335C] px-6 font-bold text-white hover:bg-[#0E2647]"
      >
        <Link to="/">Voltar ao início</Link>
      </Button>
    </section>
  )
}
