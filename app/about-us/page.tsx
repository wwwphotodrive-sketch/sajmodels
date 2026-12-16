import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'SAJ Models: Premier Modeling and Talent Management Agency dedicated to discovering, cultivating, and launching exceptional faces.',
}

const SERVICES = [
  {
    title: 'What We Do',
    body: 'Discovering fresh, undiscovered faces with unique aesthetics and distinct personalities.',
  },
  {
    title: 'Career Development',
    body: 'Providing expert guidance on styling, digital updates, and professional growth.',
  },
  {
    title: 'Global Placement',
    body: 'Connecting talent with top-tier photographers, designers, and commercial clients worldwide.',
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6">
      <section className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-28">
        <div className="relative aspect-[3/2] overflow-hidden rounded-lg">
          <Image
            src="/images/about-portrait.png"
            alt="Black and white portrait of a model with eyes closed"
            fill
            sizes="(min-width: 768px) 520px, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h1 className="font-heading text-5xl font-bold tracking-tight text-primary">Who We Are</h1>
          <p className="mt-6 text-pretty text-xl leading-relaxed">
            We are a premier modeling and talent management agency dedicated to discovering, cultivating, and launching
            exceptional faces into the global fashion and commercial markets.
          </p>
        </div>
      </section>

      <section className="grid gap-10 py-16 md:grid-cols-2 md:py-28">
        <div className="md:col-start-2">
          <h2 className="font-heading text-5xl font-bold tracking-tight text-primary">Our Philosophy</h2>
          <p className="mt-6 text-pretty leading-relaxed">
            We believe modern modeling goes beyond a standard look—it requires versatility, resilience, and a strong
            personal brand. We treat every talent as an individual enterprise. Our hands-on approach ensures that models
            receive customized career planning, portfolio curation, and strategic placement tailored to their unique
            strengths.
          </p>
        </div>
      </section>

      <section aria-label="Our services" className="grid gap-10 py-16 md:grid-cols-3">
        {SERVICES.map((service) => (
          <div key={service.title}>
            <h3 className="font-heading text-2xl font-bold tracking-tight text-primary">{service.title}</h3>
            <p className="mt-2 text-pretty leading-relaxed">{service.body}</p>
          </div>
        ))}
      </section>
    </div>
  )
}
