import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import { WORK_PROJECTS, type WorkProject } from "@/data/arven";

const CATEGORIES = [
  "Tümü",
  "Isıtma & Kaskad",
  "Yerden Isıtma",
  "Mekanik Tesisat",
  "Kaçak & Banyo",
] as const;

export function WorkGallery() {
  const [activeCategory, setActiveCategory] = useState<string>("Tümü");
  const [selected, setSelected] = useState<WorkProject | null>(null);

  const filtered =
    activeCategory === "Tümü"
      ? WORK_PROJECTS
      : WORK_PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section id="referanslar" className="bg-surface-subtle py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
            SAHADAN GERÇEK UYGULAMALAR
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-primary sm:text-4xl">
            Referans Çalışmalarımız
          </h2>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={
                  isActive
                    ? "rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors"
                    : "rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
                }
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelected(project)}
              className="group relative overflow-hidden rounded-xl border border-border bg-card text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center rounded-full bg-background/90 text-primary opacity-0 shadow-sm transition-opacity duration-300 group-hover:opacity-100">
                  <ZoomIn className="h-4 w-4" />
                </span>
              </div>
              <div className="p-3.5">
                <span className="text-[11px] font-semibold tracking-wide text-brand-orange uppercase">
                  {project.category}
                </span>
                <h3 className="mt-1 text-sm font-semibold leading-snug text-foreground">
                  {project.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-card shadow-2xl"
          >
            <button
              type="button"
              aria-label="Kapat"
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/90 text-foreground shadow-md transition-colors hover:bg-background"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[75vh] w-full object-cover"
            />
            <div className="flex items-center justify-between gap-4 p-4 sm:px-6">
              <div>
                <p className="text-xs font-semibold tracking-wide text-brand-orange uppercase">
                  {selected.category}
                </p>
                <h3 className="text-base font-bold text-foreground sm:text-lg">{selected.title}</h3>
              </div>
              <span className="text-xs text-muted-foreground">Arven Tesisat</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}