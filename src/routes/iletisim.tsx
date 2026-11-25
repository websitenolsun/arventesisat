import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT, SERVICES } from "@/data/arven";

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
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const [service, setService] = useState(SERVICES[0]?.shortTitle ?? "Su Kaçağı Tespiti");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !district.trim()) {
      setError("Lütfen adınızı ve ilçenizi yazın.");
      return;
    }
    setError("");
    const text = `Merhaba, adım ${name.trim()}. İlçe: ${district.trim()}. Hizmet: ${service}.${note.trim() ? ` Not: ${note.trim()}` : ""}`;
    window.open(`${CONTACT.whatsappBase}?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <>
      <section className="bg-primary py-14 text-primary-foreground sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-brand-orange uppercase">
            7/24 ULAŞILABİLİR SERVİS
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">İletişim</h1>
          <p className="mt-4 max-w-2xl text-base text-primary-foreground/85">
            Acil su kaçağı, tıkanıklık veya planlı tesisat işleriniz için 7/24 doğrudan arayabilir
            veya WhatsApp üzerinden hızlı servis talebi oluşturabilirsiniz.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface-subtle p-6">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-brand-orange" />
                <div>
                  <h2 className="text-sm font-bold text-primary">Telefon (7/24)</h2>
                  <a href={CONTACT.phoneHref} className="mt-1 block text-lg font-extrabold text-foreground hover:text-primary">
                    {CONTACT.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface-subtle p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-brand-orange" />
                <div>
                  <h2 className="text-sm font-bold text-primary">Servis Merkezi & Kapsam</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {CONTACT.hub} çıkışlı — Avrupa ve Anadolu Yakası 39 ilçenin tamamında yerinde servis.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface-subtle p-6">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-brand-orange" />
                <div>
                  <h2 className="text-sm font-bold text-primary">Çalışma Saatleri</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Hafta içi ve hafta sonu 24 saat acil servis hattı aktiftir.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-card p-6 shadow-xs sm:p-8"
            >
              <h2 className="text-xl font-bold text-primary">WhatsApp ile Hızlı Servis Talebi</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Bilgilerinizi doldurun, hazır mesajla doğrudan WhatsApp hattımıza bağlanın.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-foreground">
                    Adınız Soyadınız *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Örn. Ahmet Yılmaz"
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                <div>
                  <label htmlFor="district" className="block text-xs font-semibold text-foreground">
                    İlçe / Semt *
                  </label>
                  <input
                    id="district"
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder="Örn. Kağıthane, Beşiktaş"
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="service" className="block text-xs font-semibold text-foreground">
                  Hizmet Türü
                </label>
                <select
                  id="service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.shortTitle}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mt-4">
                <label htmlFor="note" className="block text-xs font-semibold text-foreground">
                  Kısa Açıklama (Opsiyonel)
                </label>
                <textarea
                  id="note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Sorunu kısaca tarif edebilirsiniz..."
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>

              {error && <p className="mt-3 text-xs font-medium text-destructive">{error}</p>}
              {sent && (
                <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-whatsapp">
                  <CheckCircle2 className="h-4 w-4" />
                  WhatsApp penceresi hazırlandı.
                </p>
              )}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-semibold text-whatsapp-foreground transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp'tan Talebi Gönder
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}