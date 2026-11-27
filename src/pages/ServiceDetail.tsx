import { ArrowLeft, ArrowRight, Check, ClipboardCheck, Info } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'

import { PageHeader } from '@/components/PageHeader'
import { ServiceIcon } from '@/components/ServiceIcon'
import { Button } from '@/components/ui/button'
import { getServiceBySlug, services } from '@/data/services'
import { usePageMeta } from '@/hooks/use-page-meta'
import { siteConfig } from '@/config/site'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)
  const currentIndex = service ? services.indexOf(service) : -1
  const previous = currentIndex > 0 ? services[currentIndex - 1] : null
  const next =
    currentIndex >= 0 && currentIndex < services.length - 1 ? services[currentIndex + 1] : null

  usePageMeta(
    service?.title ?? 'Serviço não encontrado',
    service?.summary ?? 'Consulte os serviços previdenciários da PARH Aposentadoria.',
  )

  if (!service) {
    return (
      <section className="page-container py-20 text-center">
        <h1 className="font-serif text-4xl font-bold text-[#14335C]">Serviço não encontrado</h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-[#43566B]">
          O endereço acessado não corresponde a um dos serviços disponíveis.
        </p>
        <Button asChild className="mt-7 min-h-12 bg-[#14335C] font-bold">
          <Link to="/servicos">Ver todos os serviços</Link>
        </Button>
      </section>
    )
  }

  const contactQuery = new URLSearchParams({ servico: service.slug }).toString()

  return (
    <>
      <PageHeader
        title={service.title}
        description={service.summary}
        breadcrumbs={[{ label: 'Serviços', to: '/servicos' }, { label: service.shortTitle }]}
        compact
      />
      <article className="py-14 sm:py-20">
        <div className="page-container grid gap-10 lg:grid-cols-[1fr_22rem] lg:items-start">
          <div>
            <section aria-labelledby="o-que-e">
              <div className="flex items-start gap-5">
                <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#14335C] text-[#E8C46D] shadow-md">
                  <ServiceIcon name={service.icon} className="size-9" />
                </div>
                <div>
                  <p className="text-sm font-extrabold uppercase tracking-[0.14em] text-[#8A651E]">
                    Entenda o serviço
                  </p>
                  <h2 id="o-que-e" className="mt-1 font-serif text-3xl font-bold text-[#14335C]">
                    O que é
                  </h2>
                </div>
              </div>
              <p className="mt-7 text-lg leading-[1.75] text-[#34475C]">{service.explanation}</p>
            </section>

            <section className="mt-12" aria-labelledby="requisitos-gerais">
              <div className="flex items-center gap-3">
                <ClipboardCheck className="size-8 text-[#8A651E]" aria-hidden="true" />
                <h2 id="requisitos-gerais" className="font-serif text-3xl font-bold text-[#14335C]">
                  Requisitos gerais
                </h2>
              </div>
              <ul className="mt-6 space-y-4" role="list">
                {service.requirements.map((requirement) => (
                  <li
                    key={requirement}
                    className="flex items-start gap-3 rounded-xl border border-[#E0E6ED] bg-[#F7F8FA] p-4 text-base leading-relaxed text-[#34475C]"
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#C29435] text-white">
                      <Check className="size-4" aria-hidden="true" />
                    </span>
                    {requirement}
                  </li>
                ))}
              </ul>
              <div
                className="mt-6 flex items-start gap-3 rounded-xl border border-[#D8B565] bg-[#FBF5E8] p-5 text-base leading-relaxed text-[#4E3D1B]"
                role="note"
              >
                <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
                <p>
                  <strong>Informações gerais.</strong> Cada caso é avaliado individualmente; a
                  análise definitiva é feita pela equipe PARH. O conteúdo não representa promessa de
                  concessão ou de resultado.
                </p>
              </div>
              <div
                className="mt-4 flex items-start gap-3 rounded-xl border border-[#C29435] bg-[#14335C] p-5 text-base leading-relaxed text-white"
                role="note"
              >
                <Info className="mt-0.5 size-5 shrink-0 text-[#E8C46D]" aria-hidden="true" />
                <p>
                  <strong>Contagem gratuita.</strong> {siteConfig.freeCountingNotice}
                </p>
              </div>
            </section>

            <nav
              aria-label="Serviços anterior e próximo"
              className="mt-12 grid gap-4 border-t border-[#DDE4EC] pt-8 sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  to={`/servicos/${previous.slug}`}
                  className="group rounded-xl border border-[#DDE4EC] p-5 text-left shadow-sm hover:border-[#C29435] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B711F]"
                >
                  <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#6B4E16]">
                    <ArrowLeft
                      className="size-4 transition-transform motion-safe:group-hover:-translate-x-1"
                      aria-hidden="true"
                    />
                    Serviço anterior
                  </span>
                  <span className="mt-2 block font-serif text-lg font-bold text-[#14335C]">
                    {previous.shortTitle}
                  </span>
                </Link>
              ) : (
                <span aria-hidden="true" />
              )}
              {next ? (
                <Link
                  to={`/servicos/${next.slug}`}
                  className="group rounded-xl border border-[#DDE4EC] p-5 text-left shadow-sm hover:border-[#C29435] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B711F] sm:text-right"
                >
                  <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#6B4E16] sm:justify-end">
                    Próximo serviço
                    <ArrowRight
                      className="size-4 transition-transform motion-safe:group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="mt-2 block font-serif text-lg font-bold text-[#14335C]">
                    {next.shortTitle}
                  </span>
                </Link>
              ) : null}
            </nav>
          </div>

          <aside
            className="rounded-2xl bg-[#0E2647] p-7 text-white shadow-xl lg:sticky lg:top-28"
            aria-labelledby="atendimento-service"
          >
            <h2 id="atendimento-service" className="font-serif text-2xl font-bold text-white">
              Converse sobre o seu caso
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#D7E1EC]">
              Solicite um pré-atendimento para explicar sua necessidade. Nesta etapa demonstrativa,
              nenhum dado será armazenado ou transmitido.
            </p>
            <Button
              asChild
              className="mt-6 min-h-12 w-full bg-[#C29435] px-5 font-bold text-[#142337] hover:bg-[#D5AD57]"
            >
              <Link to={`/contato?${contactQuery}`}>Solicitar atendimento</Link>
            </Button>
            <Link
              to="/servicos"
              className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md text-base font-bold text-white underline decoration-[#C29435] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
            >
              <ArrowLeft className="size-5" aria-hidden="true" />
              Voltar para Serviços
            </Link>
          </aside>
        </div>
      </article>
    </>
  )
}
