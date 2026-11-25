import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Home,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { ASSETS, CONTACT, SERVICES, type ServiceItem } from "@/data/arven";
import { WorkGallery } from "@/components/WorkGallery";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arven Tesisat | Kırmadan Su Kaçağı Tespiti & Profesyonel Tesisat" },
      {
        name: "description",
        content:
          "Termal kamera ve akustik dinleme teknolojisiyle kırmadan su kaçağı tespiti, tıkalı gider açma, kombi ve yerden ısıtma tesisatı. İstanbul Avrupa Yakası 7/24 servis.",
      },
      { property: "og:title", content: "Arven Tesisat | Kırmadan Su Kaçağı Tespiti" },
      {
        property: "og:description",
        content:
          "İstanbul Avrupa Yakası'nda aynı gün servis, şeffaf fiyat ve garantili tesisat çözümleri.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const TRUST_ITEMS = [
  { icon: Clock, label: "Aynı Gün", sub: "Servis" },
  { icon: ShieldCheck, label: "7/24", sub: "Ulaşılabilirlik" },
  { icon: Award, label: "Şeffaf", sub: "Fiyat" },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  return (
    <div className="min-h-screen bg-background pb-16 text-foreground md:pb-0">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-20 sm:px-6">
          <a href="#" className="flex items-center">
            <img
              src={ASSETS.logo}
              alt="Arven Tesisat"
              className="h-10 w-auto object-contain sm:h-12"
            />
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a
              href="#hizmetler"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Hizmetlerimiz
            </a>
            <a
              href="#referanslar"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Referanslar
            </a>
            <a
              href="#hakkimizda"
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
            >
              Hakkımızda
            </a>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-5 py-2.5 text-sm font-semibold text-brand-orange-foreground shadow-sm transition-opacity hover:opacity-90"
            >
              <Phone className="h-4 w-4" />
              Hemen Ara
            </a>
          </nav>

          <div className="flex items-center gap-2.5 md:hidden">
            <a
              href={CONTACT.phoneHref}
              aria-label="Hemen Ara"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-primary shadow-xs"
            >
              <Phone className="h-4 w-4" />
            </a>
            <button
              type="button"
              aria-label="Menüyü aç"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-primary"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-border bg-background px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-3">
              <a
                href="#hizmetler"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-accent"
              >
                Hizmetlerimiz
              </a>
              <a
                href="#referanslar"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-accent"
              >
                Referans Çalışmalarımız
              </a>
              <a
                href="#hakkimizda"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-foreground hover:bg-accent"
              >
                Hakkımızda
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary">
          <img
            src={ASSETS.hero}
            alt="Termal kamera ile kırmadan su kaçağı tespiti"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/92 via-primary/72 to-primary/25" />

          <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24 lg:py-28">
            <div className="max-w-xl">
              <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-primary-foreground sm:text-6xl">
                <span className="block font-medium text-primary-foreground/95">
                  Su Kaçağı mı Var?
                </span>
                <span className="mt-1 block">Kırmadan</span>
                <span className="block text-brand-orange">Tespit Ediyoruz</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
                Termal kamera ve akustik dinleme teknolojisiyle su kaçağının yerini hızlı ve pratik
                şekilde buluyoruz.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-semibold text-brand-orange-foreground shadow-md transition-opacity hover:opacity-90 sm:px-7 sm:text-base"
                >
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                  Hemen Ara
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/70 bg-primary/55 px-6 py-3.5 text-sm font-semibold text-primary-foreground backdrop-blur-xs transition-colors hover:bg-primary/80 sm:px-7 sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 sm:h-5 sm:w-5" />
                  WhatsApp'tan Yaz
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Bar */}
        <section className="border-b border-border bg-surface-subtle">
          <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x divide-border px-2 py-5 sm:px-6 sm:py-6">
            {TRUST_ITEMS.map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center gap-1.5 px-2 text-center sm:flex-row sm:gap-3 sm:text-left"
              >
                <Icon className="h-6 w-6 shrink-0 text-primary sm:h-7 sm:w-7" strokeWidth={1.8} />
                <div className="leading-tight">
                  <p className="text-xs font-bold text-primary sm:text-sm">{label}</p>
                  <p className="text-xs font-medium text-foreground/80 sm:text-sm">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section id="hizmetler" className="py-14 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3">
                <span className="hidden h-px w-12 bg-border sm:block" />
                <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  PROFESYONEL TESİSAT HİZMETLERİ
                </p>
                <span className="hidden h-px w-12 bg-border sm:block" />
              </div>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-4xl">
                İhtiyacınız Olan Tüm Tesisat İşleri
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
              {SERVICES.map((service) => (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="group flex items-center overflow-hidden rounded-2xl border border-border bg-surface-subtle text-left shadow-xs transition-all hover:border-primary/30 hover:bg-card hover:shadow-md"
                >
                  <div className="h-24 w-32 shrink-0 overflow-hidden sm:h-28 sm:w-36">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 items-center justify-between gap-2 px-4 py-3">
                    <h3 className="text-base font-bold leading-snug text-primary sm:text-lg">
                      {service.title}
                    </h3>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/25 text-primary transition-colors group-hover:border-brand-orange group-hover:bg-brand-orange group-hover:text-brand-orange-foreground">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Work References Gallery */}
        <WorkGallery />

        {/* About / Trust Banner */}
        <section id="hakkimizda" className="px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-primary px-6 py-10 text-primary-foreground shadow-lg sm:px-12 sm:py-14">
            <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="flex items-start gap-4 sm:gap-6">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-foreground/12">
                  <Home className="h-8 w-8 text-primary-foreground" />
                </div>
                <div className="max-w-xl">
                  <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                    Güvenilir Hizmet, Kaliteli Çözüm
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                    Arven Tesisat olarak, {CONTACT.region}'nda ev ve iş yerleriniz için modern
                    cihazlarla kırmadan tespit, kaskad kazan dairesi, yerden ısıtma ve her türlü
                    mekanik tesisat çözümlerini garantili olarak sunuyoruz.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-brand-orange-foreground transition-opacity hover:opacity-90"
                >
                  <Phone className="h-4 w-4" />
                  Hemen Ara
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-whatsapp-foreground transition-opacity hover:opacity-90"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-surface-subtle py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <img src={ASSETS.logo} alt="Arven Tesisat" className="h-9 w-auto object-contain" />
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Arven Tesisat — {CONTACT.region}. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>

      {/* Sticky Mobile Bottom Bar */}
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

      {/* Service Detail Modal */}
      {activeService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeService.title}
          onClick={() => setActiveService(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl bg-card shadow-2xl"
          >
            <button
              type="button"
              aria-label="Kapat"
              onClick={() => setActiveService(null)}
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={activeService.image}
              alt={activeService.title}
              className="h-52 w-full object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary">{activeService.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {activeService.summary}
              </p>
              <ul className="mt-4 space-y-2">
                {activeService.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-orange" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-orange px-4 py-2.5 text-sm font-semibold text-brand-orange-foreground"
                >
                  <Phone className="h-4 w-4" />
                  Hemen Ara
                </a>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-whatsapp px-4 py-2.5 text-sm font-semibold text-whatsapp-foreground"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
