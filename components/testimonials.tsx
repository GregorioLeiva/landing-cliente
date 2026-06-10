import Image from 'next/image'
import { Quote } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { testimonials, testimonialsSection } from '@/lib/site-config'

export function Testimonials() {
  return (
    <section id="testimonios" className="bg-primary py-20 text-primary-foreground lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-accent">
            {testimonialsSection.eyebrow}
          </span>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight sm:text-4xl font-[family-name:var(--font-heading)]">
            {testimonialsSection.title}
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-primary-foreground/70">
            {testimonialsSection.subtitle}
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal as="article" key={t.name} delay={i * 100}>
              <figure className="flex h-full flex-col rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-7 backdrop-blur-sm">
                <Quote className="size-8 text-accent" />
                <blockquote className="mt-4 flex-1 text-pretty leading-relaxed text-primary-foreground/90">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-primary-foreground/10 pt-5">
                  <span className="relative size-12 overflow-hidden rounded-full">
                    <Image
                      src={t.avatar || '/placeholder.svg'}
                      alt={t.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </span>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-primary-foreground/60">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
