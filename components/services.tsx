import {
  Zap,
  Flame,
  Droplets,
  CornerUpRight,
  Disc3,
  Cog,
  Drill,
  Box,
  type LucideIcon,
} from "lucide-react"

type Service = {
  icon: LucideIcon
  title: string
  description: string
}

const services: Service[] = [
  {
    icon: Zap,
    title: "Laserskjæring",
    description:
      "Presis fiberlaserskjæring av stål, rustfritt og aluminium opp til 30 mm.",
  },
  {
    icon: Flame,
    title: "Sertifisert sveising",
    description:
      "MIG, TIG og robotsveising utført av sertifiserte sveisere etter NS-EN.",
  },
  {
    icon: Droplets,
    title: "Vannjet",
    description:
      "Kaldskjæring av tykke materialer uten varmepåvirkning eller deformasjon.",
  },
  {
    icon: CornerUpRight,
    title: "Knekking",
    description:
      "Kantpressing og bøying av plater med høy nøyaktighet og repeterbarhet.",
  },
  {
    icon: Disc3,
    title: "Valsing",
    description:
      "Rundvalsing av plater og profiler til sylindere, koniske former og rør.",
  },
  {
    icon: Cog,
    title: "Fresing",
    description:
      "CNC-fresing i flere akser for komplekse komponenter og toleransekrav.",
  },
  {
    icon: Drill,
    title: "Søylebor",
    description:
      "Boring, gjenging og senkning for serieproduksjon og enkeltdeler.",
  },
  {
    icon: Box,
    title: "Engineering 3D",
    description:
      "Konstruksjon og 3D-modellering fra idé til ferdig produksjonsklar del.",
  },
]

export function Services() {
  return (
    <section id="tjenester" className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Tjenester
            </span>
          </div>
          <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Komplett metallbearbeiding
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Fra rå plate til ferdig produkt. Vi dekker hele verdikjeden internt,
            uten mellomledd eller unødvendig venting.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="group relative bg-card p-8 transition-colors hover:bg-secondary"
            >
              <div className="absolute left-0 top-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
              <span className="flex size-12 items-center justify-center rounded-sm bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <service.icon className="size-6" />
              </span>
              <h3 className="mt-6 text-lg font-semibold text-foreground">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
