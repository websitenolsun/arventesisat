import { createFileRoute } from "@tanstack/react-router";
import { Clock, FileCheck2, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/data/arven";

export const Route = createFileRoute("/iletisim")({
  head: () => ({
    meta: [
      { title: "İletişim & 7/24 Acil Servis | Arven Tesisat" },
      {
        name: "description",
        content:
          "Arven Tesisat 7/24 iletişim: 0542 438 61 05. İstanbul genelinde acil su tesisatı, kaçak tespiti ve kombi servisi için hemen arayın veya WhatsApp'tan yazın.",
      },
      { property: "og:title", content: "İletişim | Arven Tesisat" },
      {
        property: "og:description",
        content: "Hafta içi ve hafta sonu 7/24 ulaşılabilir İstanbul tesisat servisi.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IletisimPage,
});

function IletisimPage() {
  return (
    <>
      <section className="bg-primary py-14 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
            7/24 ULAŞILABİLİR SERVİS
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">İletişim</h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/85">
            Form doldurmakla vakit kaybetmeyin. Acil su kaçağı, tıkanıklık veya planlı tesisat
            işleriniz için 7/24 doğrudan arayabilir veya WhatsApp üzerinden konum ve fotoğraf
            göndererek hemen bilgi alabilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-xs">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-orange/15 text-brand-orange">
                  <Phone className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  7/24 ACİL TELEFON HATTI
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-primary sm:text-3xl">
                  {CONTACT.phoneDisplay}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Acil su kaçağı, patlak boru veya tıkanıklık durumlarında doğrudan ustamızla görüşün;
                  en yakın saha ekibimizi aynı gün adresinize yönlendirelim.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href={CONTACT.phoneHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-6 py-3.5 text-sm font-semibold text-brand-orange-foreground transition-opacity hover:opacity-90 sm:w-auto"
                >
                  <Phone className="h-4 w-4" />
                  Hemen Ara
                </a>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-border bg-card p-8 shadow-xs">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-whatsapp/15 text-whatsapp">
                  <MessageCircle className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  HIZLI WHATSAPP DESTEK
                </p>
                <h2 className="mt-2 text-2xl font-extrabold text-primary sm:text-3xl">
                  WhatsApp'tan Yazın
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Arızanın fotoğrafını, kısa videosunu veya konumunuzu WhatsApp'tan paylaşın;
                  yapılacak işlem ve ön fiyat bilgisini dakikalar içinde netleştirelim.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-whatsapp-foreground transition-opacity hover:opacity-90 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp'tan Yazın
                </a>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-border bg-surface-subtle p-6">
              <MapPin className="h-5 w-5 text-brand-orange" />
              <h3 className="mt-3 text-sm font-bold text-primary">Servis Merkezi & Kapsam</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {CONTACT.hub} çıkışlı — Avrupa ve Anadolu Yakası 39 ilçenin tamamında yerinde servis.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface-subtle p-6">
              <Clock className="h-5 w-5 text-brand-orange" />
              <h3 className="mt-3 text-sm font-bold text-primary">Çalışma Saatleri</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Hafta içi ve hafta sonu 7/24 acil servis hattı aktiftir. Planlı işler için aynı gün
                randevu oluşturulur.
              </p>
            </div>

            <div className="rounded-2xl border border-border bg-surface-subtle p-6">
              <FileCheck2 className="h-5 w-5 text-brand-orange" />
              <h3 className="mt-3 text-sm font-bold text-primary">Şeffaf & Faturalı Hizmet</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                İşe başlamadan önce yazılı fiyat paylaşılır; tüm işlemlerimiz garantili ve faturalı
                olarak teslim edilir.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}