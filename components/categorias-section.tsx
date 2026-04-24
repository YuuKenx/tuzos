"use client"

import { useLanguage } from "@/lib/i18n/index.tsx"
import { es } from "@/lib/i18n/es"
import { en } from "@/lib/i18n/en"
import { Users, ChevronRight } from "lucide-react"

type CatItem = {
  age: string
  name: string
  desc: string
  players: string
}

const ACCENT_COLORS = [
  "from-[#050c9c] to-[#3572ef]",
  "from-[#3572ef] to-[#3abef9]",
  "from-[#3abef9] to-[#a7e6ff]",
  "from-[#050c9c] to-[#3abef9]",
  "from-[#3572ef] to-[#050c9c]",
  "from-[#3abef9] to-[#3572ef]",
]

export function CategoriasSection() {
  const { t, lang } = useLanguage()
  const translations = { es, en }
  const cats: CatItem[] = translations[lang].categorias.cats

  return (
    <section id="categorias" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-bold uppercase tracking-widest mb-4">
            {t("categorias.section_badge")}
          </span>
          <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-foreground text-balance mb-4">
            {t("categorias.title")}
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-pretty leading-relaxed">
            {t("categorias.subtitle")}
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cats.map((cat, i) => (
            <div
              key={cat.age}
              className="group relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              {/* Gradient top bar */}
              <div
                className={`h-1.5 w-full bg-gradient-to-r ${ACCENT_COLORS[i]}`}
                aria-hidden="true"
              />

              <div className="p-6">
                {/* Age badge */}
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${ACCENT_COLORS[i]} mb-4`}
                >
                  {cat.age}
                </span>

                {/* Name */}
                <h3 className="font-heading font-black text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {cat.desc}
                </p>

                {/* Footer row */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Users size={14} className="text-brand-sky" />
                    <span>{cat.players} jugadores</span>
                  </div>
                  <button className="flex items-center gap-1 text-xs font-semibold text-primary hover:gap-2 transition-all">
                    {t("categorias.ver_mas")}
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
