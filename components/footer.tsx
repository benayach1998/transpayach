import { Truck, Phone, MapPin } from "lucide-react"
import type { Locale, Translations } from "@/lib/translations"

export default function Footer({
  locale,
  translations: t,
}: {
  locale: Locale
  translations: Translations
}) {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Truck className="h-6 w-6 text-primary" />
              <span className="font-bold text-lg">{t.footer.brand}</span>
            </div>
            <p className="text-background/60 leading-relaxed">
              {t.footer.brandDesc}
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-bold mb-4">{t.footer.quickLinks}</h4>
            <ul className="flex flex-col gap-2 text-background/60">
              {t.footer.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-primary transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-bold mb-4">{t.footer.contactInfo}</h4>
            <div className="flex flex-col gap-3 text-background/60">
              <a href="tel:+212776590507" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="h-4 w-4 shrink-0" />
                <span dir="ltr">07 76 59 05 07</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0" />
                <span>{t.footer.location}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-background/10 pt-8 text-center text-sm text-background/40">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
