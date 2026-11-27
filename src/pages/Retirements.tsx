import { CalendarCheck, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'

import { PageHeader } from '@/components/PageHeader'
import { ServiceCard } from '@/components/ServiceCard'
import { Button } from '@/components/ui/button'
import { retirementServices } from '@/data/services'
import { usePageMeta } from '@/hooks/use-page-meta'

export default function Retirements() {
  usePageMeta(
    'Aposentadorias',
    'Conheça modalidades de aposentadoria e entenda por que cada histórico previdenciário precisa de análise individual.',
  )

  return (
    <>
      <PageHeader
        title="Aposentadorias"
        description="Cada trajetória profissional é única. Conheça as modalidades que podem ser analisadas conforme idade, contribuições, atividade e condições pessoais."
        breadcrumbs={[{ label: 'Aposentadorias' }]}
      />
      <section className="py-14 sm:py-20">
        <div className="page-container">
          <div className="mx-auto max-w-4xl text-center">
            <CalendarCheck className="mx-auto size-12 text-[#8A651E]" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-3xl font-bold text-[#14335C]">
              Entenda as principais possibilidades
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#43566B]">
              Idade, tempo de contribuição, exposição a agentes nocivos, atividade rural e
              incapacidade podem levar a análises diferentes. As informações abaixo são gerais e não
              substituem a avaliação do caso concreto.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {retirementServices.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div className="mt-12 rounded-2xl bg-[#FBF5E8] p-7 text-center sm:p-10">
            <h2 className="font-serif text-3xl font-bold text-[#14335C]">
              Precisa entender o seu momento?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-[#43566B]">
              Inicie um pré-atendimento demonstrativo e indique qual modalidade deseja conhecer
              melhor.
            </p>
            <Button
              asChild
              className="mt-6 min-h-12 gap-2 bg-[#B68425] px-6 font-bold text-white hover:bg-[#956D1F]"
            >
              <Link to="/contato">
                <MessageCircle className="size-5" aria-hidden="true" />
                Solicitar atendimento
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
