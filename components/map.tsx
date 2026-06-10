import { MapPin, Clock } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { location } from '@/lib/site-config'

export function Map() {
  return (
    <section id="ubicacion" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <Reveal>
            <span className="text-sm font-semibold uppercase tracking-wider text-accent">
              {location.eyebrow}
            </span>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-[family-name:var(--font-heading)]">
              {location.title}
            </h2>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="font-semibold text-foreground">Dirección</p>
                  <p className="mt-1 text-muted-foreground">{location.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Clock className="size-5" />
                </span>
                <div className="w-full">
                  <p className="font-semibold text-foreground">
                    Horarios de atención
                  </p>
                  <dl className="mt-2 space-y-1.5">
                    {location.hours.map((h) => (
                      <div
                        key={h.day}
                        className="flex items-center justify-between gap-4 text-sm sm:max-w-xs"
                      >
                        <dt className="text-muted-foreground">{h.day}</dt>
                        <dd className="font-medium text-foreground">{h.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-border shadow-lg lg:aspect-auto lg:h-full">
              <iframe
                title="Mapa de ubicación"
                src={location.mapEmbedSrc}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="size-full"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
