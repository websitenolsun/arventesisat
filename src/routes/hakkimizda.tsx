import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, MessageCircle, Phone } from "lucide-react";
import { CONTACT, FAQS } from "@/data/arven";

export const Route = createFileRoute("/hakkimizda")({
  head: () => ({
    meta: [
      { title: "Hakkımızda | Arven Tesisat İstanbul" },
      {
        name: "description",
        content:
          "15 yıllık saha deneyimiyle İstanbul'un 39 ilçesinde modern ekipman, şeffaf fiyat ve faturalı çalışma disipliniyle hizmet veren Arven Tesisat.",
      },
      { property: "og:title", content: "Hakkımızda | Arven Tesisat" },
      {
        property: "og:description",
        content: "Sorunu kapatan değil kökünden çözen, 15 yıllık deneyimli İstanbul tesisat ekibi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HakkimizdaPage,
});

function HakkimizdaPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section className="bg-primary py-14 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
            HİKÂYEMİZ & İLKELERİMİZ
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Sahada görmek, evde anlaşılır anlatmak
          </h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/85">
            Arven Tesisat, 15 yıllık saha deneyimini modern cihazlarla birleştirerek İstanbul'un 39
            ilçesinde güvenilir, şeffaf ve faturalı tesisat hizmeti sunar.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="space-y-4 text-base leading-relaxed text-foreground/85">
            <p>
              Bizim için tesisatçılık, sorunu geçici olarak kapatmak değil — sorunu kökünden
              çözmektir. Arven Tesisat olarak inandığımız tek şey: işin gerçekten bittiği an,
              müşterinin tekrar arama ihtiyacı duymadığı andır.
            </p>
            <p>
              Kameralı su kaçağı tespitinden robotlu kanal açmaya, kaskad kazan dairesi ve yerden
              ısıtma kurulumundan acil gece müdahalelerine kadar tüm tesisat ihtiyaçlarını tek çatı
              altında çözüyoruz. İşe başlamadan önce ne yapılacağını açıkça anlatır, yazılı fiyat
              sunar ve gerekmedik hiçbir işlemi önermeyiz.
            </p>
          </div>

          <div className="mt-12">
            <h2 className="text-2xl font-bold text-primary">Sıkça Sorulan Sorular</h2>
            <div className="mt-5 space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q} className="rounded-xl border border-border bg-card">
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-primary"
                    >
                      <span className="text-sm sm:text-base">{item.q}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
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
        </div>
      </section>
    </>
  );
}