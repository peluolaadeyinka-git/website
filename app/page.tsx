import { headers } from 'next/headers'
import { Hero } from '@/components/sections/hero'
import { About } from '@/components/sections/about'
import { Services } from '@/components/sections/services'
import { Portfolio } from '@/components/sections/portfolio'
import { Skills } from '@/components/sections/skills'
import { Testimonials } from '@/components/sections/testimonials'
import { Contact } from '@/components/sections/contact'
import { getPricingCurrencyFromHeaders } from '@/lib/pricing'

export default async function HomePage() {
  const currency = getPricingCurrencyFromHeaders(await headers())

  return (
    <>
      <Hero />
      <About />
      <Services currency={currency} />
      <Portfolio />
      <Skills />
      <Testimonials />
      <Contact />
    </>
  )
}
