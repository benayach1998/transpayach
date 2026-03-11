"use client"

import type { Locale } from "@/lib/translations"

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const otherLocale = locale === "ar" ? "fr" : "ar"
  const label = locale === "ar" ? "FR" : "AR"

  return (
    <a
      href={`/${otherLocale}`}
      className="inline-flex items-center justify-center rounded-lg border border-border bg-secondary px-3 py-1.5 text-sm font-bold text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
    >
      {label}
    </a>
  )
}
