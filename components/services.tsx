import { Package, Home, ArrowLeftRight, Sparkles } from "lucide-react"
import type { Locale, Translations } from "@/lib/translations"

const serviceIcons = [Package, Home, ArrowLeftRight, Sparkles]
const serviceColors = ["bg-primary", "bg-accent", "bg-primary", "bg-accent"]

export default function Services({
  locale,
  translations: t,
}: {
  locale: Locale
  translations: Translations
}) {
  const isRTL = locale === "ar"

  return (
    <section id="services" className="py-20 md:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary mb-3 tracking-wider">
            {t.services.label}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-foreground mb-4 text-balance">
            {t.services.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t.services.description}
          </p>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {t.services.items.map((s, i) => {
            const Icon = serviceIcons[i]
            return (
              <div
                key={i}
                className="group relative rounded-2xl bg-card border border-border p-8 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 overflow-hidden"
              >
                {/* Decorative number */}
                <span className={`absolute top-4 ${isRTL ? "left-4" : "right-4"} text-7xl font-bold text-border/50 select-none leading-none`}>
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative z-10">
                  <div
                    className={`flex items-center justify-center w-14 h-14 rounded-xl ${serviceColors[i]} text-primary-foreground mb-6`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-3">{s.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
