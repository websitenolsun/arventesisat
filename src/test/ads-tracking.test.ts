import { afterEach, describe, expect, it, vi } from "vitest";

import {
  adsHeadScripts,
  classifyContactHref,
  installContactClickTracking,
  isAdsTrackingEnabled,
  sendContactConversion,
} from "@/lib/ads-tracking";
import { CONTACT } from "@/data/arven";

const config = { id: "AW-1234567890", phoneLabel: "telLabel", whatsappLabel: "waLabel" };

describe("classifyContactHref", () => {
  it("recognises the site's phone and WhatsApp links", () => {
    expect(classifyContactHref(CONTACT.phoneHref)).toBe("phone");
    expect(classifyContactHref(CONTACT.whatsappHref)).toBe("whatsapp");
    expect(classifyContactHref(`${CONTACT.whatsappBase}?text=x`)).toBe("whatsapp");
  });

  it("ignores ordinary links", () => {
    expect(classifyContactHref("/hizmetler/su-kacagi-tespiti")).toBeNull();
    expect(classifyContactHref("https://arventesisat.com")).toBeNull();
    expect(classifyContactHref(null)).toBeNull();
  });
});

describe("configuration", () => {
  it("stays off until a valid AW- id is set", () => {
    expect(isAdsTrackingEnabled({ id: "" })).toBe(false);
    expect(isAdsTrackingEnabled({ id: "GTM-ABC123" })).toBe(false);
    expect(isAdsTrackingEnabled({ id: "AW-1234567890" })).toBe(true);
    expect(adsHeadScripts({ id: "" })).toEqual([]);
    expect(adsHeadScripts({ id: "AW-1234567890" })[0]).toMatchObject({
      src: "https://www.googletagmanager.com/gtag/js?id=AW-1234567890",
    });
  });
});

describe("sendContactConversion", () => {
  it("sends the right label for each kind", () => {
    const gtag = vi.fn();
    const win = { gtag, dataLayer: [] as unknown[] } as unknown as Window;
    expect(sendContactConversion("phone", win, config)).toBe(true);
    expect(sendContactConversion("whatsapp", win, config)).toBe(true);
    expect(gtag).toHaveBeenNthCalledWith(1, "event", "conversion", {
      send_to: "AW-1234567890/telLabel",
      transport_type: "beacon",
    });
    expect(gtag).toHaveBeenNthCalledWith(2, "event", "conversion", {
      send_to: "AW-1234567890/waLabel",
      transport_type: "beacon",
    });
  });

  it("does nothing in Google Ads while unconfigured but still records the event", () => {
    const gtag = vi.fn();
    const win = { gtag, dataLayer: [] as unknown[] } as unknown as Window & {
      dataLayer: unknown[];
    };
    expect(sendContactConversion("phone", win, { id: "", phoneLabel: "", whatsappLabel: "" })).toBe(
      false,
    );
    expect(gtag).not.toHaveBeenCalled();
    expect(win.dataLayer).toEqual([{ event: "phone_click" }]);
  });
});

describe("installContactClickTracking", () => {
  afterEach(() => {
    document.body.innerHTML = "";
    delete (window as unknown as { dataLayer?: unknown[] }).dataLayer;
  });

  it("records clicks on tel: and wa.me links, including inner elements", () => {
    document.body.innerHTML = `
      <a id="tel" href="${CONTACT.phoneHref}"><span id="inner">Ara</span></a>
      <a id="wa" href="${CONTACT.whatsappHref}">WhatsApp</a>
      <a id="other" href="/iletisim">İletişim</a>`;
    const remove = installContactClickTracking(document);
    const click = (id: string) =>
      document
        .getElementById(id)!
        .dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    // jsdom cannot open tel: or wa.me, so stop the navigation after the capture listener ran.
    document.addEventListener("click", (e) => e.preventDefault());
    click("inner");
    click("wa");
    click("other");
    remove();
    click("tel");
    expect((window as unknown as { dataLayer: unknown[] }).dataLayer).toEqual([
      { event: "phone_click" },
      { event: "whatsapp_click" },
    ]);
  });
});
