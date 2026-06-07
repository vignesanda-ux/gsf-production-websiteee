import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/hero-laser.png"
        alt="Høyytelses laserskjæring av stålplate med gnister"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/30" />

      <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-6 py-24 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="h-px w-10 bg-primary" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
            Nærbø · Norge
          </span>
        </div>

        <h1 className="mt-6 max-w-3xl text-balance text-5xl font-bold leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          Alt metallarbeid.{" "}
          <span className="text-primary">Én leverandør.</span>
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
          Laserskjæring, sveising, vannjet, maskinering og engineering — alt
          under ett tak i Nærbø.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a
            href="#kontakt"
            className={buttonVariants({
              size: "lg",
              className: "rounded-sm font-semibold",
            })}
          >
            Be om tilbud
            <ArrowRight className="size-4" />
          </a>
          <a
            href="#tjenester"
            className={buttonVariants({
              variant: "outline",
              size: "lg",
              className:
                "rounded-sm border-border bg-transparent font-semibold text-foreground hover:bg-secondary",
            })}
          >
            Se våre tjenester
          </a>
        </div>

        <dl className="mt-16 grid max-w-lg grid-cols-3 gap-6 border-t border-border pt-8">
          {[
            { value: "2021", label: "Etablert" },
            { value: "13+", label: "Ansatte" },
            { value: "8", label: "Tjenester" },
          ].map((stat) => (
            <div key={stat.label}>
              <dt className="text-3xl font-bold tracking-tight text-foreground">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
