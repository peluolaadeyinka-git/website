'use client'

import { useRef, useState, type FormEvent } from 'react'
import { useSearchParams } from 'next/navigation'
import { ArrowRight, CircleCheck, Mail, MessageCircle } from 'lucide-react'
import { services } from '@/lib/data/services'
import { emailLink, siteConfig, whatsappLink } from '@/lib/site-config'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type InquiryFields = {
  name: string
  email: string
  phone: string
  service: string
  budget: string
  message: string
}

const fieldClass =
  'h-12 w-full min-w-0 rounded-xl border border-input bg-background px-4 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm'
const selectClass =
  'h-12 w-full appearance-none rounded-xl border border-input bg-background bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%236b7280%27 stroke-width=%272%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27m6 9 6 6 6-6%27/%3E%3C/svg%3E")] bg-[position:right_1rem_center] bg-no-repeat px-4 pr-10 text-base outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive md:text-sm'

function composeMessage(v: InquiryFields) {
  return [
    `Hi ${siteConfig.ownerName}, I'd like to hire you.`,
    '',
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    v.phone ? `Phone: ${v.phone}` : null,
    `Service: ${v.service}`,
    v.budget ? `Budget: ${v.budget}` : null,
    '',
    v.message,
  ]
    .filter((line) => line !== null)
    .join('\n')
}

export function ContactForm() {
  const searchParams = useSearchParams()
  const formRef = useRef<HTMLFormElement>(null)
  const [ready, setReady] = useState(false)
  const serviceSlug = searchParams.get('service')
  const preselected = services.find((s) => s.slug === serviceSlug)?.inquiryLabel ?? ''
  const serviceOptions = Array.from(
    new Set([...services.map((s) => s.inquiryLabel), ...siteConfig.extraInquiryOptions]),
  )

  function getValues(): InquiryFields {
    const form = formRef.current
    const data = form ? new FormData(form) : null
    return {
      name: String(data?.get('name') ?? ''),
      email: String(data?.get('email') ?? ''),
      phone: String(data?.get('phone') ?? ''),
      service: String(data?.get('service') ?? preselected),
      budget: String(data?.get('budget') ?? ''),
      message: String(data?.get('message') ?? ''),
    }
  }

  function handleEmail() {
    const values = getValues()
    const mail = emailLink(`Project inquiry: ${values.service || 'General inquiry'}`, composeMessage(values))
    if (mail) window.location.href = mail
  }

  function handleWhatsApp() {
    const values = getValues()
    const whatsapp = whatsappLink(composeMessage(values))
    if (whatsapp) window.open(whatsapp, '_blank', 'noopener,noreferrer')
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!formRef.current?.reportValidity()) return
    setReady(true)
  }

  return (
    <form
      ref={formRef}
      className="flex flex-col gap-5"
      onSubmit={handleSubmit}
    >
      {preselected ? (
        <p className="flex items-center gap-2 rounded-xl border border-primary/20 bg-accent px-4 py-3 text-sm text-accent-foreground">
          <CircleCheck className="size-4 shrink-0" aria-hidden="true" />
          Inquiry for: <strong className="font-semibold">{preselected}</strong>
        </p>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Full name" required>
          <input id="name" name="name" autoComplete="name" placeholder="Jane Doe" className={fieldClass} required />
        </Field>
        <Field id="email" label="Email address" required>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="jane@company.com" className={fieldClass} required />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="phone" label="Phone number" optional>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+1 555 000 0000" className={fieldClass} />
        </Field>
        <Field id="budget" label="Project budget" optional>
          <select id="budget" name="budget" defaultValue="" className={selectClass}>
            <option value="">Select a range</option>
            {siteConfig.budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="service" label="Service of interest" required>
        <select id="service" name="service" defaultValue={preselected} className={selectClass} required>
          <option value="">Choose a service</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field id="message" label="Project requirements" required>
        <Textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Describe your project, requirements, and timeline so I can prepare a quote…"
          className="min-h-36 rounded-xl bg-background px-4 py-3 text-base md:text-sm"
          required
        />
      </Field>

      {!ready ? (
        <button
          type="submit"
          className="group inline-flex h-12 items-center justify-center gap-2 self-start rounded-full bg-primary px-7 font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          Submit Inquiry
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      ) : (
        <div className="flex flex-wrap gap-3">
          {siteConfig.contact.email ? (
            <button
              type="button"
              onClick={handleEmail}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-navy px-7 font-medium text-white shadow-lg shadow-navy/15 transition-all hover:-translate-y-0.5 hover:bg-navy/90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <Mail className="size-4" aria-hidden="true" />
              Send via Email
            </button>
          ) : null}
          {siteConfig.contact.whatsapp ? (
            <button
              type="button"
              onClick={handleWhatsApp}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 font-medium text-white shadow-lg shadow-emerald-600/20 transition-all hover:-translate-y-0.5 hover:bg-emerald-700 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              Send via WhatsApp
            </button>
          ) : null}
        </div>
      )}
    </form>
  )
}

function Field({
  id,
  label,
  required,
  optional,
  children,
}: {
  id: string
  label: string
  required?: boolean
  optional?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className="text-sm font-medium">
        {label}
        {required ? <span className="text-primary" aria-hidden="true">*</span> : null}
        {optional ? <span className="font-normal text-muted-foreground">(optional)</span> : null}
      </Label>
      {children}
    </div>
  )
}
