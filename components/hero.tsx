import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'
import { hero } from '@/lib/site-config'

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-secondary/40 pt-28 lg:pt-36"
    >
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-muted-foreground shadow-sm">
                {hero.badge}
              </span>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl font-[family-name:var(--font-heading)]">
                {hero.title}
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
                {hero.subtitle}
              </p>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button
                  nativeButton={false}
                  render={<a href={hero.primaryCta.href} />}
                  size="lg"
                  className="rounded-full px-7"
                >
                  {hero.primaryCta.label}
                  <ArrowRight className="size-4" />
                </Button>
                <Button
                  nativeButton={false}
                  render={<a href={hero.secondaryCta.href} />}
                  size="lg"
                  variant="outline"
                  className="rounded-full px-7"
                >
                  {hero.secondaryCta.label}
                </Button>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
                {hero.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-3xl font-bold text-foreground font-[family-name:var(--font-heading)]">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-sm text-muted-foreground">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={160} className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-primary/10">
              <Image
                src={hero.image || '/placeholder.svg'}
                alt={hero.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div
              aria-hidden
              className="absolute -bottom-6 -left-6 hidden size-32 rounded-3xl border border-border bg-accent/20 sm:block"
            />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
