"use client"

import type React from "react"
import { useState } from "react"
import { MapPin, Phone, Mail, Building2, ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const contactDetails = [
  { icon: MapPin, label: "Adresse", value: "Bjorhaugslettå 21, 4365 Nærbø" },
  { icon: Phone, label: "Telefon", value: "412 00 705" },
  { icon: Mail, label: "E-post", value: "post@gsfproduction.no" },
  { icon: Building2, label: "Org.nr", value: "827 900 362" },
]

export function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="kontakt" className="border-t border-border py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-primary" />
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
                Kontakt
              </span>
            </div>
            <h2 className="mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Be om et uforpliktende tilbud
            </h2>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
              Send oss tegninger eller en beskrivelse av prosjektet, så svarer
              vi raskt med pris og leveringstid.
            </p>

            <dl className="mt-10 space-y-6 border-t border-border pt-10">
              {contactDetails.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-secondary text-primary">
                    <item.icon className="size-5" />
                  </span>
                  <div>
                    <dt className="text-sm text-muted-foreground">
                      {item.label}
                    </dt>
                    <dd className="text-base font-medium text-foreground">
                      {item.value}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-sm border border-border bg-card p-8 lg:p-10">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                <CheckCircle2 className="size-12 text-primary" />
                <h3 className="mt-6 text-xl font-semibold text-foreground">
                  Takk for henvendelsen!
                </h3>
                <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Vi har mottatt forespørselen din og tar kontakt så snart som
                  mulig.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Navn</Label>
                    <Input
                      id="name"
                      name="name"
                      required
                      placeholder="Ola Nordmann"
                      className="rounded-sm bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Bedrift</Label>
                    <Input
                      id="company"
                      name="company"
                      placeholder="Bedrift AS"
                      className="rounded-sm bg-background"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">E-post</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="ola@bedrift.no"
                      className="rounded-sm bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Telefon</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+47 000 00 000"
                      className="rounded-sm bg-background"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Beskriv prosjektet</Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Materiale, dimensjoner, antall og ønsket leveringstid…"
                    className="rounded-sm bg-background"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full rounded-sm font-semibold"
                >
                  Send forespørsel
                  <ArrowRight className="size-4" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
