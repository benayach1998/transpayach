import { BadgeCheck, Zap, CalendarCheck, Star, Clock } from "lucide-react"
import type { Locale, Translations } from "@/lib/translations"

const reasonIcons = [BadgeCheck, Zap, CalendarCheck, Star, Clock]

export default function WhyUs({
  locale,
  translations: t,
}: {
  locale: Locale
  translations: Translations
}) {
  return (
    <section id="why-us" className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary mb-3 tracking-wider">
            {t.whyUs.label}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {t.whyUs.title}
          </h2>
        </div>

        {/* Reasons */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {t.whyUs.reasons.map((reason, i) => {
            const Icon = reasonIcons[i]
            return (
              <div
                key={i}
                className="group flex flex-col items-center text-center gap-4 rounded-2xl border border-border bg-card p-6 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                  <Icon className="h-8 w-8" />
                </div>
                <span className="font-bold text-card-foreground">{reason}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
