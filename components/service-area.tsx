"use client"

import { MapPin } from "lucide-react"
import type { Locale, Translations } from "@/lib/translations"

export default function ServiceArea({
  locale,
  translations: t,
}: {
  locale: Locale
  translations: Translations
}) {
  return (
    <section id="area" className="py-20 md:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary mb-3 tracking-wider">
            {t.serviceArea.label}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary-foreground mb-4 text-balance">
            {t.serviceArea.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            {t.serviceArea.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Mini map with animated truck */}
          <div className="flex justify-center">
            <div className="relative w-[300px] h-[300px] md:w-[360px] md:h-[360px]">
              {/* Map background circle */}
              <div className="absolute inset-0 rounded-full bg-primary/5 border-2 border-dashed border-primary/20" />

              {/* Circular route (dashed) */}
              <svg
                viewBox="0 0 300 300"
                className="absolute inset-0 w-full h-full"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Route circle */}
                <circle
                  cx="150"
                  cy="150"
                  r="70"
                  stroke="currentColor"
                  className="text-primary/30"
                  strokeWidth="2"
                  strokeDasharray="8 6"
                />

                {/* City dots on the route */}
                {/* Rabat - top */}
                <circle cx="150" cy="80" r="8" className="fill-primary" />
                <text x="150" y="65" textAnchor="middle" className="fill-foreground text-[11px] font-bold">
                  {t.serviceArea.mapCities.rabat}
                </text>

                {/* Salé - right */}
                <circle cx="220" cy="150" r="8" className="fill-primary" />
                <text x="245" y="155" textAnchor="middle" className="fill-foreground text-[11px] font-bold">
                  {t.serviceArea.mapCities.sale}
                </text>

                {/* Kénitra - bottom */}
                <circle cx="150" cy="220" r="8" className="fill-primary" />
                <text x="150" y="242" textAnchor="middle" className="fill-foreground text-[11px] font-bold">
                  {t.serviceArea.mapCities.kenitra}
                </text>

                {/* Témara - left */}
                <circle cx="80" cy="150" r="6" className="fill-primary/50" />
                <text x="55" y="155" textAnchor="middle" className="fill-muted-foreground text-[10px]">
                  {t.serviceArea.mapCities.temara}
                </text>
              </svg>

              {/* Animated truck */}
              <div className="absolute inset-0 w-full h-full">
                <svg
                  viewBox="0 0 300 300"
                  className="absolute inset-0 w-full h-full"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g className="truck-on-path">
                    {/* Truck body */}
                    <rect x="-14" y="-8" width="28" height="16" rx="3" className="fill-primary" />
                    {/* Truck cabin */}
                    <rect x="10" y="-7" width="10" height="14" rx="2" className="fill-primary" />
                    {/* Window */}
                    <rect x="12" y="-5" width="6" height="6" rx="1" className="fill-primary-foreground/80" />
                    {/* Wheels */}
                    <circle cx="-6" cy="8" r="3" className="fill-foreground" />
                    <circle cx="8" cy="8" r="3" className="fill-foreground" />
                  </g>
                </svg>
              </div>

              {/* Center label */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-8 w-8 text-primary mx-auto mb-1" />
                  <span className="text-sm font-bold text-foreground">
                    {t.serviceArea.centerLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* City list */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-secondary-foreground mb-6">
              {t.serviceArea.citiesTitle}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {t.serviceArea.cities.map((c) => (
                <div
                  key={c.name}
                  className={`flex items-center gap-3 rounded-xl border p-4 ${
                    c.main
                      ? "border-primary/30 bg-primary/5"
                      : "border-border bg-card"
                  }`}
                >
                  <MapPin
                    className={`h-5 w-5 shrink-0 ${
                      c.main ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                  <span
                    className={`font-semibold ${
                      c.main ? "text-primary" : "text-card-foreground"
                    }`}
                  >
                    {c.name}
                  </span>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground text-sm mt-4">
              {t.serviceArea.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
