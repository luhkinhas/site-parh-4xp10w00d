import { useEffect, useState } from 'react'
import { Pause, Play, Star } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

const placeholders = [
  'Espaço reservado para depoimento autorizado',
  'Relato de cliente será publicado após autorização',
  'Novos depoimentos serão apresentados aqui',
]

export function TestimonialsCarousel() {
  const [api, setApi] = useState<CarouselApi>()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setPlaying(!reducedMotion)
  }, [])

  useEffect(() => {
    if (!api || !playing) return
    const interval = window.setInterval(() => api.scrollNext(), 6500)
    return () => window.clearInterval(interval)
  }, [api, playing])

  return (
    <div>
      <Carousel
        setApi={setApi}
        opts={{ align: 'start', loop: true }}
        aria-label="Depoimentos de clientes"
        className="px-12"
        onMouseEnter={() => setPlaying(false)}
        onMouseLeave={() => {
          if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setPlaying(true)
          }
        }}
      >
        <CarouselContent>
          {placeholders.map((label, index) => (
            <CarouselItem
              key={label}
              aria-label={`${index + 1} de ${placeholders.length}`}
              className="md:basis-1/2 lg:basis-1/3"
            >
              <article className="flex min-h-64 h-full flex-col justify-between rounded-2xl border border-[#DDE4EC] bg-white p-6 shadow-[0_2px_12px_rgba(20,51,92,0.08)]">
                <div>
                  <div className="flex gap-1 text-[#9B711F]" aria-label="Sem avaliação publicada">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="size-5" fill="none" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="mt-5 font-serif text-xl font-bold leading-relaxed text-[#14335C]">
                    Depoimentos reais em breve
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#43566B]">
                    Aguardando autorização de clientes para publicação.
                  </p>
                </div>
                <p className="mt-6 border-t border-[#E5EAF0] pt-4 text-sm font-bold uppercase tracking-wide text-[#5A6B7E]">
                  {label}
                </p>
              </article>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-0 size-11 border-[#A87C24] text-[#14335C]" />
        <CarouselNext className="right-0 size-11 border-[#A87C24] text-[#14335C]" />
      </Carousel>
      <div className="mt-5 flex justify-center">
        <Button
          type="button"
          variant="outline"
          className="min-h-11 gap-2 border-[#A87C24] text-base font-bold text-[#14335C]"
          aria-label={
            playing ? 'Pausar rotação dos depoimentos' : 'Reproduzir rotação dos depoimentos'
          }
          onClick={() => setPlaying((value) => !value)}
        >
          {playing ? (
            <Pause className="size-5" aria-hidden="true" />
          ) : (
            <Play className="size-5" aria-hidden="true" />
          )}
          {playing ? 'Pausar' : 'Reproduzir'}
        </Button>
      </div>
    </div>
  )
}
