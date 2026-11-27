import { zodResolver } from '@hookform/resolvers/zod'
import {
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useSearchParams } from 'react-router-dom'
import { z } from 'zod'

import { PageHeader } from '@/components/PageHeader'
import { PendingInfo } from '@/components/PendingInfo'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { siteConfig } from '@/config/site'
import { getServiceBySlug, services } from '@/data/services'
import { usePageMeta } from '@/hooks/use-page-meta'
import { useToast } from '@/hooks/use-toast'
import { formatPhoneBR } from '@/lib/masks'
import { getPhoneUrl, getWhatsAppUrl } from '@/lib/safe-url'

const brazilianStates = [
  'AC',
  'AL',
  'AP',
  'AM',
  'BA',
  'CE',
  'DF',
  'ES',
  'GO',
  'MA',
  'MT',
  'MS',
  'MG',
  'PA',
  'PB',
  'PR',
  'PE',
  'PI',
  'RJ',
  'RN',
  'RS',
  'RO',
  'RR',
  'SC',
  'SP',
  'SE',
  'TO',
]

const contactSchema = z.object({
  fullName: z.string().trim().min(3, 'Informe seu nome completo.'),
  phone: z.string().regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, 'Informe um telefone com DDD.'),
  email: z.union([
    z.literal(''),
    z.string().email('Informe um e-mail no formato nome@exemplo.com.'),
  ]),
  city: z.string().trim().min(2, 'Informe sua cidade.'),
  state: z.string().length(2, 'Selecione o estado.'),
  service: z.string().min(1, 'Selecione o serviço desejado.'),
  description: z
    .string()
    .trim()
    .min(15, 'Descreva sua necessidade em pelo menos 15 caracteres.')
    .max(1000, 'Use no máximo 1.000 caracteres.'),
  privacyAccepted: z.boolean().refine((value) => value, {
    message: 'Confirme a leitura do Aviso de Privacidade.',
  }),
})

type ContactValues = z.infer<typeof contactSchema>

