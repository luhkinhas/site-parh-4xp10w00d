export const siteConfig = {
  name: 'PARH Aposentadoria',
  shortName: 'PARH',
  tagline: 'Consultoria previdenciária com experiência, confiança e respeito por você.',
  legalName: null,
  cnpj: null,
  address: null,
  phone: null,
  whatsappNumber: null,
  email: null,
  businessHours: null,
  foundingYear: null,
  collaboratorPortalUrl: null,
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
