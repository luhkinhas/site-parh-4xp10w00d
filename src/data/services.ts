export type ServiceIconName =
  | 'calendar'
  | 'clock'
  | 'shield'
  | 'wheat'
  | 'accessibility'
  | 'activity'
  | 'heartPulse'
  | 'handHeart'
  | 'users'
  | 'fileSearch'
  | 'map'
  | 'listChecks'

export type Service = {
  slug: string
  title: string
  shortTitle: string
  summary: string
  explanation: string
  requirements: string[]
  icon: ServiceIconName
  retirement: boolean
}

export const services: Service[] = [
  {
    slug: 'aposentadoria-por-idade',
    title: 'Aposentadoria por Idade',
    shortTitle: 'Aposentadoria por Idade',
    summary: 'Orientação sobre idade mínima, carência e contribuições para o pedido ao INSS.',
    explanation:
      'A aposentadoria por idade é destinada a quem alcança a idade mínima prevista e cumpre o período contributivo aplicável ao seu histórico. As regras podem variar conforme a data de filiação ao INSS, o tipo de atividade e eventuais períodos reconhecidos.',
    requirements: [
      'Alcançar a idade mínima aplicável ao caso e à regra previdenciária vigente.',
      'Comprovar a carência e o tempo mínimo de contribuição exigidos.',
      'Conferir vínculos, remunerações e contribuições registrados no CNIS.',
      'Apresentar os documentos necessários para comprovar períodos não reconhecidos automaticamente.',
    ],
    icon: 'calendar',
    retirement: true,
  },
  {
    slug: 'aposentadoria-por-tempo-de-contribuicao-e-regras-de-transicao',
    title: 'Aposentadoria por Tempo de Contribuição e Regras de Transição',
    shortTitle: 'Aposentadoria por Tempo',
    summary: 'Análise das regras de transição e do tempo contributivo acumulado.',
    explanation:
      'Após a Reforma da Previdência, a aposentadoria exclusivamente por tempo de contribuição ficou restrita a direitos adquiridos, mas existem regras de transição para determinados segurados. A análise compara idade, pontos, pedágios e tempo contribuído para identificar quais regras podem ser consideradas.',
    requirements: [
      'Verificar a data de ingresso no Regime Geral de Previdência Social.',
      'Apurar o tempo total de contribuição até os marcos previstos em lei.',
      'Avaliar o possível direito adquirido antes da Reforma da Previdência.',
      'Comparar as regras de transição aplicáveis, sem garantia prévia de concessão.',
    ],
    icon: 'clock',
    retirement: true,
  },
  {
    slug: 'aposentadoria-especial',
    title: 'Aposentadoria Especial',
    shortTitle: 'Aposentadoria Especial',
    summary: 'Avaliação de atividades com exposição habitual a agentes prejudiciais à saúde.',
    explanation:
      'A aposentadoria especial considera períodos de trabalho com exposição efetiva a agentes químicos, físicos ou biológicos prejudiciais à saúde, conforme a legislação de cada época. O enquadramento depende de documentação técnica e da análise individual dos períodos trabalhados.',
    requirements: [
      'Comprovar exposição habitual e permanente a agentes nocivos nos períodos analisados.',
      'Apresentar documentos como PPP e, quando necessário, laudos técnicos correspondentes.',
      'Cumprir o tempo de atividade especial e os demais critérios da regra aplicável.',
      'Avaliar idade mínima ou regra de transição quando exigida para o caso.',
    ],
    icon: 'shield',
    retirement: true,
  },
  {
    slug: 'aposentadoria-rural',
    title: 'Aposentadoria Rural',
    shortTitle: 'Aposentadoria Rural',
    summary:
      'Orientação para trabalhadores rurais e segurados especiais comprovarem sua atividade.',
    explanation:
      'A aposentadoria rural atende trabalhadores que exercem atividade no campo, inclusive segurados especiais em regime de economia familiar, desde que preencham os critérios aplicáveis. A comprovação costuma reunir documentos contemporâneos e outros elementos que demonstrem o exercício rural.',
    requirements: [
      'Atingir a idade mínima aplicável à categoria e ao histórico do segurado.',
      'Comprovar o período de atividade rural correspondente à carência exigida.',
      'Reunir documentos que indiquem o exercício rural no período declarado.',
      'Avaliar vínculos urbanos ou outras atividades que possam interferir no enquadramento.',
    ],
    icon: 'wheat',
    retirement: true,
  },
  {
    slug: 'aposentadoria-da-pessoa-com-deficiencia',
    title: 'Aposentadoria da Pessoa com Deficiência',
    shortTitle: 'Aposentadoria da Pessoa com Deficiência',
    summary: 'Análise do tempo contributivo e do grau de deficiência conforme a legislação.',
    explanation:
      'A pessoa com deficiência que contribui para o INSS pode ter acesso a regras específicas por idade ou por tempo de contribuição. O reconhecimento depende de avaliação biopsicossocial e da comprovação do período trabalhado na condição de pessoa com deficiência.',
    requirements: [
      'Comprovar a condição de pessoa com deficiência nos períodos considerados.',
      'Cumprir idade, carência ou tempo de contribuição conforme a modalidade escolhida.',
      'Passar pelas avaliações social e médica previstas pelo INSS.',
      'Organizar documentos médicos, profissionais e contributivos relacionados ao período.',
    ],
    icon: 'accessibility',
    retirement: true,
  },
  {
    slug: 'beneficio-por-incapacidade-temporaria',
    title: 'Benefício por Incapacidade Temporária',
    shortTitle: 'Incapacidade Temporária',
    summary: 'Orientação para situações de afastamento temporário do trabalho por incapacidade.',
    explanation:
      'O benefício por incapacidade temporária pode ser devido ao segurado que fica temporariamente incapaz para sua atividade habitual por doença ou acidente. A concessão depende da qualidade de segurado, dos requisitos contributivos quando exigidos e da avaliação do INSS.',
    requirements: [
      'Demonstrar incapacidade temporária para a atividade habitual.',
      'Manter qualidade de segurado ou estar dentro do período de graça aplicável.',
      'Cumprir carência quando ela for exigida pela legislação.',
      'Apresentar documentação médica atualizada e participar da avaliação solicitada pelo INSS.',
    ],
    icon: 'activity',
    retirement: false,
  },
  {
    slug: 'aposentadoria-por-incapacidade-permanente',
    title: 'Aposentadoria por Incapacidade Permanente',
    shortTitle: 'Incapacidade Permanente',
    summary: 'Avaliação de incapacidade permanente e impossibilidade de reabilitação profissional.',
    explanation:
      'A aposentadoria por incapacidade permanente é analisada quando o segurado está total e permanentemente incapaz para o trabalho e não pode ser reabilitado para outra atividade que garanta sua subsistência. A situação é verificada pelo INSS e pode ser revista nos casos previstos em lei.',
    requirements: [
      'Comprovar incapacidade total e permanente por meio da avaliação competente.',
      'Demonstrar a inviabilidade de reabilitação para outra atividade profissional.',
      'Manter qualidade de segurado e cumprir carência quando exigida.',
      'Apresentar histórico clínico e documentos médicos relacionados à incapacidade.',
    ],
    icon: 'heartPulse',
    retirement: true,
  },
  {
    slug: 'bpc-loas',
    title: 'BPC/LOAS',
    shortTitle: 'BPC/LOAS',
    summary: 'Orientação sobre o benefício assistencial para pessoa idosa ou com deficiência.',
    explanation:
      'O Benefício de Prestação Continuada é assistencial e não exige contribuições ao INSS. Ele é destinado à pessoa idosa ou à pessoa com deficiência que, após avaliação, atenda aos critérios legais e socioeconômicos; não é aposentadoria e não gera décimo terceiro ou pensão por morte.',
    requirements: [
      'Ser pessoa idosa na idade prevista em lei ou pessoa com deficiência para fins do benefício.',
      'Atender aos critérios socioeconômicos avaliados no caso concreto.',
      'Manter o Cadastro Único atualizado, conforme as exigências vigentes.',
      'Apresentar as informações e avaliações necessárias à análise administrativa.',
    ],
    icon: 'handHeart',
    retirement: false,
  },
  {
    slug: 'pensao-por-morte',
    title: 'Pensão por Morte',
    shortTitle: 'Pensão por Morte',
    summary: 'Análise dos critérios para dependentes de segurado falecido.',
    explanation:
      'A pensão por morte é destinada aos dependentes do segurado falecido, observadas a qualidade de segurado, a relação de dependência e as regras vigentes na data do óbito. Duração e cálculo variam de acordo com o perfil dos dependentes e o histórico previdenciário.',
    requirements: [
      'Comprovar o falecimento ou a morte presumida nos termos legais.',
      'Demonstrar a qualidade de segurado da pessoa falecida, quando necessária.',
      'Comprovar a condição de dependente conforme a classe aplicável.',
      'Observar prazos e documentos específicos para cada dependente.',
    ],
    icon: 'users',
    retirement: false,
  },
  {
    slug: 'revisao-de-beneficios',
    title: 'Revisão de Benefícios',
    shortTitle: 'Revisão de Benefício',
    summary:
      'Verificação técnica de possíveis inconsistências no cálculo ou no cadastro do benefício.',
    explanation:
      'A revisão de benefício busca conferir se a concessão e o cálculo observaram as informações e regras aplicáveis. Nem toda divergência gera aumento, e a análise também considera prazos, documentos e possíveis efeitos favoráveis ou desfavoráveis antes de qualquer pedido.',
    requirements: [
      'Analisar a carta de concessão, a memória de cálculo e o processo administrativo disponível.',
      'Conferir salários, vínculos e períodos considerados pelo INSS.',
      'Identificar fundamento jurídico e documentos que sustentem eventual revisão.',
      'Verificar decadência, prescrição e riscos antes de protocolar qualquer medida.',
    ],
    icon: 'fileSearch',
    retirement: false,
  },
  {
    slug: 'planejamento-previdenciario',
    title: 'Planejamento Previdenciário',
    shortTitle: 'Planejamento Previdenciário',
    summary:
      'Estudo do histórico contributivo e das possibilidades para decisões mais conscientes.',
    explanation:
      'O planejamento previdenciário organiza o histórico do segurado e compara cenários conforme a legislação vigente. O objetivo é apoiar decisões sobre contribuições, correções cadastrais e momento do pedido, sem prometer resultado ou valor futuro.',
    requirements: [
      'Levantar vínculos, atividades, contribuições e períodos relevantes.',
      'Conferir o CNIS e identificar informações que precisam de comprovação ou correção.',
      'Considerar regras atuais e possíveis cenários compatíveis com o histórico.',
      'Revisar o planejamento quando houver mudança relevante na legislação ou na vida contributiva.',
    ],
    icon: 'map',
    retirement: false,
  },
  {
    slug: 'analise-de-tempo-de-contribuicao',
    title: 'Análise de Tempo de Contribuição',
    shortTitle: 'Análise de Tempo de Contribuição',
    summary: 'Conferência detalhada de vínculos, períodos e contribuições registrados no INSS.',
    explanation:
      'A análise de tempo de contribuição verifica os registros previdenciários e organiza períodos urbanos, rurais, especiais ou vinculados a outros regimes. Ela ajuda a localizar lacunas e pendências que podem exigir documentos ou providências específicas.',
    requirements: [
      'Obter e conferir o extrato previdenciário atualizado do segurado.',
      'Reunir documentos de vínculos e atividades que não estejam corretamente registrados.',
      'Identificar períodos concomitantes, pendentes ou sujeitos a regras próprias.',
      'Avaliar a necessidade de acertos, averbações ou emissão de certidões.',
    ],
    icon: 'listChecks',
    retirement: false,
  },
]

export const retirementServices = services.filter((service) => service.retirement)

export function getServiceBySlug(slug: string | undefined) {
  return services.find((service) => service.slug === slug)
}
