import { Phone, MapPin } from "lucide-react"
import Image from "next/image"
import type { Locale, Translations } from "@/lib/translations"

export default function Hero({
  locale,
  translations: t,
}: {
  locale: Locale
  translations: Translations
}) {
  const isRTL = locale === "ar"

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-foreground"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/kia-k2500.png"
          alt={t.hero.imgAlt}
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className={`absolute inset-0 ${isRTL ? "bg-gradient-to-l" : "bg-gradient-to-r"} from-foreground/80 via-foreground/60 to-foreground/90`} />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-28 pb-16 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/20 px-4 py-2 text-sm text-primary-foreground mb-6 border border-primary/30">
            <MapPin className="h-4 w-4" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight mb-6 text-balance">
            {t.hero.title}
          </h1>

          <p className="text-xl md:text-2xl text-primary-foreground/80 font-medium mb-4">
            {t.hero.subtitle}
          </p>

          <p className="text-lg text-primary-foreground/60 mb-10">
            {t.hero.description}
          </p>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <a
              href="tel:+212776590507"
              className="relative inline-flex items-center gap-3 rounded-xl bg-primary px-8 py-4 text-lg font-bold text-primary-foreground hover:opacity-90 transition-opacity"
            >
              <span className="absolute inset-0 rounded-xl bg-primary pulse-ring" />
              <Phone className="h-5 w-5 relative z-10" />
              <span className="relative z-10">{t.hero.cta}</span>
            </a>

            <div className="flex flex-col items-start gap-1 text-primary-foreground/70">
              <span className="text-sm">{t.hero.orCall}</span>
              <a
                href="tel:+212776590507"
                className="text-2xl font-bold text-primary-foreground hover:text-primary transition-colors"
                dir="ltr"
              >
                07 76 59 05 07
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
