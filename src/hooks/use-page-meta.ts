import { useEffect } from 'react'

const TITLE_PREFIX = 'PARH Aposentadoria — Consultoria Previdenciária'
const DEFAULT_DESCRIPTION =
  'Orientação previdenciária clara, segura e humanizada para aposentadorias e benefícios do INSS.'

function setMeta(selector: string, attribute: string, value: string) {
  const element = document.head.querySelector<HTMLMetaElement>(selector)
  if (element) {
    element.setAttribute(attribute, value)
  }
}

export function usePageMeta(pageTitle?: string, description = DEFAULT_DESCRIPTION) {
  useEffect(() => {
    const title = pageTitle ? `${TITLE_PREFIX} | ${pageTitle}` : TITLE_PREFIX
    document.title = title
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', title)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:type"]', 'content', 'website')
  }, [description, pageTitle])
}
