import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { Breadcrumb } from "@/components/Breadcrumb";
import { MapPin, ShoppingBag, Plane, UtensilsCrossed, Train, TreePine } from "lucide-react";

export const Route = createFileRoute("/lokasi")({
  head: () => ({
    meta: [
      { title: "Lokasi — Urban Chamber Hotel Singkawang" },
      { name: "description", content: "Lokasi strategis di Jl. Diponegoro, Singkawang. Dekat Grand Mall, kuliner, dan Bandara Singkawang." },
      { property: "og:title", content: "Lokasi — Urban Chamber Hotel" },
      { property: "og:description", content: "Lokasi strategis di pusat kota Singkawang." },
      { property: "og:url", content: "/lokasi" },
    ],
    links: [{ rel: "canonical", href: "/lokasi" }],
  }),
  component: LocationPage,
});

const NEARBY = [
  { Icon: ShoppingBag, name: "Grand Mall Singkawang", distance: "1.2 km · 5 min" },
  { Icon: UtensilsCrossed, name: "Pusat Kuliner Diponegoro", distance: "0.5 km · 3 min" },
  { Icon: Train, name: "Terminal Bus Antar Kota", distance: "2.8 km · 8 min" },
  { Icon: Plane, name: "Bandara Singkawang", distance: "12 km · 20 min" },
  { Icon: TreePine, name: "Pantai Pasir Panjang", distance: "15 km · 25 min" },
];

function LocationPage() {
  return (
    <PageShell>
      <Breadcrumb current="Lokasi" />
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <header className="mb-10 max-w-2xl">
          <p className="text-coral font-semibold uppercase tracking-[0.3em] text-xs">Di mana kami</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold text-primary">Lokasi.</h1>
          <p className="mt-4 text-muted-foreground">
            Jl. Diponegoro No. 88, Singkawang Tengah, Kalimantan Barat — di tengah denyut kota.
          </p>
        </header>

        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          {/* Map */}
          <div className="relative overflow-hidden rounded-lg border border-border bg-secondary h-[500px]">
            <iframe
              title="Lokasi Urban Chamber Hotel"
              src="https://www.google.com/maps?q=Singkawang+Kalimantan+Barat&output=embed"
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            {/* Animated pin overlay */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="radar h-12 w-12 rounded-full" />
                <div className="pin-bounce relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-coral text-coral-foreground shadow-2xl">
                  <MapPin className="h-6 w-6" />
                </div>
              </div>
            </div>
          </div>

          {/* Nearby list */}
          <aside className="rounded-lg bg-card border border-border p-6">
            <h2 className="font-display font-bold text-xl text-primary">Tempat Terdekat</h2>
            <ul className="mt-4 space-y-4">
              {NEARBY.map(({ Icon, name, distance }) => (
                <li key={name} className="flex items-start gap-4 group">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary text-primary group-hover:bg-coral group-hover:text-coral-foreground transition">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{name}</div>
                    <div className="text-sm text-muted-foreground">{distance}</div>
                  </div>
                </li>
              ))}
            </ul>
            <a
              href="https://maps.google.com/?q=Singkawang"
              target="_blank" rel="noopener noreferrer"
              className="ripple-btn mt-6 inline-flex w-full items-center justify-center rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
            >
              Buka di Google Maps
            </a>
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
