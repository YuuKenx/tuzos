"use client"

import { useState, useEffect, useRef } from "react"
import { useTheme } from "next-themes"
import { useLanguage } from "@/lib/i18n/index.tsx"
import { cn } from "@/lib/utils"
import {
  Menu,
  X,
  Sun,
  Moon,
  ChevronDown,
  MessageCircle,
} from "lucide-react"

const WHATSAPP_URL =
  "https://wa.me/529381234567?text=Hola%2C%20me%20interesa%20inscribir%20a%20mi%20hijo%20en%20Tuzos%20Carmen."

interface DropdownItem {
  label: string
  href: string
}

interface NavItem {
  key: string
  label: string
  href?: string
  items?: DropdownItem[]
}

function useNavItems(): NavItem[] {
  const { t } = useLanguage()
  return [
    {
      key: "categorias",
      label: t("nav.categorias"),
      items: [
        { label: t("nav.categorias_items.cat_4_5"), href: "#categorias" },
        { label: t("nav.categorias_items.cat_6_7"), href: "#categorias" },
        { label: t("nav.categorias_items.cat_8_9"), href: "#categorias" },
        { label: t("nav.categorias_items.cat_10_11"), href: "#categorias" },
        { label: t("nav.categorias_items.cat_12_13"), href: "#categorias" },
        { label: t("nav.categorias_items.cat_14_15"), href: "#categorias" },
      ],
    },
    {
      key: "actividades",
      label: t("nav.actividades"),
      items: [
        { label: t("nav.actividades_items.torneos"), href: "#actividades" },
        { label: t("nav.actividades_items.entrenamientos"), href: "#actividades" },
        { label: t("nav.actividades_items.amistosos"), href: "#actividades" },
        { label: t("nav.actividades_items.calendario"), href: "#actividades" },
      ],
    },
    {
      key: "convocatorias",
      label: t("nav.convocatorias"),
      items: [
        { label: t("nav.convocatorias_items.unete"), href: "#convocatorias" },
        { label: t("nav.convocatorias_items.visorias"), href: "#convocatorias" },
      ],
    },
    {
      key: "sobre",
      label: t("nav.sobre"),
      items: [
        { label: t("nav.sobre_items.filosofia"), href: "#sobre" },
        { label: t("nav.sobre_items.equipo"), href: "#sobre" },
        { label: t("nav.sobre_items.visita"), href: "#sobre" },
      ],
    },
    {
      key: "contacto",
      label: t("nav.contacto"),
      href: "#contacto",
    },
  ]
}

export function Navbar() {
  const { theme, setTheme } = useTheme()
  const { lang, setLang, t } = useLanguage()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const navItems = useNavItems()
  const dropdownRef = useRef<HTMLDivElement>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null)
      }
    }
    document.addEventListener("mousedown", onClick)
    return () => document.removeEventListener("mousedown", onClick)
  }, [])

  function handleMouseEnter(key: string) {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setActiveDropdown(key)
  }

  function handleMouseLeave() {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 150)
  }

  function handleNavClick(href: string) {
    setMobileOpen(false)
    setActiveDropdown(null)
    if (href.startsWith("#")) {
      const el = document.querySelector(href)
      el?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: "smooth" })
            }}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-heading font-black text-sm shrink-0 group-hover:scale-105 transition-transform">
              TC
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-heading font-black text-base text-primary dark:text-primary leading-none">
                Tuzos
              </span>
              <span className="text-[10px] font-medium text-muted-foreground leading-none">
                Cd. del Carmen
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav
            ref={dropdownRef}
            className="hidden lg:flex items-center gap-1"
          >
            {navItems.map((item) =>
              item.items ? (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => handleMouseEnter(item.key)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      "text-foreground/80 hover:text-primary hover:bg-muted",
                      activeDropdown === item.key && "text-primary bg-muted"
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={cn(
                        "transition-transform duration-200",
                        activeDropdown === item.key && "rotate-180"
                      )}
                    />
                  </button>

                  {/* Dropdown */}
                  {activeDropdown === item.key && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-popover border border-border rounded-xl shadow-lg py-1.5 z-50 animate-in fade-in-0 slide-in-from-top-2 duration-150">
                      {item.items.map((sub) => (
                        <button
                          key={sub.label}
                          onClick={() => handleNavClick(sub.href)}
                          className="w-full text-left px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-muted transition-colors"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={item.key}
                  onClick={() => handleNavClick(item.href!)}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-foreground/80 hover:text-primary hover:bg-muted transition-colors"
                >
                  {item.label}
                </button>
              )
            )}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Language toggle */}
            <button
              onClick={() => setLang(lang === "es" ? "en" : "es")}
              className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-foreground/70 hover:text-primary hover:bg-muted transition-colors border border-border"
              aria-label="Toggle language"
            >
              {t("nav.language")}
            </button>

            {/* Theme toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg text-foreground/70 hover:text-primary hover:bg-muted transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* CTA */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:opacity-90 active:scale-95 transition-all"
            >
              <MessageCircle size={15} />
              {t("nav.inscribete")}
            </a>
          </div>

          {/* Mobile: language + theme + hamburger */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              onClick={() => setLang(lang === "es" ? "en" : "es")}
              className="px-2 py-1 rounded-md text-xs font-bold text-foreground/70 hover:text-primary border border-border transition-colors"
              aria-label="Toggle language"
            >
              {t("nav.language")}
            </button>
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-lg text-foreground/70 hover:text-primary hover:bg-muted transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg text-foreground/80 hover:bg-muted transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-background/98 backdrop-blur-xl border-t border-border shadow-lg max-h-[80vh] overflow-y-auto animate-in slide-in-from-top-4 duration-200">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) =>
              item.items ? (
                <div key={item.key}>
                  <button
                    onClick={() =>
                      setMobileExpanded(
                        mobileExpanded === item.key ? null : item.key
                      )
                    }
                    className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-sm font-semibold text-foreground/80 hover:bg-muted hover:text-primary transition-colors"
                  >
                    {item.label}
                    <ChevronDown
                      size={16}
                      className={cn(
                        "transition-transform duration-200",
                        mobileExpanded === item.key && "rotate-180"
                      )}
                    />
                  </button>
                  {mobileExpanded === item.key && (
                    <div className="ml-4 mt-1 space-y-0.5 border-l-2 border-brand-sky pl-4 animate-in fade-in-0 duration-150">
                      {item.items.map((sub) => (
                        <button
                          key={sub.label}
                          onClick={() => handleNavClick(sub.href)}
                          className="w-full text-left py-2 text-sm text-foreground/70 hover:text-primary transition-colors"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={item.key}
                  onClick={() => handleNavClick(item.href!)}
                  className="w-full text-left px-3 py-3 rounded-lg text-sm font-semibold text-foreground/80 hover:bg-muted hover:text-primary transition-colors"
                >
                  {item.label}
                </button>
              )
            )}

            {/* Mobile CTA */}
            <div className="pt-2 pb-1">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 bg-primary text-primary-foreground rounded-xl text-sm font-semibold hover:opacity-90 transition-all"
              >
                <MessageCircle size={16} />
                {t("nav.inscribete")}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
