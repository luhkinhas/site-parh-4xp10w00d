import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  HeartHandshake,
  ShieldAlert,
  UsersRound,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { PendingInfo } from '@/components/PendingInfo'
import { SectionHeading } from '@/components/SectionHeading'
import { ServiceCard } from '@/components/ServiceCard'
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel'
import { WhatsAppAction } from '@/components/WhatsAppAction'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/config/site'
import { services } from '@/data/services'
import { usePageMeta } from '@/hooks/use-page-meta'

const featuredSlugs = [
  'aposentadoria-por-idade',
  'aposentadoria-por-tempo-de-contribuicao-e-regras-de-transicao',
  'revisao-de-beneficios',
  'bpc-loas',
]

const featuredServices = featuredSlugs
  .map((slug) => services.find((service) => service.slug === slug))
  .filter((service): service is (typeof services)[number] => Boolean(service))

const faqItems = [
  {
    question: 'Quando posso me aposentar?',
    answer:
      'A resposta depende da sua idade, do tempo e tipo de contribuição e da data em que você começou a contribuir. Uma análise do histórico previdenciário permite comparar as regras vigentes e identificar possibilidades, sem garantia antecipada de concessão.',
  },
  {
    question: 'Quais documentos são necessários?',
    answer:
      'Os documentos variam conforme o benefício. Em geral, a análise pode envolver documentos de identificação, carteira de trabalho, extrato do CNIS, carnês e comprovantes de atividades; a equipe orienta o que é pertinente em cada caso. Não envie documentos ou senhas por canais não confirmados.',
  },
  {
    question: 'Como saber meu tempo de contribuição?',
    answer:
      'O extrato do CNIS reúne os principais vínculos e contribuições registrados no INSS, mas pode conter lacunas ou divergências. A conferência considera também carteiras de trabalho, guias e outros documentos relacionados à vida profissional.',
  },
  {
    question: 'Como funciona o planejamento previdenciário?',
    answer:
      'O planejamento organiza o histórico contributivo, confere cadastros e compara cenários permitidos pela legislação atual. Ele serve para apoiar decisões mais conscientes e deve ser atualizado se houver mudanças relevantes nas regras ou nas contribuições.',
  },
  {
    question: 'Como acompanhar minha solicitação?',
    answer:
      'O acompanhamento e os canais utilizados serão definidos no atendimento, de acordo com o serviço contratado. A futura Área do Cliente está em preparação; até lá, confirme qualquer atualização diretamente pelos canais oficiais da PARH.',
  },
  {
    question: 'A contagem (análise) é paga?',
    answer:
      'Não. A contagem — a análise do seu histórico previdenciário — é gratuita. Você só começa a pagar depois de começar a receber o benefício. A análise explica os caminhos possíveis e não garante a concessão do benefício.',
  },
  {
    question: 'Como entrar em contato com a PARH?',
    answer:
      'Você pode falar conosco pelo WhatsApp, pelos telefones fixos ou pelo e-mail exibidos no rodapé, ou ainda pelo formulário de pré-atendimento desta página. Atendemos terças e quintas das 8h às 16h30 e domingos das 9h às 12h.',
  },
]

