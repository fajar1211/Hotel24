import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { Breadcrumb } from "@/components/Breadcrumb";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import g4 from "@/assets/gallery-4.jpg";
import r1 from "@/assets/room-1.jpg";
import r2 from "@/assets/room-2.jpg";
import r3 from "@/assets/room-3.jpg";

export const Route = createFileRoute("/galeri")({
  head: () => ({
    meta: [
      { title: "Galeri Urban — Urban Chamber Hotel" },
      { name: "description", content: "Galeri interior, fasilitas, dan suasana kota dari Urban Chamber Hotel Singkawang." },
      { property: "og:title", content: "Galeri — Urban Chamber Hotel" },
      { property: "og:description", content: "Galeri interior, fasilitas, dan suasana kota." },
      { property: "og:url", content: "/galeri" },
    ],
    links: [{ rel: "canonical", href: "/galeri" }],
  }),
  component: GalleryPage,
});

type Cat = "all" | "kamar" | "interior" | "fasilitas";
const PHOTOS: { src: string; cat: Cat; alt: string }[] = [
  { src: g1, cat: "interior", alt: "Lobi hotel dengan lampu kristal" },
  { src: r1, cat: "kamar", alt: "Kamar dengan view senja" },
  { src: g3, cat: "fasilitas", alt: "Gym dengan view kota" },
  { src: r2, cat: "kamar", alt: "Kamar deluxe dengan king bed" },
  { src: g2, cat: "fasilitas", alt: "Restoran rooftop malam hari" },
  { src: g4, cat: "fasilitas", alt: "Co-working lounge" },
  { src: r3, cat: "kamar", alt: "Executive suite dengan workspace" },
  { src: g1, cat: "interior", alt: "Detail lobi marmer" },
];

function GalleryPage() {
  const [cat, setCat] = useState<Cat>("all");
  const [open, setOpen] = useState<number | null>(null);
  const filtered = useMemo(() => PHOTOS.filter((p) => cat === "all" || p.cat === cat), [cat]);

  return (
    <PageShell>
      <Breadcrumb current="Galeri" />
      <section className="relative mx-auto max-w-7xl px-6 pb-20">
        {/* bokeh background */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
          <div className="bokeh" style={{ background: "var(--coral)", width: 80, height: 80, top: "10%", left: "8%", animationDelay: "0s" }} />
          <div className="bokeh" style={{ background: "var(--primary)", width: 120, height: 120, top: "30%", right: "10%", animationDelay: "0.6s" }} />
          <div className="bokeh" style={{ background: "var(--coral)", width: 60, height: 60, bottom: "20%", left: "30%", animationDelay: "1.2s" }} />
          <div className="bokeh" style={{ background: "var(--primary)", width: 100, height: 100, bottom: "10%", right: "20%", animationDelay: "1.8s" }} />
        </div>

        <header className="mb-10 max-w-2xl">
          <p className="text-coral font-semibold uppercase tracking-[0.3em] text-xs">Galeri Urban</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold text-primary">Lihat lebih dekat.</h1>
          <p className="mt-4 text-muted-foreground">Interior, fasilitas, dan suasana kota di Urban Chamber.</p>
        </header>

        <div className="mb-8 flex flex-wrap gap-2">
          {(["all", "kamar", "interior", "fasilitas"] as const).map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition uppercase tracking-wider ${
                cat === c ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground hover:bg-secondary/70"
              }`}
            >
              {c === "all" ? "Semua" : c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((p, i) => (
            <button
              key={`${p.src}-${i}`}
              onClick={() => setOpen(i)}
              className="group relative overflow-hidden rounded-lg aspect-square bg-secondary"
            >
              <img src={p.src} alt={p.alt} loading="lazy" width={1280} height={1280}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/70 to-transparent opacity-0 group-hover:opacity-100 transition flex items-end p-4">
                <span className="text-xs text-white uppercase tracking-wider">{p.cat}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Lightbox */}
        {open !== null && filtered[open] && (
          <div
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-50 bg-[color:var(--slate-deep)]/95 backdrop-blur flex items-center justify-center p-6 animate-in fade-in"
          >
            <button
              onClick={(e) => { e.stopPropagation(); setOpen(null); }}
              className="absolute top-6 right-6 text-white text-3xl hover:text-coral"
              aria-label="Tutup"
            >×</button>
            <img
              src={filtered[open].src}
              alt={filtered[open].alt}
              className="max-h-[85vh] max-w-full rounded-lg shadow-2xl fade-up"
            />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
              {filtered.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => { e.stopPropagation(); setOpen(i); }}
                  className={`h-2 rounded-full transition-all ${
                    i === open ? "w-8 bg-coral" : "w-2 bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Foto ${i + 1}`}
                />
              ))}
            </div>
          </div>
        )}
      </section>
    </PageShell>
  );
}
