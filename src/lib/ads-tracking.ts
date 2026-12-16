/**
 * Google etiketi ve Google Ads dönüşüm izleme (telefon ve WhatsApp tıklamaları).
 *
 * Doldurulacak alanlar:
 *   - tagId:         Google Ads'in verdiği Google etiketi kimliği ("GTM-…", "GT-…", "G-…" ya da "AW-…").
 *                    Google'ın "Manuel olarak yükleme" ekranındaki kod parçası bununla aynıdır.
 *   - id:            Dönüşüm Kimliği, "AW-1234567890" biçiminde (dönüşüm işleminin etiket ekranında
 *                    send_to: 'AW-…/…' içindeki "/" işaretinden önceki kısım)
 *   - phoneLabel:    "Sitede Telefon Tıklaması" dönüşümünün etiketi ("/" işaretinden sonraki kısım)
 *   - whatsappLabel: "WhatsApp Tıklaması" dönüşümünün etiketi
 *
 * tagId doluysa Google'ın verdiği etiket her sayfanın <head> bölümüne eklenir (Google Ads'in
 * "etiket algılandı" kontrolü bunu arar). id ve etiketler de doluysa sitedeki her `tel:`
 * bağlantısına tıklama "phoneLabel", her `wa.me` / WhatsApp bağlantısına tıklama "whatsappLabel"
 * dönüşümünü gönderir. Bağlantılar tek tek etiketlenmez; yeni eklenen butonlar da otomatik sayılır.
 *
 * Reklamdan gelen aramalar (arama öğesi) Google Ads'in kendisinde sayılır, kod gerektirmez.
 */
export const GOOGLE_ADS = {
  tagId: "GTM-W7ZFT72P",
  id: "AW-18618723464",
  phoneLabel: "mGmECMjhgs4dEIjZjK5F",
  whatsappLabel: "oD5DCJHsgs4dEIjZjK5F",
} as const;

export type ContactClickKind = "phone" | "whatsapp";
type AdsConfig = { tagId: string; id: string; phoneLabel: string; whatsappLabel: string };

const TAG_ID_PATTERN = /^(GTM|GT|G|AW)-[A-Z0-9]{4,}$/;
const ADS_ID_PATTERN = /^AW-\d{6,}$/;

export function isGoogleTagEnabled(config: { tagId: string } = GOOGLE_ADS): boolean {
  return TAG_ID_PATTERN.test(config.tagId.trim());
}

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

/**
 * Kök rotanın head() fonksiyonuna eklenecek Google etiketleri.
 * - tagId bir GTM-… kapsayıcısıysa Google'ın verdiği kod parçasının aynısı (gtm.js) eklenir.
 * - Google Ads dönüşüm kimliği (AW-…) doluysa gtag.js bu kimlikle yüklenir ve
 *   gtag('config', 'AW-…') çağrılır; dönüşüm olayları bu hedefe gider.
 * İkisi de boşsa boş liste döner ve sayfaya hiçbir Google kodu eklenmez.
 */
export function adsHeadScripts(config: AdsConfig = GOOGLE_ADS) {
  const tagId = isGoogleTagEnabled(config) ? config.tagId.trim() : "";
  const adsId = isAdsTrackingEnabled(config) ? config.id.trim() : "";
  if (!tagId && !adsId) return [];

  const scripts: Array<{ src: string; async: true } | { children: string }> = [];
  if (tagId.startsWith("GTM-")) {
    scripts.push({ src: `https://www.googletagmanager.com/gtm.js?id=${tagId}`, async: true });
  }
  const gtagIds = [tagId && !tagId.startsWith("GTM-") ? tagId : "", adsId].filter(
    (id, index, all) => id && all.indexOf(id) === index,
  );
  if (gtagIds[0]) {
    scripts.push({ src: `https://www.googletagmanager.com/gtag/js?id=${gtagIds[0]}`, async: true });
  }
  const init = [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "gtag('js', new Date());",
    ...gtagIds.map((id) => `gtag('config', '${id}');`),
  ];
  scripts.push({ children: init.join("\n") });
  return scripts;
}

type Gtag = (...args: unknown[]) => void;
type TrackingWindow = Window & { gtag?: Gtag; dataLayer?: unknown[] };

/** Tek bir tıklama için Google Ads dönüşümünü ve dataLayer olayını gönderir. */
export function sendContactConversion(
  kind: ContactClickKind,
  win: TrackingWindow = window as TrackingWindow,
  config: AdsConfig = GOOGLE_ADS,
): boolean {
  // Etiket yöneticisinde de kullanılabilsin diye olay her durumda dataLayer'a yazılır.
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
