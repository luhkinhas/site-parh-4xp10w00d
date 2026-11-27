import { useEffect, useRef, useState } from 'react'
import { Facebook, Instagram, Mail, MapPin, Menu, Phone, UserRound, Youtube } from 'lucide-react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'

import { BrandLogo } from '@/components/BrandLogo'
import { PendingInfo } from '@/components/PendingInfo'
import { WhatsAppAction } from '@/components/WhatsAppAction'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'
import { getEmailUrl, getPhoneUrl, toSafeUrl } from '@/lib/safe-url'

const navItems = [
  { label: 'Início', to: '/', end: true },
  { label: 'Quem Somos', to: '/quem-somos' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Aposentadorias', to: '/aposentadorias' },
  { label: 'Contato', to: '/contato' },
]

function HeaderNavLink({
  to,
  label,
  end = false,
  mobile = false,
}: {
  to: string
  label: string
  end?: boolean
  mobile?: boolean
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          'relative inline-flex min-h-11 items-center rounded-md px-2 font-bold text-[#14335C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B711F] focus-visible:ring-offset-2',
          mobile && 'w-full border-b border-[#E5EAF0] px-1 py-3 text-lg',
          isActive &&
            'after:absolute after:inset-x-2 after:bottom-0 after:h-0.5 after:rounded-full after:bg-[#C29435]',
        )
      }
    >
      {label}
    </NavLink>
  )
}

function ConfigValue({
  value,
  label,
  href,
}: {
  value: string | null
  label: string
  href?: string
}) {
  if (!value) return <PendingInfo label={label} />
  if (href) {
    return (
      <a
        href={href}
        className="rounded-sm underline decoration-[#C29435] underline-offset-4 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
      >
        {value}
      </a>
    )
  }
  return <span>{value}</span>
}

