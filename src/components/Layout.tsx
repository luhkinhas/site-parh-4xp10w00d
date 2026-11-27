import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { Clock, Mail, MapPin, MessageCircle, Menu, Phone, X } from 'lucide-react'
import { BrandLogo } from '@/components/BrandLogo'
import { WhatsAppAction } from '@/components/WhatsAppAction'
import { siteConfig } from '@/config/site'
import { getWhatsAppUrl, getEmailUrl, getPhoneUrl } from '@/lib/safe-url'
import { cn } from '@/lib/utils'

const navItems = [
  { label: 'Início', to: '/' },
  { label: 'Quem Somos', to: '/quem-somos' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Aposentadorias', to: '/aposentadorias' },
  { label: 'Contato', to: '/contato' },
]

const areaLinks = [
  { label: 'Área do Colaborador', to: '/area-do-colaborador', variant: 'outline' as const },
  { label: 'Área do Cliente', to: '/area-do-cliente', variant: 'solid' as const },
]

export default function Layout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const showWhatsAppFloat = !['/contato', '/area-do-colaborador'].includes(pathname)
  const mainRef = useRef<HTMLElement>(null)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    mainRef.current?.focus()
  }, [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="flex min-h-dvh flex-col">
      {/* header: faixa preta de contato, faixa azul-marinho com o menu e fundo branco abaixo */}
      <header
        className="sticky top-0 z-50 bg-white [--logo-h:6rem] md:[--logo-h:7rem] xl:[--logo-h:9rem]"
        style={scrolled ? ({ '--logo-h': '5rem' } as CSSProperties) : undefined}
      >
        <div className="bg-black text-white">
          <div className="page-container flex flex-wrap items-center gap-x-5 gap-y-1 py-2 text-sm">
            <a
              href={getPhoneUrl(siteConfig.phone)}
              className="inline-flex items-center gap-2 rounded-sm hover:text-[#E8C46D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
            >
              <Phone className="size-4 shrink-0 text-[#E8C46D]" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <span className="hidden text-white/40 sm:inline" aria-hidden="true">
              |
            </span>
            <a
              href={getEmailUrl(siteConfig.email)}
              className="inline-flex items-center gap-2 break-all rounded-sm hover:text-[#E8C46D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
            >
              <Mail className="size-4 shrink-0 text-[#E8C46D]" aria-hidden="true" />
              {siteConfig.email}
            </a>
            <span className="hidden text-white/40 sm:inline" aria-hidden="true">
              |
            </span>
            <p className="inline-flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-[#E8C46D]" aria-hidden="true" />
              <span>
                <span className="font-bold">Atendimento:</span> {siteConfig.businessHours}
              </span>
            </p>
          </div>
        </div>
        <div className="bg-[#0E2647] text-white">
          <div className="page-container relative flex h-[calc(var(--logo-h)*0.4649+1rem)] items-center justify-end gap-4">
            {/* logotipo: a linha de divisão azul/branco passa no meio de "parh" */}
            <BrandLogo
              variant="split"
              className="absolute left-5 top-full z-10 -translate-y-[46.49%] sm:left-8"
            />
            <nav aria-label="Navegação principal" className="hidden xl:block">
              <ul className="flex items-center gap-6">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={
                        pathname === item.to
                          ? 'font-semibold text-[#E8C46D]'
                          : 'text-white hover:text-[#E8C46D]'
                      }
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="hidden items-center gap-2 xl:flex">
              {areaLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'rounded-sm px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]',
                    link.variant === 'outline'
                      ? 'border border-[#E8C46D] text-[#E8C46D] hover:bg-[#E8C46D]/10'
                      : 'bg-[#E8C46D] text-[#0E2647] hover:bg-[#F0D58F]',
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              className="xl:hidden rounded-sm p-2 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
            >
              {mobileOpen ? (
                <X className="size-6" aria-hidden="true" />
              ) : (
                <Menu className="size-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        {/* espaço branco abaixo da faixa azul-marinho: recebe a metade inferior do logotipo */}
        <div aria-hidden="true" className="h-[calc(var(--logo-h)*0.5351+0.75rem)] bg-white" />
        {mobileOpen ? (
          <nav
            id="menu-mobile"
            aria-label="Navegação principal (mobile)"
            className="xl:hidden border-t border-white/10 bg-[#0E2647]"
          >
            <ul className="page-container flex flex-col gap-1 py-4">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={
                      pathname === item.to
                        ? 'block rounded-sm px-3 py-3 font-semibold text-[#E8C46D]'
                        : 'block rounded-sm px-3 py-3 text-white hover:bg-white/10'
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="page-container flex flex-col gap-2 border-t border-white/10 pb-4 pt-3">
              {areaLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    'block rounded-sm px-3 py-3 text-center text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]',
                    link.variant === 'outline'
                      ? 'border border-[#E8C46D] text-[#E8C46D]'
                      : 'bg-[#E8C46D] text-[#0E2647]',
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main id="conteudo" tabIndex={-1} ref={mainRef} className="min-h-[50dvh] focus:outline-none">
        <div key={pathname} className="motion-safe:animate-in motion-safe:fade-in duration-300">
          <Outlet />
        </div>
      </main>

      <footer className="bg-[#0E2647] text-white">
        <div className="page-container py-14">
          <div className="grid gap-10 border-b border-white/20 pb-10 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_0.85fr]">
            <div>
              <BrandLogo variant="mono" className="-ml-1 [--logo-h:6rem]" />
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#D7E1EC]">
                {siteConfig.tagline}
              </p>
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-white">Endereço</h2>
              <div className="mt-4 flex items-start gap-3 text-[#D7E1EC]">
                <MapPin className="mt-1 size-5 shrink-0 text-[#E8C46D]" aria-hidden="true" />
                <address className="not-italic leading-relaxed">{siteConfig.address}</address>
              </div>
            </div>
            <div className="space-y-7">
              <div>
                <h2 className="font-serif text-xl font-bold text-white">Telefones</h2>
                <ul className="mt-4 space-y-2 text-[#D7E1EC]" role="list">
                  {siteConfig.phones.map((phone) => (
                    <li key={phone} className="flex items-start gap-3">
                      <Phone className="mt-1 size-5 shrink-0 text-[#E8C46D]" aria-hidden="true" />
                      <a
                        href={getPhoneUrl(phone)}
                        className="rounded-sm underline decoration-[#C29435] underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
                      >
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-white">E-mail</h2>
                <div className="mt-4 flex items-start gap-3 text-[#D7E1EC]">
                  <Mail className="mt-1 size-5 shrink-0 text-[#E8C46D]" aria-hidden="true" />
                  <a
                    href={getEmailUrl(siteConfig.email)}
                    className="break-all rounded-sm underline decoration-[#C29435] underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-white">WhatsApp</h2>
              <div className="mt-4 flex items-start gap-3 text-[#D7E1EC]">
                <MessageCircle className="mt-1 size-5 shrink-0 text-[#E8C46D]" aria-hidden="true" />
                <a
                  href={getWhatsAppUrl(siteConfig.whatsappDigits)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm underline decoration-[#C29435] underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
                >
                  {siteConfig.whatsappNumber}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </div>
              <h2 className="mt-7 font-serif text-xl font-bold text-white">Horário</h2>
              <p className="mt-4 leading-relaxed">{siteConfig.businessHours}</p>
            </div>
          </div>

          <div className="grid gap-4 py-7 text-sm leading-relaxed text-[#D7E1EC] md:grid-cols-2">
            <div>
              <h2 className="font-serif text-base font-bold text-white">Razão social</h2>
              <p>{siteConfig.legalName}</p>
            </div>
            <div>
              <h2 className="font-serif text-base font-bold text-white">CNPJ</h2>
              <p>{siteConfig.cnpj}</p>
            </div>
          </div>

          <div className="flex flex-col gap-5 border-t border-white/20 pt-7 text-base text-[#D7E1EC] md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} PARH Aposentadoria. Todos os direitos reservados.</p>
            <nav aria-label="Documentos legais" className="flex flex-wrap gap-x-6 gap-y-3">
              <Link
                to="/politica-de-privacidade"
                className="min-h-11 rounded-sm py-2 underline decoration-[#C29435] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
              >
                Política de Privacidade
              </Link>
              <Link
                to="/termos-de-uso"
                className="min-h-11 rounded-sm py-2 underline decoration-[#C29435] underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
              >
                Termos de Uso
              </Link>
            </nav>
          </div>
        </div>
      </footer>

      {showWhatsAppFloat ? (
        <div className="fixed bottom-5 right-4 z-40 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 sm:bottom-7 sm:right-7">
          <WhatsAppAction floating className="shadow-[0_8px_30px_rgba(12,75,35,0.30)]" />
        </div>
      ) : null}
    </div>
  )
}
