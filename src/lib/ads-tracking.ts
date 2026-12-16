/**
 * Google Ads dönüşüm izleme (telefon ve WhatsApp tıklamaları).
 *
 * Google Ads'te dönüşüm işlemleri oluşturulunca aşağıdaki üç değer doldurulur:
 *   - id:            Dönüşüm Kimliği, "AW-1234567890" biçiminde
 *   - phoneLabel:    "Sitede Telefon Tıklaması" dönüşümünün etiketi
 *   - whatsappLabel: "WhatsApp Tıklaması" dönüşümünün etiketi
 *
 * `id` boş ya da hatalı olduğu sürece hiçbir Google kodu yüklenmez ve site
 * bugünkü gibi çalışır. Kimlik girilince:
 *   1. gtag.js her sayfanın <head> bölümüne eklenir (reklamdan gelen ziyaretçinin
 *      tıklama kimliği saklanır; GTM'deki "Dönüşüm Bağlayıcı"nın karşılığı).
 *   2. Sitedeki herhangi bir `tel:` bağlantısına tıklama "phoneLabel",
 *      `wa.me` / WhatsApp bağlantısına tıklama "whatsappLabel" dönüşümünü gönderir.
 *      Bağlantılar tek tek etiketlenmez; yeni eklenen butonlar da otomatik sayılır.
 *
 * Reklamdan gelen aramalar (arama öğesi) Google Ads'in kendisinde sayılır, kod gerektirmez.
 */
export const GOOGLE_ADS = {
  id: "",
  phoneLabel: "",
  whatsappLabel: "",
} as const;

export type ContactClickKind = "phone" | "whatsapp";

const ADS_ID_PATTERN = /^AW-\d{6,}$/;

export function isAdsTrackingEnabled(config: { id: string } = GOOGLE_ADS): boolean {
  return ADS_ID_PATTERN.test(config.id.trim());
}

/** Bir bağlantı adresinin telefon mu WhatsApp mı olduğunu söyler; ikisi de değilse null. */
export function classifyContactHref(href: string | null | undefined): ContactClickKind | null {
  if (!href) return null;
  const value = href.trim().toLowerCase();
  if (value.startsWith("tel:")) return "phone";
  if (
    value.includes("wa.me/") ||
    value.includes("api.whatsapp.com/") ||
    value.includes("web.whatsapp.com/") ||
    value.startsWith("whatsapp:")
  ) {
    return "whatsapp";
  }
  return null;
}

/** Kök rotanın head() fonksiyonuna eklenecek gtag.js etiketleri. Kimlik yoksa boş liste. */
export function adsHeadScripts(config: { id: string } = GOOGLE_ADS) {
  if (!isAdsTrackingEnabled(config)) return [];
  const id = config.id.trim();
  return [
    { src: `https://www.googletagmanager.com/gtag/js?id=${id}`, async: true },
    {
      children: [
        "window.dataLayer = window.dataLayer || [];",
        "function gtag(){dataLayer.push(arguments);}",
        "gtag('js', new Date());",
        `gtag('config', '${id}');`,
      ].join("\n"),
    },
  ];
}

type Gtag = (...args: unknown[]) => void;
type TrackingWindow = Window & { gtag?: Gtag; dataLayer?: unknown[] };

/** Tek bir tıklama için Google Ads dönüşümünü ve dataLayer olayını gönderir. */
export function sendContactConversion(
  kind: ContactClickKind,
  win: TrackingWindow = window as TrackingWindow,
  config: { id: string; phoneLabel: string; whatsappLabel: string } = GOOGLE_ADS,
): boolean {
  // GTM / GA4 eklenirse kullanılabilsin diye olay her durumda dataLayer'a yazılır.
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({ event: kind === "phone" ? "phone_click" : "whatsapp_click" });

  if (!isAdsTrackingEnabled(config) || typeof win.gtag !== "function") return false;
  const label = (kind === "phone" ? config.phoneLabel : config.whatsappLabel).trim();
  if (!label) return false;

  win.gtag("event", "conversion", {
    send_to: `${config.id.trim()}/${label}`,
    transport_type: "beacon",
  });
  return true;
}

/**
 * Belge düzeyinde tek bir tıklama dinleyicisi kurar ve kaldırma fonksiyonunu döndürür.
 * Yakalama aşamasında dinlenir; böylece bağlantı yeni sekme açsa ya da arama uygulamasını
 * başlatsa da dönüşüm önce gönderilir.
 */
export function installContactClickTracking(doc: Document = document): () => void {
  const handler = (event: Event) => {
    const target = event.target as Element | null;
    const anchor = target?.closest?.("a[href]");
    if (!anchor) return;
    const kind = classifyContactHref(anchor.getAttribute("href"));
    if (kind) sendContactConversion(kind);
  };
  doc.addEventListener("click", handler, true);
  return () => doc.removeEventListener("click", handler, true);
}
