import Image from "next/image"
import { ShieldCheck, Timer, Layers, type LucideIcon } from "lucide-react"

type Reason = {
  icon: LucideIcon
  title: string
  description: string
}

const reasons: Reason[] = [
  {
    icon: ShieldCheck,
    title: "Sertifisert kvalitet",
    description:
      "Sertifiserte prosesser og sveisere sikrer dokumentert kvalitet i hvert ledd. Vi leverer etter gjeldende NS-EN-standarder.",
  },
  {
    icon: Timer,
    title: "Korte leveringstider",
    description:
      "Egen maskinpark og fleksibel produksjon gir raske svar og pålitelige leveranser — også på hastejobber.",
  },
  {
    icon: Layers,
    title: "Komplett under ett tak",
    description:
      "Alt fra engineering til ferdig produkt utføres internt. Færre mellomledd betyr lavere kostnad og bedre kontroll.",
  },
]

export function WhyGsf() {
  return (
    <section
      id="hvorfor"
      className="relative isolate overflow-hidden border-t border-border py-24 sm:py-32"
    >
      <Image
        src="/workshop.png"
        alt=""
        fill
        className="object-cover opacity-15"
      />
      <div className="absolute inset-0 bg-background/85" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Hvorfor GSF?
            </span>
          </div>
          <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Skandinavisk presisjon, tung industri
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {reasons.map((reason, i) => (
            <div key={reason.title} className="bg-card p-8 lg:p-10">
              <span className="font-mono text-sm text-muted-foreground">
                0{i + 1}
              </span>
              <span className="mt-6 flex size-12 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                <reason.icon className="size-6" />
              </span>
              <h3 className="mt-6 text-xl font-semibold text-foreground">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
