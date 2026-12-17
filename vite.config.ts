
// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// nitro'nun tip tanımında "wrangler" alanı eksik ama nitro bunu destekliyor;
// bu yüzden ayrı bir değişkende tanımlanıyor.
const cloudflareConfig = {
  deployConfig: true,
  wrangler: { assets: { html_handling: "drop-trailing-slash" } },
};

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    // Her sayfa build sırasında statik HTML olarak üretilir; Cloudflare bunları
    // Worker'ı çalıştırmadan (ücretsiz ve limitsiz statik dosya olarak) sunar.
    prerender: { enabled: true, crawlLinks: true },
  },
  nitro: {
    // /hizmetler/su-kacagi-tespiti adresi 307 yönlendirmesi olmadan doğrudan açılsın.
    cloudflare: cloudflareConfig,
  },
});
