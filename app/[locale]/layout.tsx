import type { Metadata, Viewport } from "next"
import { IBM_Plex_Sans_Arabic, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { getTranslations, isValidLocale, type Locale } from "@/lib/translations"
import { notFound } from "next/navigation"
import "../globals.css"

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ibm-arabic",
})

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
})

type Props = {
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isValidLocale(locale)) return {}
  const t = getTranslations(locale)
  return {
    title: t.meta.title,
    description: t.meta.description,
    keywords: t.meta.keywords,
    icons: {
      icon: { url: "/icon.svg", type: "image/svg+xml" },
    },
  }
}

export const viewport: Viewport = {
  themeColor: "#1a56db",
  width: "device-width",
  initialScale: 1,
}

export function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "fr" }]
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()

  const isArabic = locale === "ar"
  const fontClass = isArabic ? ibmPlexArabic.className : inter.className

  return (
    <html lang={locale} dir={isArabic ? "rtl" : "ltr"}>
      <body className={`${fontClass} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
