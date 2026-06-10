import { Reveal } from '@/components/reveal'
import { benefits, benefitsSection } from '@/lib/site-config'

export function Benefits() {
  return (
    <section id="beneficios" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              {benefitsSection.eyebrow}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-[family-name:var(--font-heading)]">
              {benefitsSection.title}
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              {benefitsSection.subtitle}
            </p>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon
              return (
                <Reveal key={benefit.title} delay={(i % 2) * 100}>
                  <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <span className="flex size-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                      <Icon className="size-5" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground font-[family-name:var(--font-heading)]">
                        {benefit.title}
                      </h3>
                      <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
