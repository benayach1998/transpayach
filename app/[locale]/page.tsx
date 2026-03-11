import { getTranslations, isValidLocale, type Locale } from "@/lib/translations"
import { notFound } from "next/navigation"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import Services from "@/components/services"
import WhyUs from "@/components/why-us"
import ServiceArea from "@/components/service-area"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import WhatsappButton from "@/components/whatsapp-button"

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()

  const t = getTranslations(locale)

  return (
    <main>
      <Navbar locale={locale} translations={t} />
      <Hero locale={locale} translations={t} />
      <About locale={locale} translations={t} />
      <Services locale={locale} translations={t} />
      <WhyUs locale={locale} translations={t} />
      <ServiceArea locale={locale} translations={t} />
      <Contact locale={locale} translations={t} />
      <Footer locale={locale} translations={t} />
      <WhatsappButton locale={locale} translations={t} />
    </main>
  )
}
