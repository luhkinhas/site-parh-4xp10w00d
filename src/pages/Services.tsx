import { Info } from 'lucide-react'

import { PageHeader } from '@/components/PageHeader'
import { ServiceCard } from '@/components/ServiceCard'
import { services } from '@/data/services'
import { usePageMeta } from '@/hooks/use-page-meta'
import { siteConfig } from '@/config/site'

export default function Services() {
  usePageMeta(
    'Serviços',
    'Conheça os serviços de orientação previdenciária da PARH — contagem (análise) gratuita, você só paga quando começar a receber o benefício.',
  )

  return (
    <>
      <PageHeader
        title="Nossos Serviços"
        description="Orientação clara e análise individual para diferentes momentos da sua vida previdenciária."
        breadcrumbs={[{ label: 'Serviços' }]}
      />
      <section className="bg-[#F7F8FA] py-14 sm:py-20" aria-labelledby="lista-servicos">
        <div className="page-container">
          <h2 id="lista-servicos" className="sr-only">
            Lista com doze serviços previdenciários
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
          <div
            className="mt-9 flex items-start gap-3 rounded-xl border border-[#D8B565] bg-[#FBF5E8] p-5 text-base leading-relaxed text-[#4E3D1B]"
            role="note"
          >
            <Info className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
            <p>{siteConfig.freeCountingNotice}</p>
          </div>
        </div>
      </section>
    </>
  )
}
