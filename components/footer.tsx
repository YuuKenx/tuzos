"use client"

import { useLanguage } from "@/lib/i18n/index.tsx"
import { Facebook, Instagram, MessageCircle } from "lucide-react"

const WHATSAPP_URL =
  "https://wa.me/529381234567?text=Hola%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20Tuzos%20Carmen."

export function Footer() {
  const { t } = useLanguage()

  const navLinks = [
    { label: t("nav.categorias"), href: "#categorias" },
    { label: t("nav.actividades"), href: "#actividades" },
    { label: t("nav.convocatorias"), href: "#convocatorias" },
    { label: t("nav.sobre"), href: "#sobre" },
    { label: t("nav.contacto"), href: "#contacto" },
  ]

  function scrollTo(href: string) {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <footer className="bg-[#030870] dark:bg-[#050c1a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-full bg-brand-sky flex items-center justify-center text-[#050c9c] font-heading font-black text-sm">
                TC
              </div>
              <div className="flex flex-col leading-tight">
                <span className="font-heading font-black text-lg text-white leading-none">
                  Tuzos
                </span>
                <span className="text-xs text-white/50 leading-none">
                  Cd. del Carmen
                </span>
              </div>
            </div>
            <p className="text-sm text-white/55 leading-relaxed max-w-xs">
              {t("footer.tagline")}
            </p>
            <p className="text-xs text-white/35">{t("footer.affiliation")}</p>

            {/* Social */}
            <div className="flex gap-3 mt-2">
              {[
                { href: "https://facebook.com", icon: Facebook, label: "Facebook" },
                { href: "https://instagram.com", icon: Instagram, label: "Instagram" },
                { href: WHATSAPP_URL, icon: MessageCircle, label: "WhatsApp" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/20 transition-all"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">
              {t("footer.nav_title")}
            </p>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-4">
              {t("footer.contact_title")}
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href="tel:+529381234567"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {t("contacto.info_phone")}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${t("contacto.info_email")}`}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {t("contacto.info_email")}
                </a>
              </li>
              <li>
                <span className="text-sm text-white/60">
                  {t("contacto.info_address")}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/35">
          <span>{t("footer.copyright")}</span>
          <span>Hecho con pasión por el fútbol</span>
        </div>
      </div>
    </footer>
  )
}
