import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { CONTACT, SERVICES } from "@/data/arven";

export const Route = createFileRoute("/hizmetler/$slug")({
  loader: ({ params }) => {
    const service = SERVICES.find((item) => item.slug === params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} | Arven Tesisat` : "Hizmet | Arven Tesisat" },
      {
        name: "description",
        content: loaderData?.summary ?? "Arven Tesisat profesyonel tesisat hizmetleri.",
      },
      { property: "og:title", content: loaderData ? `${loaderData.title} | Arven Tesisat` : "Arven Tesisat" },
      { property: "og:description", content: loaderData?.summary ?? "İstanbul 7/24 tesisat servisi." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-primary">Hizmet bulunamadı</h1>
      <Link to="/hizmetler" className="mt-4 inline-block text-sm font-semibold text-brand-orange underline">
        Tüm hizmetlere dön
      </Link>
    </div>
  ),
  component: HizmetDetay,
});

function HizmetDetay() {
  const service = Route.useLoaderData();
  const others = SERVICES.filter((item) => item.slug !== service.slug).slice(0, 3);

  return (
    <article className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          to="/hizmetler"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" />
          Tüm Hizmetler
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="text-3xl font-extrabold tracking-tight text-primary sm:text-4xl">
              {service.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-foreground/85">{service.details}</p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border">
              <img src={service.image} alt={service.title} className="h-72 w-full object-cover sm:h-96" />
            </div>

            <h2 className="mt-10 text-xl font-bold text-primary">Nasıl Çalışıyoruz?</h2>
            <ol className="mt-4 space-y-3">
              {service.steps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl border border-border bg-surface-subtle p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                    {index + 1}
                  </span>
                  <span className="text-sm font-medium text-foreground">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-5">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-bold text-primary">Hizmet Kapsamı</h2>
                <ul className="mt-4 space-y-2.5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-orange" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-2.5 border-t border-border pt-5">
                  <a
                    href={CONTACT.phoneHref}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-orange px-5 py-3 text-sm font-semibold text-brand-orange-foreground"
                  >
                    <Phone className="h-4 w-4" />
                    Hemen Ara — {CONTACT.phoneDisplay}
                  </a>
                  <a
                    href={`${CONTACT.whatsappBase}?text=${encodeURIComponent(`Merhaba, ${service.title} hakkında bilgi almak istiyorum.`)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-5 py-3 text-sm font-semibold text-whatsapp-foreground"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp'tan Bilgi Al
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-border bg-surface-subtle p-6">
                <h3 className="text-sm font-bold text-primary">Diğer Hizmetler</h3>
                <ul className="mt-3 space-y-2">
                  {others.map((item) => (
                    <li key={item.id}>
                      <Link
                        to="/hizmetler/$slug"
                        params={{ slug: item.slug }}
                        className="text-sm text-muted-foreground hover:text-primary"
                      >
                        → {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}