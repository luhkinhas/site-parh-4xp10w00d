import {
  AlertTriangle,
  CheckCircle2,
  Link2Off,
  MessageCircleWarning,
  ShieldCheck,
  VideoOff,
  XCircle,
} from 'lucide-react'
import { Link } from 'react-router-dom'

import { PageHeader } from '@/components/PageHeader'
import { Button } from '@/components/ui/button'
import { usePageMeta } from '@/hooks/use-page-meta'

const scamTypes = [
  {
    icon: VideoOff,
    title: 'Falsa prova de vida por vídeo',
    warning:
      'Golpistas podem pedir chamada de vídeo, movimentos diante da câmera ou exibição de documentos.',
    doText: 'Encerre a chamada e confirme a solicitação por um canal oficial conhecido.',
    dontText:
      'Não mostre documentos, não compartilhe a tela e não faça reconhecimento facial em links recebidos.',
  },
  {
    icon: MessageCircleWarning,
    title: 'Liberação falsa de benefício',
    warning: 'Mensagens podem prometer valores, revisões ou pagamentos mediante taxa antecipada.',
    doText:
      'Consulte o aplicativo ou site oficial Meu INSS e confirme com a equipe pelos canais publicados neste site.',
    dontText: 'Não faça PIX nem pague boletos para supostamente liberar benefício ou atrasados.',
  },
  {
    icon: Link2Off,
    title: 'Links que imitam o Meu INSS',
    warning:
      'Páginas falsas tentam capturar senhas, códigos e dados pessoais usando aparência semelhante à oficial.',
    doText:
      'Digite o endereço oficial no navegador ou use o aplicativo instalado por uma loja oficial.',
    dontText:
      'Não informe senha do gov.br, código de verificação ou dados bancários após clicar em mensagem recebida.',
  },
]

export default function Security() {
  usePageMeta(
    'Segurança e Golpes',
    'Orientações para reconhecer golpes relacionados a aposentadorias, benefícios e INSS.',
  )

  return (
    <>
      <PageHeader
        title="Segurança e prevenção a golpes"
        description="Informação e confirmação pelos canais oficiais ajudam a proteger seus dados, seu benefício e sua tranquilidade."
        breadcrumbs={[{ label: 'Segurança' }]}
      />
      <section className="py-14 sm:py-20">
        <div className="page-container">
          <div className="rounded-2xl border-2 border-[#C29435] bg-[#FBF5E8] p-7 sm:p-10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#14335C] text-[#E8C46D]">
                <ShieldCheck className="size-8" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-3xl font-bold text-[#14335C]">Aviso importante</h2>
                <p className="mt-3 text-xl font-bold leading-relaxed text-[#3B4D60]">
                  A PARH Aposentadoria não realiza procedimentos de prova de vida por chamadas de
                  vídeo.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="font-serif text-3xl font-bold text-[#14335C]">
              Golpes comuns e como agir
            </h2>
            <div className="mt-7 grid gap-6 lg:grid-cols-3">
              {scamTypes.map(({ icon: Icon, title, warning, doText, dontText }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-[#DDE4EC] bg-white p-6 shadow-sm"
                >
                  <Icon className="size-10 text-[#A13F2E]" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl font-bold text-[#14335C]">{title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#43566B]">{warning}</p>
                  <div className="mt-5 space-y-4 border-t border-[#E5EAF0] pt-5">
                    <div className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-0.5 size-5 shrink-0 text-[#287044]"
                        aria-hidden="true"
                      />
                      <p className="text-base leading-relaxed text-[#34475C]">
                        <strong>Faça:</strong> {doText}
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <XCircle
                        className="mt-0.5 size-5 shrink-0 text-[#A13F2E]"
                        aria-hidden="true"
                      />
                      <p className="text-base leading-relaxed text-[#34475C]">
                        <strong>Não faça:</strong> {dontText}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-8 rounded-2xl bg-[#0E2647] p-7 text-white sm:p-10 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <AlertTriangle className="size-12 text-[#E8C46D]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-2xl font-bold text-white">
                Recebeu uma solicitação inesperada?
              </h2>
              <p className="mt-3 text-lg leading-relaxed text-[#D7E1EC]">
                Não responda com dados pessoais. Interrompa o contato e procure a PARH usando
                somente os canais oficiais apresentados neste site. Se houver suspeita de acesso
                indevido, altere suas senhas nos serviços oficiais e registre a ocorrência nos
                canais competentes.
              </p>
            </div>
            <Button
              asChild
              className="min-h-12 bg-[#C29435] font-bold text-[#142337] hover:bg-[#D5AD57]"
            >
              <Link to="/contato">Confirmar pelos canais oficiais</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
