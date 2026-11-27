import {
  Compass,
  Eye,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react'

import { PageHeader } from '@/components/PageHeader'
import { PendingInfo } from '@/components/PendingInfo'
import { SectionHeading } from '@/components/SectionHeading'
import { siteConfig } from '@/config/site'
import { usePageMeta } from '@/hooks/use-page-meta'

export default function About() {
  usePageMeta(
    'Quem Somos',
    'Conheça a proposta institucional, missão, visão, valores e diferenciais da PARH Aposentadoria.',
  )

  return (
    <>
      <PageHeader
        title="Quem Somos"
        description="Atendimento previdenciário com clareza, respeito e atenção a cada história."
        breadcrumbs={[{ label: 'Quem Somos' }]}
      />

      <section className="py-14 sm:py-20">
        <div className="page-container grid gap-10 lg:grid-cols-2 lg:items-center">
          <figure>
            <div className="relative">
              <span
                className="absolute -bottom-4 -right-4 h-full w-full rounded-2xl border-2 border-[#C29435]"
                aria-hidden="true"
              />
              <img
                src={siteConfig.images.office}
                alt="Recepção profissional usada provisoriamente para representar o escritório"
                width="1000"
                height="750"
                fetchPriority="high"
                className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-lg"
              />
            </div>
            <figcaption className="mt-6 flex flex-wrap items-center gap-2 text-base text-[#43566B]">
              Fotografia oficial do escritório — <PendingInfo />
            </figcaption>
          </figure>

          <div>
            <SectionHeading
              eyebrow="Nossa história"
              title="Uma história construída com orientação e cuidado"
            />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-[#43566B]">
              <p>
                A PARH Aposentadoria atua para tornar temas previdenciários mais compreensíveis,
                apoiando pessoas na organização de informações e na avaliação de caminhos possíveis
                junto ao INSS.
              </p>
              <p>
                Este é um texto institucional provisório, preparado sem criar datas, números ou
                fatos não confirmados. A história oficial da empresa poderá substituí-lo diretamente
                nesta seção.
              </p>
            </div>
            <div className="mt-7 rounded-xl border border-[#D8B565] bg-[#FBF5E8] p-5">
              <h2 className="font-serif text-xl font-bold text-[#14335C]">Ano de fundação</h2>
              {siteConfig.foundingYear ? (
                <p className="mt-2 text-lg font-bold text-[#34475C]">{siteConfig.foundingYear}</p>
              ) : (
                <PendingInfo full className="mt-3" />
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-14 sm:py-20">
        <div className="page-container">
          <SectionHeading
            eyebrow="Nossa equipe"
            title="Pessoas preparadas para acolher e orientar"
            description="A apresentação da equipe será preenchida com nomes, fotografias e funções confirmados pela PARH."
            centered
          />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" role="list">
            {Array.from({ length: 3 }).map((_, index) => (
              <li
                key={index}
                className="rounded-2xl border border-[#DDE4EC] bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex size-28 items-center justify-center rounded-full bg-[#E9EEF4] text-[#14335C]">
                  <UsersRound className="size-12" aria-hidden="true" />
                </div>
                <div className="mt-5">
                  <PendingInfo label="Nome" />
                </div>
                <div className="mt-2">
                  <PendingInfo label="Função" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="page-container">
          <SectionHeading eyebrow="Nossos princípios" title="Missão, visão e valores" centered />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: 'Missão',
                text: 'Oferecer orientação previdenciária clara e responsável, respeitando a individualidade de cada pessoa.',
              },
              {
                icon: Eye,
                title: 'Visão',
                text: 'Ser reconhecida pela confiança, pelo cuidado no atendimento e pela qualidade da informação prestada.',
              },
              {
                icon: HeartHandshake,
                title: 'Valores',
                text: 'Ética, transparência, respeito, escuta atenta e compromisso com uma comunicação acessível.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-[#DDE4EC] bg-white p-7 shadow-sm"
              >
                <Icon className="size-10 text-[#8A651E]" aria-hidden="true" />
                <h3 className="mt-5 font-serif text-2xl font-bold text-[#14335C]">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#43566B]">{text}</p>
                <p className="mt-4 text-sm font-bold text-[#6B4E16]">
                  Texto provisório, sujeito à confirmação institucional.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0E2647] py-14 text-white sm:py-20">
        <div className="page-container">
          <SectionHeading eyebrow="Diferenciais" title="Cuidado em cada etapa" light centered />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" role="list">
            {[
              [HeartHandshake, 'Atendimento humanizado', 'Escuta respeitosa e linguagem clara.'],
              [Sparkles, 'Experiência', 'Atenção técnica ao histórico previdenciário.'],
              [ShieldCheck, 'Transparência', 'Orientações sem promessas de resultado.'],
              [Lightbulb, 'Acompanhamento', 'Informações sobre as etapas do serviço contratado.'],
            ].map(([Icon, title, text]) => {
              const ItemIcon = Icon as typeof HeartHandshake
              return (
                <li
                  key={title as string}
                  className="rounded-2xl border border-white/20 bg-white/5 p-6"
                >
                  <ItemIcon className="size-9 text-[#E8C46D]" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl font-bold text-white">
                    {title as string}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#D7E1EC]">{text as string}</p>
                </li>
              )
            })}
          </ul>
        </div>
      </section>
    </>
  )
}
