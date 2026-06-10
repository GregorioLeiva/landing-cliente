import Image from 'next/image'
import { Check, Target } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { about } from '@/lib/site-config'

export function About() {
  return (
    <section id="nosotros" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative order-last lg:order-first">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-xl shadow-primary/10 sm:aspect-square">
              <Image
                src={about.image || '/placeholder.svg'}
                alt={about.imageAlt}
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -right-4 bottom-6 hidden max-w-[15rem] rounded-2xl border border-border bg-card p-5 shadow-lg sm:block">
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                  <Target className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {about.mission.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {about.mission.text}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <span className="text-sm font-semibold uppercase tracking-wider text-accent">
                {about.eyebrow}
              </span>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-[family-name:var(--font-heading)]">
                {about.title}
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
                {about.description}
              </p>
            </Reveal>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {about.values.map((value, i) => (
                <Reveal as="li" key={value} delay={i * 80}>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent-foreground">
                      <Check className="size-4 text-accent" />
                    </span>
                    <span className="text-sm leading-relaxed text-foreground">
                      {value}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
