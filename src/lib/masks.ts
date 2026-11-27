export function applyMask(value: string, mask: string, keep: RegExp = /\d/g): string {
  const chars = value.toUpperCase().match(keep) ?? []
  let index = 0
  let output = ''

  for (const maskCharacter of mask) {
    if (index >= chars.length) break
    output += maskCharacter === '0' ? chars[index++] : maskCharacter
  }

  return output
}

export function formatPhoneBR(value: string): string {
  const digits = value
    .replace(/\D/g, '')
    .replace(/^55(?=\d{10,11}$)/, '')
    .slice(0, 11)
  return applyMask(digits, digits.length > 10 ? '(00) 00000-0000' : '(00) 0000-0000')
}
