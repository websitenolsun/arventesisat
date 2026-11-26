import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import { ASSETS, CONTACT, PRIORITY_AREAS, SERVICES } from "@/data/arven";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { to: "/" as const, label: "Ana Sayfa" },
  { to: "/hizmetler" as const, label: "Hizmetler" },
  { to: "/referanslar" as const, label: "Referanslar" },
  { to: "/hizmet-bolgeleri" as const, label: "Hizmet Bölgeleri" },
  { to: "/hakkimizda" as const, label: "Hakkımızda" },
  { to: "/iletisim" as const, label: "İletişim" },
];

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background pb-16 text-foreground md:pb-0">
      <header className="sticky top-0 z-40 border-b border-header-border bg-header-glass text-header-foreground shadow-(--shadow-header) backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center rounded-lg bg-logo-surface px-2.5 py-1.5" onClick={() => setMenuOpen(false)}>
            <img src={ASSETS.logo} alt="Arven Tesisat" className="h-10 w-auto object-contain sm:h-12" />
          </Link>

          <nav className="hidden items-center gap-4 xl:gap-6 lg:flex">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "text-brand-orange font-semibold" }}
                inactiveProps={{ className: "text-header-foreground/85 hover:text-brand-orange" }}
                className="text-sm font-medium transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <Button asChild className="h-10 rounded-full bg-brand-orange text-brand-orange-foreground hover:bg-brand-orange/90">
            <a
              href={CONTACT.phoneHref}
            >
              <Phone className="h-4 w-4" />
              Hemen Ara
            </a>
            </Button>
            <Button asChild className="h-10 rounded-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90">
            <a
              href={CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp'tan Yazın
            </a>
            </Button>
          </div>

          <div className="flex items-center gap-2.5 lg:hidden">
            <Button asChild size="icon" className="h-10 w-10 rounded-full bg-brand-orange text-brand-orange-foreground hover:bg-brand-orange/90">
            <a
              href={CONTACT.phoneHref}
              aria-label="Hemen Ara"
            >
              <Phone className="h-4 w-4" />
            </a>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={menuOpen ? "Menüyü kapat" : "Menüyü aç"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="h-10 w-10 text-header-foreground hover:bg-header-foreground/10 hover:text-header-foreground [&_svg]:size-6"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-header-border px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-1.5">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "bg-header-foreground/10 text-brand-orange font-semibold" }}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm font-medium text-header-foreground hover:bg-header-foreground/10"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-border bg-surface-subtle pt-12 pb-8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 pb-10 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <Link to="/">
                <img src={ASSETS.logo} alt="Arven Tesisat" className="h-10 w-auto object-contain" />
              </Link>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                15 yıllık saha deneyimiyle İstanbul'un 39 ilçesinde kırmadan su kaçağı tespiti,
                gider açma, kombi, yerden ısıtma ve mekanik tesisat çözümleri.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-bold text-primary">Hizmetlerimiz</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {SERVICES.slice(0, 6).map((s) => (
                  <li key={s.id}>
                    <Link to="/hizmetler/$slug" params={{ slug: s.slug }} className="hover:text-primary">
                      {s.shortTitle}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/hizmetler" className="font-medium text-primary hover:underline">
                    Tüm {SERVICES.length} Hizmet →
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-primary">Öncelikli Bölgeler</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                {PRIORITY_AREAS.map((area) => (
                  <li key={area.name}>
                    <Link to="/hizmet-bolgeleri" className="hover:text-primary">
                      {area.name} Tesisatçı
                    </Link>
                  </li>
                ))}
                <li>
                  <Link to="/hizmet-bolgeleri" className="font-medium text-primary hover:underline">
                    Tüm 39 İlçe →
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-primary">7/24 İletişim</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-brand-orange" />
                  <a href={CONTACT.phoneHref} className="font-semibold text-foreground hover:text-primary">
                    {CONTACT.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-brand-orange" />
                  <span>{CONTACT.hub} — 39 İlçe Servis</span>
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 shrink-0 text-brand-orange" />
                  <span>{CONTACT.hours}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
            <p>© {new Date().getFullYear()} Arven Tesisat — Tüm hakları saklıdır.</p>
            <div className="flex gap-4">
              <Link to="/hakkimizda" className="hover:text-primary">Hakkımızda</Link>
              <Link to="/referanslar" className="hover:text-primary">Referanslar</Link>
              <Link to="/iletisim" className="hover:text-primary">İletişim</Link>
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] md:hidden">
        <a
          href={CONTACT.phoneHref}
          className="flex items-center justify-center gap-2.5 bg-primary py-4 text-base font-bold text-primary-foreground"
        >
          <Phone className="h-5 w-5" />
          Hemen Ara
        </a>
        <a
          href={CONTACT.whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2.5 bg-whatsapp py-4 text-base font-bold text-whatsapp-foreground"
        >
          <MessageCircle className="h-5 w-5" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}