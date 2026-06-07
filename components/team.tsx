import Image from "next/image"

type Member = {
  name: string
  role: string
  image: string
}

const team: Member[] = [
  { name: "Anders Fjermestad", role: "Daglig leder", image: "/team-1.png" },
  { name: "Frank Vignes", role: "Driftsleder", image: "/team-2.png" },
  {
    name: "Tore H. Skretting",
    role: "Formann laser + engineering",
    image: "/team-3.png",
  },
  { name: "Runar Golf", role: "Formann PREFAB", image: "/team-4.png" },
]

export function Team() {
  return (
    <section id="team" className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="h-px w-10 bg-primary" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
              Vårt team
            </span>
          </div>
          <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Fagfolk med jern i blodet
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Erfarne hender og skarpe hoder fra Jæren. Vi kjenner stål og vet hva
            som skal til for å levere.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-border bg-card">
                <Image
                  src={member.image || "/placeholder.svg"}
                  alt={`Portrett av ${member.name}`}
                  fill
                  className="object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
                />
                <div className="absolute inset-x-0 bottom-0 h-1 bg-primary opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <h3 className="mt-4 text-base font-semibold text-foreground">
                {member.name}
              </h3>
              <p className="text-sm text-muted-foreground">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
