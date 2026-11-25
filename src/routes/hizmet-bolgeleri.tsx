import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone, Search } from "lucide-react";
import {
  ANATOLIAN_DISTRICTS,
  CONTACT,
  EUROPEAN_DISTRICTS,
  PRIORITY_AREAS,
} from "@/data/arven";

export const Route = createFileRoute("/hizmet-bolgeleri")({
  head: () => ({
    meta: [
      { title: "İstanbul 39 İlçe Hizmet Bölgeleri | Arven Tesisat" },
      {
        name: "description",
        content:
          "Kağıthane, Maslak, Levent, Beşiktaş başta olmak üzere İstanbul'un 39 ilçesinde 7/24 su tesisatı, kaçak tespiti ve gider açma servisi.",
      },
      { property: "og:title", content: "Hizmet Bölgeleri | Arven Tesisat" },
      {
        property: "og:description",
        content: "İstanbul Avrupa ve Anadolu Yakası 39 ilçede aynı gün tesisat servisi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HizmetBolgeleriPage,
});

function HizmetBolgeleriPage() {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLocaleLowerCase("tr");
  const filteredEurope = EUROPEAN_DISTRICTS.filter((d) =>
    d.toLocaleLowerCase("tr").includes(normalized),
  );
  const filteredAnatolia = ANATOLIAN_DISTRICTS.filter((d) =>
    d.toLocaleLowerCase("tr").includes(normalized),
  );

  return (
    <>
      <section className="bg-primary py-14 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
            İSTANBUL GENELİ SERVİS
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
            İstanbul'un 39 İlçesinde Saha Ekibi
          </h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/85">
            Kağıthane çıkışlı ekiplerimizle Avrupa ve Anadolu Yakası'nın tamamında aynı gün tesisat
            servisi planlıyoruz.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-2xl font-bold text-primary">Öncelikli Hızlı Servis Hattı</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PRIORITY_AREAS.map((area) => (
              <div key={area.name} className="rounded-2xl border border-border bg-surface-subtle p-5">
                <div className="flex items-center justify-between">
                  <MapPin className="h-5 w-5 text-brand-orange" />
                  <span className="rounded-full bg-background px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                    {area.badge}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-primary">{area.name} Tesisatçı</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                  {area.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <h2 className="text-2xl font-bold text-primary">Tüm Hizmet Bölgeleri (39 İlçe)</h2>
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="İlçe ara (ör. Beşiktaş, Kadıköy)"
                  className="w-full rounded-full border border-input bg-background py-2.5 pr-4 pl-10 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-lg font-bold text-primary">
                  Avrupa Yakası ({filteredEurope.length})
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
                  {filteredEurope.map((district) => (
                    <li
                      key={district}
                      className="rounded-lg bg-surface-subtle px-3 py-2 font-medium text-foreground"
                    >
                      {district}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-card p-6">
                <h3 className="text-lg font-bold text-primary">
                  Anadolu Yakası ({filteredAnatolia.length})
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
                  {filteredAnatolia.map((district) => (
                    <li
                      key={district}
                      className="rounded-lg bg-surface-subtle px-3 py-2 font-medium text-foreground"
                    >
                      {district}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-3">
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
              WhatsApp'tan Konum Gönder
            </a>
          </div>
        </div>
      </section>
    </>
  );
}