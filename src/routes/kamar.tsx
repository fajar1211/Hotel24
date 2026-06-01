import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { Breadcrumb } from "@/components/Breadcrumb";
import room1 from "@/assets/room-1.jpg";
import room2 from "@/assets/room-2.jpg";
import room3 from "@/assets/room-3.jpg";

export const Route = createFileRoute("/kamar")({
  head: () => ({
    meta: [
      { title: "Kamar — Urban Chamber Hotel" },
      { name: "description", content: "Pilihan kamar eksekutif dengan filter harga interaktif dan ketersediaan real-time di Urban Chamber Hotel Singkawang." },
      { property: "og:title", content: "Kamar — Urban Chamber Hotel" },
      { property: "og:description", content: "Pilihan kamar eksekutif dengan filter harga interaktif." },
      { property: "og:url", content: "/kamar" },
    ],
    links: [{ rel: "canonical", href: "/kamar" }],
  }),
  component: RoomsPage,
});

type Room = {
  id: string;
  name: string;
  price: number;
  bed: "single" | "double" | "king";
  img: string;
  desc: string;
};

const ROOMS: Room[] = [
  { id: "1", name: "Urban Compact", price: 480000, bed: "single", img: room1, desc: "Kamar praktis untuk solo traveller bisnis." },
  { id: "2", name: "City Double", price: 720000, bed: "double", img: room2, desc: "Double bed dengan view kota dan workstation." },
  { id: "3", name: "Executive Suite", price: 1280000, bed: "king", img: room3, desc: "Suite dengan ruang co-working pribadi." },
  { id: "4", name: "Skyline Deluxe", price: 980000, bed: "king", img: room2, desc: "Panorama skyline kota, king bed premium." },
  { id: "5", name: "Business King", price: 850000, bed: "king", img: room1, desc: "Kamar luas dengan meja kerja ergonomis." },
  { id: "6", name: "Twin Workspace", price: 690000, bed: "double", img: room3, desc: "Dua single bed dengan area kerja bersama." },
];

const fmt = (n: number) => n.toLocaleString("id-ID");

function RoomsPage() {
  const [max, setMax] = useState(1500000);
  const [bed, setBed] = useState<"all" | Room["bed"]>("all");

  const filtered = useMemo(
    () => ROOMS.filter((r) => r.price <= max && (bed === "all" || r.bed === bed)),
    [max, bed],
  );

  return (
    <PageShell>
      <Breadcrumb current="Kamar" />
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <header className="mb-10">
          <p className="text-coral font-semibold uppercase tracking-[0.3em] text-xs">Pilihan Eksekutif</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold text-primary">Kamar.</h1>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Setiap kamar dirancang untuk produktivitas dan istirahat berkualitas.
            Pilih sesuai kebutuhan perjalanan bisnis Anda.
          </p>
        </header>

        <div className="grid lg:grid-cols-[280px_1fr] gap-10">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 self-start space-y-8 rounded-lg bg-secondary p-6">
            <div>
              <h3 className="font-display font-bold mb-3 text-primary">Harga Maksimal</h3>
              <input
                type="range" min={400000} max={1500000} step={50000}
                value={max} onChange={(e) => setMax(Number(e.target.value))}
                className="w-full accent-[color:var(--coral)]"
              />
              <div className="mt-2 flex justify-between text-sm font-medium text-foreground">
                <span>Rp {fmt(400000)}</span>
                <span className="text-coral">Rp {fmt(max)}</span>
              </div>
            </div>
            <div>
              <h3 className="font-display font-bold mb-3 text-primary">Tipe Kasur</h3>
              <div className="space-y-2">
                {(["all", "single", "double", "king"] as const).map((b) => (
                  <label key={b} className="flex items-center gap-3 cursor-pointer text-sm">
                    <input type="radio" name="bed" checked={bed === b} onChange={() => setBed(b)} className="accent-[color:var(--coral)]" />
                    <span className="capitalize">{b === "all" ? "Semua" : b}</span>
                  </label>
                ))}
              </div>
            </div>
            <p className="text-xs text-muted-foreground">{filtered.length} kamar tersedia</p>
          </aside>

          {/* Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {filtered.map((r) => (
              <article key={r.id} className="group overflow-hidden rounded-lg bg-card border border-border hover:shadow-xl transition-shadow">
                <div className="relative overflow-hidden aspect-[4/3]">
                  <img src={r.img} alt={r.name} loading="lazy" width={1280} height={896}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium">
                    <span className="h-2 w-2 rounded-full bg-emerald-500 pulse-dot" />
                    Available
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display font-bold text-lg text-primary">{r.name}</h3>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">{r.bed} bed</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{r.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <div className="font-display text-2xl font-bold text-foreground">Rp {fmt(r.price)}</div>
                      <div className="text-xs text-muted-foreground">/ malam</div>
                    </div>
                    <button className="ripple-btn rounded-md bg-coral px-4 py-2.5 text-sm font-semibold text-coral-foreground hover:opacity-90">
                      Pesan Sekarang
                    </button>
                  </div>
                </div>
              </article>
            ))}
            {filtered.length === 0 && (
              <p className="col-span-full text-center text-muted-foreground py-12">Tidak ada kamar sesuai filter.</p>
            )}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