function AreaButtons({ mobile = false }: { mobile?: boolean }) {
  const collaboratorUrl = toSafeUrl(siteConfig.collaboratorPortalUrl)
  const collaborator = (
    <Button
      asChild
      variant="outline"
      className={cn(
        'min-h-11 gap-2 border-[#B07F22] bg-white px-3 text-base font-bold text-[#795817] hover:bg-[#FBF5E8] hover:text-[#5B4212]',
        mobile && 'w-full justify-center',
      )}
    >
      {collaboratorUrl ? (
        <a href={collaboratorUrl} target="_blank" rel="noopener noreferrer">
          <UserRound className="size-5" aria-hidden="true" />
          Área do Colaborador
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      ) : (
        <Link to="/area-do-colaborador">
          <UserRound className="size-5" aria-hidden="true" />
          Área do Colaborador
        </Link>
      )}
    </Button>
  )

  const client = (
    <Button
      asChild
      className={cn(
        'min-h-11 gap-2 bg-[#14335C] px-4 text-base font-bold text-white hover:bg-[#0E2647]',
        mobile && 'w-full justify-center',
      )}
    >
      <Link to="/area-do-cliente">
        <UserRound className="size-5" aria-hidden="true" />
        Área do Cliente
      </Link>
    </Button>
  )

  if (mobile) {
    return (
      <div className="space-y-3">
        <SheetClose asChild>{collaborator}</SheetClose>
        <SheetClose asChild>{client}</SheetClose>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      {collaborator}
      {client}
    </div>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const mainRef = useRef<HTMLElement>(null)
  const lastPath = useRef(pathname)
  const [scrolled, setScrolled] = useState(false)
  const [showWhatsApp, setShowWhatsApp] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12)
      setShowWhatsApp(window.scrollY > 300)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo({ top: 0, behavior: 'instant' })
    mainRef.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <div className="min-h-dvh bg-white text-[#1E2A38]">
      <a
        href="#conteudo"
        className="sr-only z-[100] rounded-md bg-white px-4 py-3 font-bold text-[#14335C] shadow-lg focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9B711F]"
      >
        Pular para o conteúdo principal
      </a>

      <header
        className={cn(
          'sticky top-0 z-50 border-b border-[#E5EAF0] bg-white/95 backdrop-blur-sm',
          scrolled && 'shadow-[0_4px_18px_rgba(20,51,92,0.10)]',
        )}
      >
        <div className="page-container flex min-h-[4.5rem] items-center justify-between gap-4 py-1">
          <div className="flex items-center gap-4">
            <BrandLogo />
            <span className="hidden h-9 w-px bg-[#C29435] xl:block" aria-hidden="true" />
          </div>

          <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <HeaderNavLink key={item.to} {...item} />
            ))}
          </nav>

          <div className="hidden xl:block">
            <AreaButtons />
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="size-11 border-[#14335C] text-[#14335C] lg:hidden"
                aria-label="Abrir menu"
              >
                <Menu className="size-6" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(24rem,92vw)] overflow-y-auto px-6">
              <SheetHeader className="text-left">
                <SheetTitle className="font-serif text-2xl text-[#14335C]">
                  Menu principal
                </SheetTitle>
                <SheetDescription>
                  Acesse as páginas e áreas institucionais da PARH.
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Principal no celular" className="mt-6 flex flex-col">
                {navItems.map((item) => (
                  <SheetClose asChild key={item.to}>
                    <HeaderNavLink {...item} mobile />
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-7 border-t border-[#E5EAF0] pt-6">
                <AreaButtons mobile />
              </div>
            </SheetContent>
          </Sheet>
        </div>
        <div className="page-container hidden pb-2 lg:flex xl:hidden">
          <AreaButtons />
        </div>
      </header>

      <main id="conteudo" ref={mainRef} tabIndex={-1} className="min-h-[50dvh] focus:outline-none">
        <div key={pathname} className="motion-safe:animate-in motion-safe:fade-in duration-300">
          <Outlet />
        </div>
      </main>

      <footer className="bg-[#0E2647] text-white">
        <div className="page-container py-14">
          <div className="grid gap-10 border-b border-white/20 pb-10 md:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_0.85fr]">
            <div>
              <BrandLogo light className="-ml-1" />
              <p className="mt-4 max-w-sm text-base leading-relaxed text-[#D7E1EC]">
                {siteConfig.tagline}
              </p>
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-white">Endereço</h2>
              <div className="mt-4 flex items-start gap-3 text-[#D7E1EC]">
                <MapPin className="mt-1 size-5 shrink-0 text-[#E8C46D]" aria-hidden="true" />
                <ConfigValue value={siteConfig.address} label="Endereço" />
              </div>
            </div>
            <div className="space-y-7">
              <div>
                <h2 className="font-serif text-xl font-bold text-white">Telefone</h2>
                <div className="mt-4 flex items-start gap-3 text-[#D7E1EC]">
                  <Phone className="mt-1 size-5 shrink-0 text-[#E8C46D]" aria-hidden="true" />
                  <ConfigValue
                    value={siteConfig.phone}
                    label="Telefone"
                    href={getPhoneUrl(siteConfig.phone)}
                  />
                </div>
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-white">E-mail</h2>
                <div className="mt-4 flex items-start gap-3 text-[#D7E1EC]">
                  <Mail className="mt-1 size-5 shrink-0 text-[#E8C46D]" aria-hidden="true" />
                  <ConfigValue
                    value={siteConfig.email}
                    label="E-mail"
                    href={getEmailUrl(siteConfig.email)}
                  />
                </div>
              </div>
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-white">Siga-nos</h2>
              {Object.values(siteConfig.socialLinks).some(Boolean) ? (
                <div className="mt-4 flex gap-3">
                  {[
                    ['Instagram', siteConfig.socialLinks.instagram, Instagram],
                    ['Facebook', siteConfig.socialLinks.facebook, Facebook],
                    ['YouTube', siteConfig.socialLinks.youtube, Youtube],
                  ].map(([label, rawUrl, Icon]) => {
                    const url = toSafeUrl(rawUrl as string | null)
                    if (!url) return null
                    const SocialIcon = Icon as typeof Instagram
                    return (
                      <a
                        key={label as string}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex size-11 items-center justify-center rounded-full border border-white/50 text-white hover:bg-white hover:text-[#14335C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C46D]"
                        aria-label={`${label as string} da PARH (abre em nova aba)`}
                      >
                        <SocialIcon className="size-5" aria-hidden="true" />
                      </a>
                    )
                  })}
                </div>
              ) : (
                <PendingInfo className="mt-4" label="Redes sociais" />
              )}
            </div>
          </div>

          <div className="grid gap-4 py-7 text-sm leading-relaxed text-[#D7E1EC] md:grid-cols-2 lg:grid-cols-4">
            <ConfigValue value={siteConfig.legalName} label="Razão social" />
            <ConfigValue value={siteConfig.cnpj} label="CNPJ" />
            <ConfigValue value={siteConfig.businessHours} label="Horário" />
            <ConfigValue value={siteConfig.whatsappNumber} label="WhatsApp" />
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

      {showWhatsApp ? (
        <div className="fixed bottom-5 right-4 z-40 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 sm:bottom-7 sm:right-7">
          <WhatsAppAction floating className="shadow-[0_8px_30px_rgba(12,75,35,0.30)]" />
        </div>
      ) : null}
    </div>
  )
}
