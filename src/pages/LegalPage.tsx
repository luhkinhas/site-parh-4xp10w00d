import { FileCheck2, Scale } from 'lucide-react'

import { PageHeader } from '@/components/PageHeader'
import { PendingInfo } from '@/components/PendingInfo'
import { usePageMeta } from '@/hooks/use-page-meta'

type LegalPageProps = {
  type: 'privacy' | 'terms'
}

const privacySections = [
  {
    title: '1. Situação desta versão',
    text: 'Esta versão do site é demonstrativa. O formulário de pré-atendimento simula o envio exclusivamente no navegador e não transmite, armazena ou persiste os dados preenchidos. Não há banco de dados conectado.',
  },
  {
    title: '2. Dados que não solicitamos',
    text: 'Nesta etapa, a PARH não solicita CPF, RG, senha do Meu INSS, senha do gov.br, documentos pessoais, dados bancários ou informações de pagamento. Não informe esses dados em campos de texto livre.',
  },
  {
    title: '3. Finalidade futura',
    text: 'Quando houver um canal definitivo de atendimento, dados de contato poderão ser usados para responder à solicitação e prestar orientações relacionadas ao serviço escolhido. Antes disso, esta política deverá ser revisada com as bases legais, prazos e responsáveis aplicáveis.',
  },
  {
    title: '4. Direitos e contato',
    text: 'Os meios para exercício dos direitos previstos na LGPD e o contato do responsável pelo tratamento serão incluídos após confirmação institucional. Até lá, os campos correspondentes permanecem identificados como pendentes.',
  },
  {
    title: '5. Segurança',
    text: 'Desconfie de solicitações enviadas por canais não confirmados. A PARH Aposentadoria não realiza procedimentos de prova de vida por chamadas de vídeo e nunca deve receber suas senhas por este site.',
  },
]

const termsSections = [
  {
    title: '1. Finalidade do site',
    text: 'Este site apresenta informações institucionais e conteúdo geral sobre serviços previdenciários. As informações não substituem análise individual, não constituem promessa de resultado e podem ser atualizadas conforme alterações legais ou confirmação dos dados da empresa.',
  },
  {
    title: '2. Uso responsável',
    text: 'O visitante deve utilizar o site de forma lícita e evitar o envio de dados sensíveis, documentos, credenciais ou informações de terceiros. É proibido tentar interferir no funcionamento do site ou usar seu conteúdo para se passar pela PARH.',
  },
  {
    title: '3. Pré-atendimento demonstrativo',
    text: 'O formulário atual apenas apresenta e valida a experiência de preenchimento. Ao confirmar, nenhum dado é transmitido ou armazenado, e o preenchimento não cria contratação, protocolo no INSS ou relação automática de prestação de serviços.',
  },
  {
    title: '4. Conteúdo e atualizações',
    text: 'Regras previdenciárias dependem da legislação e das circunstâncias de cada pessoa. O conteúdo poderá ser revisto sem aviso prévio para preservar clareza e atualidade, mas a análise definitiva exige avaliação profissional do caso.',
  },
  {
    title: '5. Integrações externas',
    text: 'A Área do Colaborador será apenas um redirecionamento para um sistema independente quando a URL oficial for configurada. A Área do Cliente é conceitual nesta versão e não oferece autenticação, acompanhamento ou upload de documentos.',
  },
]

export default function LegalPage({ type }: LegalPageProps) {
  const privacy = type === 'privacy'
  const title = privacy ? 'Política de Privacidade' : 'Termos de Uso'
  const sections = privacy ? privacySections : termsSections
  const Icon = privacy ? FileCheck2 : Scale

  usePageMeta(
    title,
    privacy
      ? 'Minuta da Política de Privacidade da PARH para a versão demonstrativa do site.'
      : 'Minuta dos Termos de Uso da versão demonstrativa do site da PARH.',
  )

  return (
    <>
      <PageHeader
        title={title}
        description="Documento provisório preparado para esta primeira versão institucional."
        breadcrumbs={[{ label: title }]}
        compact
      />
      <article className="py-14 sm:py-20">
        <div className="page-container max-w-4xl">
          <div className="flex flex-col gap-4 rounded-2xl border border-[#D8B565] bg-[#FBF5E8] p-6 sm:flex-row sm:items-center">
            <Icon className="size-10 shrink-0 text-[#8A651E]" aria-hidden="true" />
            <div>
              <h2 className="font-serif text-2xl font-bold text-[#14335C]">
                Minuta pendente de revisão jurídica
              </h2>
              <div className="mt-2">
                <PendingInfo full />
              </div>
            </div>
          </div>
          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <section
                key={section.title}
                aria-labelledby={section.title.replace(/\s+/g, '-').toLowerCase()}
              >
                <h2
                  id={section.title.replace(/\s+/g, '-').toLowerCase()}
                  className="font-serif text-2xl font-bold text-[#14335C]"
                >
                  {section.title}
                </h2>
                <p className="mt-3 text-lg leading-[1.75] text-[#43566B]">{section.text}</p>
              </section>
            ))}
          </div>
          <p className="mt-12 border-t border-[#DDE4EC] pt-6 text-base font-semibold text-[#5A6B7E]">
            Última versão: minuta inicial desta demonstração. Data de vigência e responsável: a
            confirmar.
          </p>
        </div>
      </article>
    </>
  )
}
