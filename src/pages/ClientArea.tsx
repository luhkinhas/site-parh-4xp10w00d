import { FileUp, Hourglass, MessageSquareText, Search, Waypoints } from 'lucide-react'
import { Link } from 'react-router-dom'

import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/config/site'
import { usePageMeta } from '@/hooks/use-page-meta'
import { getEmailUrl, getPhoneUrl, getWhatsAppUrl } from '@/lib/safe-url'

export default function ClientArea() {
  usePageMeta(
    'Área do Cliente',
    'Conheça a proposta conceitual da futura Área do Cliente da PARH Aposentadoria.',
  )

  return (
    <>
      <PageHeader
        title="Área do Cliente"
        description="Um espaço digital pensado para facilitar o acompanhamento e a comunicação — ainda em preparação."
        breadcrumbs={[{ label: 'Área do Cliente' }]}
      />
      <section className="py-14 sm:py-20">
        <div className="page-container">
          <div className="mx-auto max-w-3xl text-center">
            <Hourglass className="mx-auto size-12 text-[#8A651E]" aria-hidden="true" />
            <h2 className="mt-4 font-serif text-3xl font-bold text-[#14335C]">
              Portal conceitual em preparação
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#43566B]">
              Esta página apresenta apenas a visão da futura área. Não há login, autenticação,
              acompanhamento conectado nem envio de arquivos nesta versão.
            </p>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                Waypoints,
                'Acompanhamento de solicitações',
                'Visualização futura das etapas e atualizações relevantes.',
              ],
              [
                Search,
                'Consulta de informações',
                'Acesso futuro a informações organizadas do atendimento.',
              ],
              [
                FileUp,
                'Envio de documentos',
                'Canal futuro e protegido, ainda não disponível neste site.',
              ],
              [
                MessageSquareText,
                'Comunicação com o escritório',
                'Troca futura de mensagens em um ambiente próprio.',
              ],
            ].map(([Icon, title, text]) => {
              const ItemIcon = Icon as typeof Waypoints
              return (
                <article
                  key={title as string}
                  className="rounded-2xl border border-[#DDE4EC] bg-white p-6 shadow-sm"
                >
                  <ItemIcon className="size-9 text-[#8A651E]" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-xl font-bold text-[#14335C]">
                    {title as string}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#43566B]">{text as string}</p>
                </article>
              )
            })}
          </div>
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl bg-[#FBF5E8] p-7 text-center sm:p-10">
            <h2 className="font-serif text-2xl font-bold text-[#14335C]">
              Como falar com a PARH agora
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-[#43566B]">
              Por enquanto, utilize o formulário de pré-atendimento ou um dos canais oficiais
              confirmados.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2 text-base">
              {siteConfig.whatsappNumber && (
                <a
                  href={getWhatsAppUrl(siteConfig.whatsappDigits)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-11 rounded-md border border-[#C29435] px-4 py-2 font-bold text-[#14335C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A651E]"
                >
                  WhatsApp: {siteConfig.whatsappNumber}
                </a>
              )}
              {siteConfig.phone && (
                <a
                  href={getPhoneUrl(siteConfig.phone)}
                  className="min-h-11 rounded-md border border-[#C29435] px-4 py-2 font-bold text-[#14335C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A651E]"
                >
                  Telefone: {siteConfig.phone}
                </a>
              )}
              {siteConfig.email && (
                <a
                  href={getEmailUrl(siteConfig.email)}
                  className="min-h-11 rounded-md border border-[#C29435] px-4 py-2 font-bold text-[#14335C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A651E]"
                >
                  E-mail: {siteConfig.email}
                </a>
              )}
            </div>
            <Button
              asChild
              className="mt-7 min-h-12 bg-[#14335C] px-6 font-bold text-white hover:bg-[#0E2647]"
            >
              <Link to="/contato">Ir para o pré-atendimento</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
