export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-primary font-mono text-sm font-bold text-primary-foreground">
                GSF
              </span>
              <span className="text-sm font-semibold tracking-tight text-foreground">
                PRODUCTION AS
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Komplett metallbearbeiding under ett tak i Nærbø, Norge.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Tjenester</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>Laserskjæring</li>
              <li>Sertifisert sveising</li>
              <li>Vannjet</li>
              <li>Engineering 3D</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Selskap</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#hvorfor" className="hover:text-foreground">
                  Hvorfor GSF
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-foreground">
                  Team
                </a>
              </li>
              <li>
                <a href="#kontakt" className="hover:text-foreground">
                  Kontakt
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Kontakt</h4>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              <li>Bjorhaugslettå 21</li>
              <li>4365 Nærbø</li>
              <li>412 00 705</li>
              <li>post@gsfproduction.no</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} GSF Production AS. Org.nr 827 900 362.
          </p>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Nærbø · Jæren · Norge
          </p>
        </div>
      </div>
    </footer>
  )
}
