import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { About } from '@/components/about'
import { Services } from '@/components/services'
import { Benefits } from '@/components/benefits'
import { Testimonials } from '@/components/testimonials'
import { Map } from '@/components/map'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import { WhatsAppButton } from '@/components/whatsapp-button'

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Benefits />
        <Testimonials />
        <Map />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
