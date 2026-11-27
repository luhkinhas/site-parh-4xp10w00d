const SAFE_PROTOCOLS = new Set(['https:', 'http:', 'mailto:', 'tel:'])

export function toSafeUrl(raw: string | null | undefined): string | undefined {
  if (!raw) return undefined

  try {
    const base = typeof window === 'undefined' ? 'https://localhost' : window.location.origin
    const url = new URL(raw, base)
    return SAFE_PROTOCOLS.has(url.protocol) ? url.href : undefined
  } catch {
    return undefined
  }
}

export function getWhatsAppUrl(phone: string | null | undefined): string | undefined {
  const digits = phone?.replace(/\D/g, '')
  if (!digits) return undefined

  const message = encodeURIComponent(
    'Olá! Gostaria de receber orientações sobre os serviços da PARH Aposentadoria.',
  )
  return toSafeUrl(`https://wa.me/${digits}?text=${message}`)
}

export function getPhoneUrl(phone: string | null | undefined): string | undefined {
  if (!phone) return undefined
  const normalized = phone.replace(/[^\d+]/g, '')
  return normalized ? toSafeUrl(`tel:${normalized}`) : undefined
}

export function getEmailUrl(email: string | null | undefined): string | undefined {
  if (!email) return undefined
  return toSafeUrl(`mailto:${email}`)
}