function ContactInfo({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Phone
  label: string
  value: ReactNode
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-1 size-5 shrink-0 text-[#8A651E]" aria-hidden="true" />
      <div>
        <h3 className="font-bold text-[#14335C]">{label}</h3>
        <div className="mt-1 text-base text-[#43566B]">{value ?? <PendingInfo />}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  usePageMeta(
    'Pré-atendimento',
    'Formulário demonstrativo de pré-atendimento da PARH, sem armazenamento ou transmissão de dados.',
  )
  const [searchParams] = useSearchParams()
  const requestedService = getServiceBySlug(searchParams.get('servico') ?? undefined)
  const [submitted, setSubmitted] = useState(false)
  const successHeadingRef = useRef<HTMLHeadingElement>(null)
  const { toast } = useToast()

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      city: '',
      state: '',
      service: requestedService?.slug ?? '',
      description: '',
      privacyAccepted: false,
    },
  })

  function onSubmit() {
    setSubmitted(true)
    toast({
      title: 'Envio simulado concluído',
      description: 'Nenhum dado foi armazenado ou transmitido.',
    })
    window.setTimeout(() => successHeadingRef.current?.focus(), 0)
  }

  function resetForm() {
    form.reset({
      fullName: '',
      phone: '',
      email: '',
      city: '',
      state: '',
      service: requestedService?.slug ?? '',
      description: '',
      privacyAccepted: false,
    })
    setSubmitted(false)
  }

  return (
    <>
      <PageHeader
        title="Pré-atendimento"
        description="Conte brevemente como podemos orientar você. Esta experiência é demonstrativa e não envia dados."
        breadcrumbs={[{ label: 'Contato' }]}
      />
      <section className="bg-[#F7F8FA] py-14 sm:py-20">
        <div className="page-container grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <aside
            className="space-y-7 rounded-2xl border border-[#DDE4EC] bg-white p-7 shadow-sm lg:sticky lg:top-28"
            aria-labelledby="canais-title"
          >
            <div>
              <h2 id="canais-title" className="font-serif text-2xl font-bold text-[#14335C]">
                Canais de atendimento
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#43566B]">
                Fale conosco por um dos canais oficiais abaixo.
              </p>
            </div>
            <ContactInfo
              icon={Phone}
              label="Telefones fixos"
              value={
                <span className="block space-y-1">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone}
                      href={getPhoneUrl(phone)}
                      className="block rounded-sm underline decoration-[#C29435] underline-offset-4 hover:text-[#14335C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A651E]"
                    >
                      {phone}
                    </a>
                  ))}
                </span>
              }
            />
            <ContactInfo
              icon={MessageCircle}
              label="WhatsApp"
              value={
                <a
                  href={getWhatsAppUrl(siteConfig.whatsappDigits)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-sm underline decoration-[#C29435] underline-offset-4 hover:text-[#14335C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8A651E]"
                >
                  {siteConfig.whatsappNumber}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              }
            />
            <ContactInfo icon={Mail} label="E-mail" value={siteConfig.email} />
            <ContactInfo icon={MapPin} label="Endereço" value={siteConfig.address} />
            <ContactInfo
              icon={Clock3}
              label="Horário de atendimento"
              value={siteConfig.businessHours}
            />
            <div className="rounded-xl border-l-4 border-[#C29435] bg-[#FBF5E8] p-5" role="note">
              <p className="font-bold text-[#14335C]">A contagem (análise) é gratuita</p>
              <p className="mt-2 text-base leading-relaxed text-[#43566B]">
                {siteConfig.freeCountingNotice}
              </p>
            </div>
            <div className="rounded-xl border border-[#D8B565] bg-[#FBF5E8] p-5">
              <ShieldAlert className="size-7 text-[#8A651E]" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-xl font-bold text-[#14335C]">
                Cuide dos seus dados
              </h2>
              <p className="mt-2 text-base leading-relaxed text-[#43566B]">
                Não informe CPF, RG, senha do Meu INSS ou gov.br, dados bancários nem envie
                documentos nesta fase.
              </p>
            </div>
          </aside>

          <div className="rounded-2xl border border-[#DDE4EC] bg-white p-6 shadow-sm sm:p-9">
            {submitted ? (
              <div className="py-10 text-center" role="status">
                <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-[#E3F3E9] text-[#287044] motion-safe:animate-in motion-safe:zoom-in duration-300">
                  <CheckCircle2 className="size-11" aria-hidden="true" />
                </span>
                <h2
                  ref={successHeadingRef}
                  tabIndex={-1}
                  className="mt-6 font-serif text-3xl font-bold text-[#14335C] focus:outline-none"
                >
                  Recebemos suas informações de demonstração
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-[#43566B]">
                  Envio simulado. Nenhum dado foi armazenado ou transmitido. Esta confirmação não
                  representa abertura de atendimento ou protocolo.
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetForm}
                  className="mt-7 min-h-12 gap-2 border-[#A87C24] font-bold text-[#14335C]"
                >
                  <RotateCcw className="size-5" aria-hidden="true" />
                  Enviar outra solicitação
                </Button>
              </div>
            ) : (
              <>
                <div
                  className="mb-7 rounded-xl border-l-4 border-[#C29435] bg-[#FBF5E8] p-5"
                  role="note"
                >
                  <p className="font-bold text-[#14335C]">
                    Demonstração — nenhum dado será enviado
                  </p>
                  <p className="mt-2 text-base leading-relaxed text-[#43566B]">
                    Esta é uma etapa de pré-atendimento. Não solicitamos CPF, RG, senhas do Meu INSS
                    nem documentos nesta fase.
                  </p>
                </div>
                <h2 className="font-serif text-3xl font-bold text-[#14335C]">
                  Como podemos orientar você?
                </h2>
                <p className="mt-2 text-base text-[#5A6B7E]">
                  Campos com <span aria-hidden="true">*</span> são obrigatórios.
                </p>
                <Form {...form}>
                  <form
                    noValidate
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="mt-7 space-y-6"
                  >
                    <FormField
                      control={form.control}
                      name="fullName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">
                            Nome completo <span aria-hidden="true">*</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="text"
                              autoComplete="name"
                              enterKeyHint="next"
                              required
                              className="min-h-12 text-base"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-base" />
                        </FormItem>
                      )}
                    />
                    <div className="grid gap-6 sm:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base">
                              Telefone/WhatsApp <span aria-hidden="true">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="tel"
                                inputMode="numeric"
                                autoComplete="tel-national"
                                placeholder="(00) 00000-0000"
                                required
                                className="min-h-12 text-base"
                                {...field}
                                onChange={(event) =>
                                  field.onChange(formatPhoneBR(event.target.value))
                                }
                              />
                            </FormControl>
                            <FormMessage className="text-base" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base">E-mail (opcional)</FormLabel>
                            <FormControl>
                              <Input
                                type="email"
                                autoComplete="email"
                                spellCheck={false}
                                enterKeyHint="next"
                                className="min-h-12 text-base"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-base" />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid gap-6 sm:grid-cols-[1fr_8rem]">
                      <FormField
                        control={form.control}
                        name="city"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base">
                              Cidade <span aria-hidden="true">*</span>
                            </FormLabel>
                            <FormControl>
                              <Input
                                type="text"
                                autoComplete="address-level2"
                                enterKeyHint="next"
                                required
                                className="min-h-12 text-base"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage className="text-base" />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="state"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel className="text-base">
                              Estado <span aria-hidden="true">*</span>
                            </FormLabel>
                            <Select
                              name={field.name}
                              value={field.value}
                              onValueChange={field.onChange}
                              autoComplete="address-level1"
                            >
                              <FormControl>
                                <SelectTrigger ref={field.ref} className="min-h-12 text-base">
                                  <SelectValue placeholder="UF" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                {brazilianStates.map((state) => (
                                  <SelectItem key={state} value={state}>
                                    {state}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage className="text-base" />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="service"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">
                            Serviço desejado <span aria-hidden="true">*</span>
                          </FormLabel>
                          <Select
                            name={field.name}
                            value={field.value}
                            onValueChange={field.onChange}
                          >
                            <FormControl>
                              <SelectTrigger
                                ref={field.ref}
                                className="min-h-12 text-left text-base"
                              >
                                <SelectValue placeholder="Selecione um serviço" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {services.map((service) => (
                                <SelectItem key={service.slug} value={service.slug}>
                                  {service.title}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-base" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-base">
                            Descreva brevemente a sua necessidade <span aria-hidden="true">*</span>
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              rows={5}
                              required
                              className="min-h-32 text-base [field-sizing:content]"
                              placeholder="Não inclua documentos, senhas ou dados sensíveis."
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-base" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="privacyAccepted"
                      render={({ field }) => (
                        <FormItem>
                          <div className="flex items-start gap-3 rounded-xl border border-[#DDE4EC] p-4">
                            <FormControl>
                              <Checkbox
                                ref={field.ref}
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                required
                                className="mt-1 size-5"
                              />
                            </FormControl>
                            <div>
                              <FormLabel className="text-base font-semibold leading-relaxed">
                                Li e concordo com o{' '}
                                <Link
                                  to="/politica-de-privacidade"
                                  className="text-[#5E4515] underline decoration-[#C29435] underline-offset-4"
                                >
                                  Aviso de Privacidade
                                </Link>{' '}
                                <span aria-hidden="true">*</span>
                              </FormLabel>
                              <FormMessage className="mt-1 text-base" />
                            </div>
                          </div>
                        </FormItem>
                      )}
                    />
                    <Button
                      type="submit"
                      className="min-h-12 w-full bg-[#B68425] px-6 text-lg font-bold text-white hover:bg-[#956D1F]"
                    >
                      Simular envio do pré-atendimento
                    </Button>
                  </form>
                </Form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
