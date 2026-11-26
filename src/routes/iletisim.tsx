import { createFileRoute } from "@tanstack/react-router";
import { Clock, FileCheck2, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "@/data/arven";
import { Button } from "@/components/ui/button";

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
      <section className="border-b border-header-border bg-page-heading-glass py-10 text-page-heading-foreground backdrop-blur-xl sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <span className="mb-5 block h-1 w-10 rounded-full bg-brand-orange" aria-hidden="true" />
          <h1 className="text-4xl font-semibold leading-tight tracking-normal sm:text-5xl">İletişim</h1>
        </div>
      </section>

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
            <div className="flex flex-col justify-between border-b border-border pb-10 md:border-r md:border-b-0 md:pr-12 md:pb-0">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-orange/15 text-brand-orange">
                  <Phone className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  7/24 ACİL TELEFON HATTI
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-normal text-primary sm:text-3xl">
                  {CONTACT.phoneDisplay}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Su kaçağı ve tıkanıklık için doğrudan ustamızla görüşün.
                </p>
              </div>
              <div className="mt-8">
                <Button asChild className="h-12 w-full rounded-full bg-brand-orange px-6 font-semibold text-brand-orange-foreground hover:bg-brand-orange/90 sm:w-auto">
                <a
                  href={CONTACT.phoneHref}
                >
                  <Phone className="h-4 w-4" />
                  Hemen Ara
                </a>
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-whatsapp/15 text-whatsapp">
                  <MessageCircle className="h-6 w-6" />
                </span>
                <p className="mt-5 text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                  HIZLI WHATSAPP DESTEK
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-normal text-primary sm:text-3xl">
                  WhatsApp'tan Yazın
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Fotoğraf ve konum paylaşın; işlem ve ön fiyat bilgisini netleştirelim.
                </p>
              </div>
              <div className="mt-8">
                <Button asChild className="h-12 w-full rounded-full bg-whatsapp px-6 font-semibold text-whatsapp-foreground hover:bg-whatsapp/90 sm:w-auto">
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
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-border pt-8 md:grid-cols-3">
            <div>
              <MapPin className="h-5 w-5 text-brand-orange" />
              <h3 className="mt-3 text-sm font-bold text-primary">Servis Merkezi & Kapsam</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {CONTACT.hub} çıkışlı — Avrupa ve Anadolu Yakası 39 ilçenin tamamında yerinde servis.
              </p>
            </div>

            <div>
              <Clock className="h-5 w-5 text-brand-orange" />
              <h3 className="mt-3 text-sm font-bold text-primary">Çalışma Saatleri</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Hafta içi ve hafta sonu 7/24 acil servis hattı aktiftir. Planlı işler için aynı gün
                randevu oluşturulur.
              </p>
            </div>

            <div>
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