import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Phone } from "lucide-react";
import { WorkGallery } from "@/components/WorkGallery";
import { CONTACT } from "@/data/arven";

export const Route = createFileRoute("/referanslar")({
  head: () => ({
    meta: [
      { title: "Referans Çalışmalarımız | Arven Tesisat" },
      {
        name: "description",
        content:
          "Arven Tesisat'ın İstanbul genelinde tamamladığı kaskad kazan dairesi, yerden ısıtma ve mekanik tesisat uygulamaları.",
      },
      { property: "og:title", content: "Referans Çalışmalarımız | Arven Tesisat" },
      {
        property: "og:description",
        content: "Sahadan gerçek kaskad, yerden ısıtma ve PPRC mekanik tesisat uygulamalarımız.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReferanslarPage,
});

function ReferanslarPage() {
  return (
    <>
      <section className="bg-primary py-14 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
            SAHADAN GERÇEK UYGULAMALAR
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Referans Çalışmalarımız
          </h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/85">
            Kaskad kazan daireleri, PEX yerden ısıtma sistemleri, kollektör montajları ve PPRC ana
            kolon uygulamalarımızdan seçili projeler.
          </p>
        </div>
      </section>

      <WorkGallery />

      <section className="py-12 text-center">
        <div className="mx-auto max-w-xl px-4">
          <h2 className="text-2xl font-bold text-primary">Projeniz için keşif ve teklif alın</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Konut, villa, plaza veya kazan dairesi projeleriniz için ekibimizle hemen iletişime geçin.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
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