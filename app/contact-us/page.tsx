import type { Metadata } from 'next'
import { MessageCircle } from 'lucide-react'
import { BusinessHours } from '@/components/business-hours'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Contact SAJ Models - Reach Your Modeling Agency Today!',
}

const WHATSAPP_URL = 'https://wa.me/+15205421555'
const EMAIL = 'info@sajmodels.com'

const CHANNELS = [
  { label: 'Microsoft Teams', href: 'https://teams.live.com/l/invite/FAAwoamifbFYXgNzA?v=g1' },
  { label: 'WhatsApp', href: WHATSAPP_URL },
  { label: 'Email', href: `mailto:${EMAIL}` },
  { label: 'Telegram', href: 'https://t.me/Sajmodels' },
]

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-center font-heading text-5xl font-bold tracking-tight text-primary md:text-6xl">
        Contact Us
      </h1>

      <div className="mt-12 flex flex-col gap-12 md:flex-row md:items-center">
        <div className="flex flex-1 flex-col gap-6">
          <h2 className="uppercase tracking-wide text-foreground">We are open &amp; conducting business as usual</h2>
          <p className="leading-relaxed text-muted-foreground">
            We love our customers, so feel free to visit during normal business hours.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-fit items-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <MessageCircle className="size-6" aria-hidden="true" />
            Message us on WhatsApp
          </a>
          <p className="uppercase tracking-wide text-foreground">
            {'For booking inquiries : '}
            <a href={`mailto:${EMAIL}`} className="underline-offset-4 hover:underline">
              {EMAIL}
            </a>
          </p>
          <div className="flex flex-col gap-2">
            <h2 className="text-foreground">Hours</h2>
            <BusinessHours />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <p
            aria-hidden="true"
            className="border-y-4 border-brand py-6 text-center font-logo text-6xl font-semibold uppercase leading-none tracking-[0.08em] text-brand md:text-7xl"
          >
            SAJ
            <br />
            Models
          </p>
        </div>
      </div>

      <section aria-labelledby="reach-out" className="mt-16 flex flex-col items-center gap-10 bg-card px-6 py-12">
        <h2 id="reach-out" className="text-center font-heading text-4xl font-bold tracking-tight text-primary md:text-5xl">
          Reach Out Anytime
        </h2>
        <ul className="grid w-full max-w-3xl gap-4 sm:grid-cols-2">
          {CHANNELS.map((channel) => {
            const external = channel.href.startsWith('http')
            return (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="flex h-12 items-center justify-center rounded-full border border-foreground font-semibold text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
                >
                  {channel.label}
                </a>
              </li>
            )
          })}
        </ul>
      </section>
    </div>
  )
}
