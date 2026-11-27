import { ExternalLink, LockKeyhole, PlugZap } from 'lucide-react'
import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { siteConfig } from '@/config/site'
import { usePageMeta } from '@/hooks/use-page-meta'
import { toSafeUrl } from '@/lib/safe-url'

export default function CollaboratorArea() {
  usePageMeta(
    'Área do Colaborador',
    'Informações sobre a futura integração com o sistema interno existente da PARH Aposentadoria.',
  )
  const portalUrl = toSafeUrl(siteConfig.collaboratorPortalUrl)

  return (
    <section className="bg-[#F7F8FA] py-16 sm:py-24">
      <div className="page-container">
        <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl bg-[#0E2647] p-8 text-center text-white shadow-xl sm:p-12">
          <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-[#C29435] text-[#142337]">
            {portalUrl ? (
              <LockKeyhole className="size-9" aria-hidden="true" />
            ) : (
              <PlugZap className="size-9" aria-hidden="true" />
            )}
          </div>
          <h1 className="mt-6 font-serif text-4xl font-bold text-white">Área do Colaborador</h1>
          <p className="mt-5 text-lg leading-relaxed text-[#D7E1EC]">
            A PARH utiliza um sistema interno já existente, desenvolvido e mantido separadamente
            deste site institucional. Nenhum sistema de autenticação ou banco de dados foi criado
            aqui.
          </p>
          {portalUrl ? (
            <Button
              asChild
              className="mt-8 min-h-12 gap-2 bg-[#C29435] font-bold text-[#142337] hover:bg-[#D5AD57]"
            >
              <a href={portalUrl} target="_blank" rel="noopener noreferrer">
                Acessar sistema interno
                <ExternalLink className="size-5" aria-hidden="true" />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </Button>
          ) : (
            <div className="mt-8 rounded-xl border border-[#E8C46D]/60 bg-white/10 p-5 text-left">
              <p className="font-bold text-[#F4D98E]">Integração pendente</p>
              <p className="mt-2 text-base leading-relaxed text-white">
                Integração pendente: o acesso ao sistema interno será disponibilizado em breve.
              </p>
            </div>
          )}
          <Button
            asChild
            variant="outline"
            className="mt-7 min-h-12 border-white bg-transparent font-bold text-white hover:bg-white hover:text-[#14335C]"
          >
            <Link to="/">Voltar ao início</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
