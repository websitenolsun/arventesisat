import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  Clock,
  FileCheck2,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  ScanSearch,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  ASSETS,
  CONTACT,
  FAQS,
  PRIORITY_AREAS,
  PROCESS_STEPS,
  REVIEWS,
  SERVICES,
} from "@/data/arven";
import { WorkGallery } from "@/components/WorkGallery";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Arven Tesisat | Kırmadan Su Kaçağı Tespiti & Profesyonel Tesisat" },
      {
        name: "description",
        content:
          "Kağıthane çıkışlı ekibimizle İstanbul'un 39 ilçesinde termal kamera ile kırmadan su kaçağı tespiti, tıkalı gider açma, petek temizliği, kombi ve yerden ısıtma tesisatı.",
      },
      { property: "og:title", content: "Arven Tesisat | Kırmadan Su Kaçağı Tespiti" },
      {
        property: "og:description",
        content:
          "İstanbul'un 39 ilçesinde 7/24 aynı gün servis, şeffaf yazılı fiyat ve faturalı tesisat çözümleri.",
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
  { icon: Award, label: "Şeffaf", sub: "Yazılı Fiyat" },
  { icon: FileCheck2, label: "15 Yıl", sub: "Faturalı Deneyim" },
];

function Index() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-primary">
        <img
          src={ASSETS.hero}
          alt="Termal kamera ile kırmadan su kaçağı tespiti"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/75 to-primary/25" />

        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-24 lg:py-28">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
              KAĞITHANE ÇIKIŞLI · İSTANBUL 39 İLÇE 7/24 SERVİS
            </p>
            <h1 className="mt-3 text-4xl font-extrabold leading-[1.08] tracking-tight text-primary-foreground sm:text-6xl">
              <span className="block font-medium text-primary-foreground/95">Su Kaçağı mı Var?</span>
              <span className="mt-1 block">Kırmadan</span>
              <span className="block text-brand-orange">Tespit Ediyoruz</span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-primary-foreground/90 sm:text-lg">
              Termal kamera ve akustik dinleme teknolojisiyle su kaçağı, gider tıkanıklığı, petek
              temizliği ve kombi tesisatında aynı gün kalıcı çözüm sunuyoruz.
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
        <div className="mx-auto grid max-w-6xl grid-cols-2 divide-x divide-border px-2 py-5 sm:grid-cols-4 sm:px-6 sm:py-6">
          {TRUST_ITEMS.map(({ icon: Icon, label, sub }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center gap-1.5 px-2 py-1 text-center sm:flex-row sm:gap-3 sm:text-left"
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
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                PROFESYONEL TESİSAT HİZMETLERİ
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-4xl">
                İhtiyacınız Olan Tüm Tesisat İşleri
              </h2>
            </div>
            <Link
              to="/hizmetler"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-brand-orange"
            >
              Tüm Hizmetler <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                to="/hizmetler/$slug"
                params={{ slug: service.slug }}
                className="group flex items-center overflow-hidden rounded-2xl border border-border bg-surface-subtle text-left shadow-xs transition-all hover:border-primary/30 hover:bg-card hover:shadow-md"
              >
                <div className="h-24 w-32 shrink-0 overflow-hidden sm:h-28 sm:w-36">
                  <img
                    src={service.image}
                    alt={service.shortTitle}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 items-center justify-between gap-2 px-4 py-3">
                  <div>
                    <h3 className="text-base font-bold leading-snug text-primary">
                      {service.shortTitle}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                      {service.summary}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-primary/25 text-primary transition-colors group-hover:border-brand-orange group-hover:bg-brand-orange group-hover:text-brand-orange-foreground">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work - 4 Step Process */}
      <section className="border-t border-border bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
              NASIL ÇALIŞIYORUZ?
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-4xl">
              İlk aramadan temiz teslimata 4 net adım
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-border bg-surface-subtle p-6"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-sm font-extrabold text-primary-foreground">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-primary">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach / Why Arven */}
      <section className="border-y border-border bg-surface-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
              ARVEN TESİSAT FARKI
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-4xl">
              Sorunu kapatan değil, kökünden çözen yaklaşım
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              15 yıllık saha deneyimi, modern cihazlar, işe başlamadan yazılı fiyat ve faturalı
              çalışma disiplini.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <ScanSearch className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-primary">1. Tahripsiz Noktasal Tespit</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                Termal kamera ve akustik dinleme cihazlarıyla duvar, zemin ya da fayans kırmadan
                kaçağın tam yerini tespit ediyor, yalnızca gerekli tek noktadan onarım yapıyoruz.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-orange/15 text-brand-orange">
                <FileCheck2 className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-primary">2. Şeffaf ve Faturalı Fiyatlandırma</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                İşe başlamadan önce yapılacak tüm işlemleri netleştirip yazılı fiyat veriyoruz.
                Sürpriz ücret, gereksiz parça satışı yok; tüm işlemlerimiz faturalı ve garantilidir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Work References Gallery */}
      <WorkGallery />

      {/* Customer Reviews */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
              MÜŞTERİ YORUMLARI
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-4xl">
              Geride bıraktığımız tek şey güven oluyor
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs"
              >
                <div>
                  <div className="flex gap-1 text-brand-orange">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                    “{review.quote}”
                  </p>
                </div>
                <div className="mt-5 flex items-center gap-3 border-t border-border pt-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {review.initials}
                  </span>
                  <div>
                    <p className="text-sm font-bold text-foreground">{review.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {review.district} · {review.service}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas Highlight */}
      <section className="border-t border-border bg-surface-subtle py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
                İSTANBUL GENELİ SERVİS AĞI
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-4xl">
                İstanbul'un 39 ilçesinde saha ekibi
              </h2>
            </div>
            <Link
              to="/hizmet-bolgeleri"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-brand-orange"
            >
              Tüm 39 İlçeyi Gör <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRIORITY_AREAS.map((area) => (
              <Link
                key={area.name}
                to="/hizmet-bolgeleri"
                className="rounded-2xl border border-border bg-card p-5 transition-all hover:border-primary/30 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <MapPin className="h-5 w-5 text-brand-orange" />
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    {area.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-primary">{area.name} Tesisatçı</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-border bg-background py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                SIKÇA SORULAN SORULAR
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-4xl">
                Aramadan önce merak edilenler
              </h2>
            </div>
            <Link
              to="/hakkimizda"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-brand-orange"
            >
              Hakkımızda & Tüm Bilgiler <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-border bg-surface-subtle p-6"
              >
                <h3 className="text-base font-bold text-primary">{item.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="px-4 py-12 sm:px-6 sm:py-16">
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
                  Arven Tesisat olarak İstanbul'un 39 ilçesinde ev ve iş yerleriniz için kırmadan
                  tespit, kaskad kazan dairesi, yerden ısıtma ve her türlü mekanik tesisat
                  çözümünü garantili olarak sunuyoruz.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={CONTACT.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-brand-orange-foreground transition-opacity hover:opacity-90"
              >
                <Phone className="h-4 w-4" />
                {CONTACT.phoneDisplay}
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
    </>
  );
}
