export const siteConfig = {
  name: 'PARH Aposentadoria',
  shortName: 'PARH',
  tagline: 'Consultoria previdenciária com experiência, confiança e respeito por você.',
  legalName: 'PARH ASSESSORIA E CONSULTORIA EM REC HUMANOS S/C LTDA',
  cnpj: '00.337.307/0001-82',
  address: 'Rua Capitão Heitor Luiz Jordão, 197 - Cumbica - CEP 07181-130 - Guarulhos - SP',
  phones: ['(11) 2412-5083', '(11) 2431-4440', '(11) 4964-8827', '(11) 2412-0975'],
  phone: '(11) 2412-5083',
  whatsappNumber: '(11) 9 6335-8027',
  whatsappDigits: '5511963358027',
  email: 'parrhassesssoria@gmail.com',
  businessHours: 'Terças e quintas das 8h às 16h30; domingos das 9h às 12h',
  mission: 'Trazer com confiança e tranquilidade o sonho do cliente que batalhou a vida inteira.',
  vision:
    'Entregar o melhor benefício para o cliente em um curto período de tempo para a felicidade e satisfação dos nossos clientes.',
  values:
    'Empresa atuando há 30 anos no mercado, trazendo o sonho do trabalhador brasileiro para a realidade.',
  foundingYear: 1994,
  yearsOfExperience: 30,
  collaboratorPortalUrl: null,
  freeCountingNotice:
    'A análise do seu histórico (a "contagem") é gratuita: você só começa a pagar depois de começar a receber o benefício. A análise não garante a concessão do benefício.',
  socialLinks: {
    instagram: null,
    facebook: null,
    youtube: null,
  },
  images: {
    hero: 'https://img.usecurling.com/p/1200/900?q=happy%20elderly%20couple&color=yellow&dpr=1',
    office:
      'https://img.usecurling.com/p/1000/750?q=professional%20office%20reception&color=orange&dpr=1',
  },
} as const

export type SiteConfig = typeof siteConfig
