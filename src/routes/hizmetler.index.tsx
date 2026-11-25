import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { CONTACT, SERVICES } from "@/data/arven";

export const Route = createFileRoute("/hizmetler/")({
  head: () => ({
    meta: [
      { title: "Tesisat Hizmetlerimiz | Arven Tesisat İstanbul" },
      {
        name: "description",
        content:
          "İstanbul'un 39 ilçesinde kırmadan su kaçağı tespiti, tıkalı gider açma, petek temizliği, kombi, kaskad ve banyo tesisatı hizmetleri.",
      },
      { property: "og:title", content: "Tesisat Hizmetlerimiz | Arven Tesisat" },
      {
        property: "og:description",
        content: "Modern cihazlarla garantili, şeffaf fiyatlı ve faturalı tesisat hizmetleri.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HizmetlerIndex,
});

function HizmetlerIndex() {
  return (
    <>
      <section className="bg-primary py-14 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
            TEK ELDEN PROFESYONEL ÇÖZÜM
          </p>
          <h1 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            İstanbul Tesisat Hizmetleri
          </h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/85">
            Su kaçağı tespiti, tıkalı gider açma, petek temizliği, kombi, yerden ısıtma ve ana hat
            yenileme dahil tüm tesisat işlerinde İstanbul'un 39 ilçesine aynı gün servis planlıyoruz.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-shadow hover:shadow-md"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-xl font-bold text-primary">{service.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.summary}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {service.highlights.slice(0, 3).map((item) => (
                    <li key={item} className="flex items-center gap-2 text-xs text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                  <Link
                    to="/hizmetler/$slug"
                    params={{ slug: service.slug }}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-brand-orange"
                  >
                    Detaylı Bilgi <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={CONTACT.phoneHref}
                    className="text-xs font-semibold text-brand-orange hover:underline"
                  >
                    Hemen Ara
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 flex max-w-6xl flex-wrap items-center justify-center gap-3 px-4 sm:px-6">
          <a
            href={CONTACT.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-brand-orange px-6 py-3 text-sm font-semibold text-brand-orange-foreground"
          >
            <Phone className="h-4 w-4" />
            {CONTACT.phoneDisplay}
          </a>
          <a
            href={CONTACT.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-semibold text-whatsapp-foreground"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp'tan Yaz
          </a>
        </div>
      </section>
    </>
  );
}