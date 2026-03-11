"use client"

import { useState } from "react"
import { Phone, Menu, X, Truck } from "lucide-react"
import type { Locale, Translations } from "@/lib/translations"
import LanguageSwitcher from "./language-switcher"

export default function Navbar({
  locale,
  translations: t,
}: {
  locale: Locale
  translations: Translations
}) {
  const [open, setOpen] = useState(false)
  const isRTL = locale === "ar"

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 bg-card/90 backdrop-blur-md border-b border-border">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 text-primary font-bold text-lg">
          <Truck className="h-6 w-6" />
          <span>{t.navbar.brand}</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-6 text-sm font-medium text-foreground">
          {t.navbar.links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-primary transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop right side */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher locale={locale} />
          <a
            href="tel:+212776590507"
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Phone className="h-4 w-4" />
            <span dir="ltr">07 76 59 05 07</span>
          </a>
        </div>

        {/* Mobile right side */}
        <div className="flex lg:hidden items-center gap-2">
          <LanguageSwitcher locale={locale} />
          <button
            onClick={() => setOpen(!open)}
            className="text-foreground p-2"
            aria-label={open ? t.navbar.closeMenu : t.navbar.openMenu}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-card border-t border-border px-4 pb-4">
          <ul className="flex flex-col gap-3 py-3 text-sm font-medium">
            {t.navbar.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 hover:text-primary transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="tel:+212776590507"
            className="flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
          >
            <Phone className="h-4 w-4" />
            <span dir="ltr">07 76 59 05 07</span>
          </a>
        </div>
      )}
    </nav>
  )
}