export default function Index() {
  usePageMeta(
    undefined,
    'Planejamento previdenciário com segurança, clareza e orientação especializada para aposentadorias e benefícios do INSS.',
  )

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#E5EAF0] bg-white">
        <div className="page-container grid min-h-[30rem] items-center gap-8 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:py-0">
          <div className="relative z-10 py-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 duration-500">
            <p className="mb-3 text-sm font-extrabold uppercase tracking-[0.14em] text-[#8A651E]">
              Há {siteConfig.yearsOfExperience} anos no mercado
            </p>
            <h1 className="max-w-2xl font-serif text-4xl font-bold leading-[1.08] text-[#14335C] sm:text-5xl">
              Planejamento previdenciário com segurança e clareza.
            </h1>
            <span className="mt-5 block h-1 w-20 rounded-full bg-[#C29435]" aria-hidden="true" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#34475C] sm:text-xl">
              Conheça seus direitos e planeje sua aposentadoria com orientação especializada,
              atenção e transparência.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                className="min-h-12 gap-2 bg-[#B68425] px-6 text-base font-bold text-white shadow-md hover:bg-[#956D1F]"
              >
                <Link to="/contato">
                  <CalendarDays className="size-5" aria-hidden="true" />
                  Agendar atendimento
                </Link>
              </Button>
              <WhatsAppAction />
            </div>
          </div>

          <div className="relative min-h-[22rem] self-stretch overflow-hidden rounded-3xl lg:-mr-[max(1.5rem,calc((100vw-75rem)/2))] lg:rounded-none lg:rounded-bl-[5rem]">
            <img
              src={siteConfig.images.hero}
              alt="Casal de idosos sorridente em um ambiente externo iluminado"
              width="1200"
              height="900"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-center motion-safe:animate-in motion-safe:fade-in duration-500"
            />
            <div
              className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent lg:w-36"
              aria-hidden="true"
            />
            <div
              className="absolute -bottom-36 -right-28 size-80 rounded-full border-[2.6rem] border-[#E0B64A] shadow-[0_0_0_18px_rgba(14,38,71,0.88)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-16 sm:py-20">
        <div className="page-container">
          <div className="grid gap-8 lg:grid-cols-[0.72fr_2.28fr] lg:items-start">
            <div>
              <SectionHeading
                eyebrow="Nossos serviços"
                title="Soluções completas para a sua aposentadoria"
              />
              <Link
                to="/servicos"
                className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-md font-bold text-[#694D16] underline decoration-[#C29435] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B711F]"
              >
                Ver todos os serviços
                <ArrowRight className="size-5" aria-hidden="true" />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {featuredServices.map((service) => (
                <div key={service.slug} className="reveal">
                  <ServiceCard service={service} compact />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0E3157] text-white" aria-labelledby="credibilidade-title">
        <div className="sr-only" id="credibilidade-title">
          Credibilidade institucional
        </div>
        <div className="page-container grid divide-y divide-[#C29435]/55 py-8 md:grid-cols-2 md:divide-x md:divide-y-0 xl:grid-cols-4">
          {[
            {
              icon: Award,
              title: 'Anos de experiência',
              text: `${siteConfig.yearsOfExperience} anos de atuação no mercado`,
            },
            { icon: UsersRound, title: 'Atendimentos realizados', pending: true },
            {
              icon: HeartHandshake,
              title: 'Atendimento humanizado',
              text: 'Respeito, paciência e atenção em todas as etapas',
            },
            {
              icon: BriefcaseBusiness,
              title: 'Experiência previdenciária',
              text: 'Orientação cuidadosa para cada história',
            },
          ].map(({ icon: Icon, title, text, pending }) => (
            <div key={title} className="flex min-h-44 items-center gap-4 px-4 py-7 md:px-7">
              <Icon className="size-11 shrink-0 text-[#E8C46D]" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-xl font-bold text-white">{title}</h2>
                {pending ? (
                  <PendingInfo full className="mt-3" />
                ) : (
                  <p className="mt-2 text-base leading-relaxed text-[#D7E1EC]">{text}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="page-container grid gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="grid gap-8 sm:grid-cols-[0.85fr_1.15fr] sm:items-center">
            <figure className="relative">
              <span
                className="absolute -bottom-3 -right-3 size-full rounded-2xl border-2 border-[#C29435]"
                aria-hidden="true"
              />
              <img
                src={siteConfig.images.office}
                alt="Recepção profissional de escritório, fotografia provisória"
                width="1000"
                height="750"
                loading="lazy"
                decoding="async"
                className="relative aspect-[4/3] w-full rounded-2xl object-cover shadow-lg"
              />
              <figcaption className="relative mt-4 text-sm font-semibold text-[#5A6B7E]">
                Imagem provisória — substituir pela fotografia oficial do escritório.
              </figcaption>
            </figure>
            <div>
              <SectionHeading
                eyebrow="Sobre a PARH"
                title="Uma trajetória dedicada ao seu futuro"
              />
              <p className="mt-6 text-base leading-relaxed text-[#43566B]">
                A PARH Aposentadoria tem como propósito orientar pessoas na compreensão de seus
                direitos previdenciários, com comunicação clara, cuidado e responsabilidade.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#43566B]">
                Atuando há {siteConfig.yearsOfExperience} anos no mercado — desde{' '}
                {siteConfig.foundingYear} —, a PARH traz o sonho do trabalhador brasileiro para a
                realidade, com orientação clara e cuidadosa em cada etapa.
              </p>
              <Button
                asChild
                variant="outline"
                className="mt-6 min-h-11 border-[#A87C24] font-bold text-[#14335C]"
              >
                <Link to="/quem-somos">Conheça a PARH</Link>
              </Button>
            </div>
          </div>

          <div className="border-t border-[#C29435]/55 pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0">
            <SectionHeading eyebrow="Como funciona" title="Um processo simples e seguro" />
            <ol className="relative mt-9 grid gap-7 sm:grid-cols-3" role="list">
              <span
                className="absolute left-[12%] right-[12%] top-5 hidden h-0.5 bg-[#C29435]/55 sm:block"
                aria-hidden="true"
              />
              {[
                ['Primeiro contato', 'Você entra em contato conosco e informa a sua necessidade.'],
                [
                  'Análise previdenciária (contagem)',
                  'Avaliamos as informações do seu caso e explicamos os caminhos possíveis. A contagem é gratuita.',
                ],
                [
                  'Orientação e acompanhamento',
                  'Você recebe orientação clara e acompanhamento conforme o serviço contratado.',
                ],
              ].map(([title, text], index) => (
                <li key={title} className="relative reveal">
                  <span className="relative z-10 flex size-11 items-center justify-center rounded-full bg-[#B68425] font-serif text-xl font-bold text-white shadow-sm">
                    {index + 1}
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#14335C]">{title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[#43566B]">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-16 sm:py-20">
        <div className="page-container">
          <SectionHeading
            eyebrow="Depoimentos"
            title="O que nossos clientes dizem"
            description="Este espaço está preparado para receber relatos reais somente após a autorização dos clientes. Nenhum depoimento fictício é exibido."
            centered
          />
          <div className="mt-10">
            <TestimonialsCarousel />
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="page-container">
          <div className="grid gap-6 rounded-3xl border border-[#D8B565] bg-[#FBF5E8] p-7 shadow-sm sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <ShieldAlert className="size-14 text-[#8A651E]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-3xl font-bold text-[#14335C]">
                Atenção: proteja-se contra golpes
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-[#3B4D60]">
                Desconfie de pedidos de pagamento, links ou dados pessoais enviados por canais não
                confirmados.{' '}
                <strong>
                  A PARH Aposentadoria não realiza procedimentos de prova de vida por chamadas de
                  vídeo.
                </strong>
              </p>
              <p className="mt-2 text-base leading-relaxed text-[#43566B]">
                Confirme qualquer solicitação pelos canais oficiais publicados no rodapé deste site.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="min-h-12 border-[#8A651E] bg-white font-bold text-[#14335C]"
            >
              <Link to="/seguranca">Ver orientações de segurança</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20 pt-6 sm:pb-24">
        <div className="page-container max-w-4xl">
          <SectionHeading eyebrow="Tire suas dúvidas" title="Perguntas frequentes" centered />
          <Accordion
            type="single"
            collapsible
            className="mt-9 rounded-2xl border border-[#DDE4EC] bg-white px-5 shadow-sm sm:px-7"
          >
            {faqItems.map((item, index) => (
              <AccordionItem key={item.question} value={`faq-${index}`}>
                <AccordionTrigger className="min-h-16 text-left font-serif text-lg font-bold text-[#14335C] hover:text-[#795817] hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-base leading-relaxed text-[#43566B]">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#14335C] py-14 text-white">
        <div
          className="absolute -right-20 -top-28 size-72 rounded-full border-[2rem] border-[#C29435]/20"
          aria-hidden="true"
        />
        <div className="page-container relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="max-w-3xl font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
              Pronto para planejar sua aposentadoria com tranquilidade?
            </h2>
            <p className="mt-3 text-lg text-[#D7E1EC]">
              Comece com informação clara e atendimento cuidadoso.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="min-h-12 gap-2 bg-[#C29435] px-6 font-bold text-[#142337] hover:bg-[#D5AD57]"
            >
              <Link to="/contato">
                <CheckCircle2 className="size-5" aria-hidden="true" />
                Agendar atendimento
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="min-h-12 border-white bg-transparent px-6 font-bold text-white hover:bg-white hover:text-[#14335C]"
            >
              <Link to="/servicos">Conheça nossos serviços</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
