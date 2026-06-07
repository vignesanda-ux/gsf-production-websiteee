import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { WhyGsf } from "@/components/why-gsf"
import { Team } from "@/components/team"
import { Contact } from "@/components/contact"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Services />
        <WhyGsf />
        <Team />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
