import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PageShell } from "@/components/PageShell";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Wifi, Dumbbell, UtensilsCrossed, Shirt, Car, Briefcase, Coffee, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/fasilitas")({
  head: () => ({
    meta: [
      { title: "Fasilitas — Urban Chamber Hotel" },
      { name: "description", content: "Free WiFi, gym, restoran, laundry, parkir, dan co-working space. Akses strategis ke landmark kota Singkawang." },
      { property: "og:title", content: "Fasilitas — Urban Chamber Hotel" },
      { property: "og:description", content: "Free WiFi, gym, restoran, laundry, parkir, dan co-working space." },
      { property: "og:url", content: "/fasilitas" },
    ],
    links: [{ rel: "canonical", href: "/fasilitas" }],
  }),
  component: FacilitiesPage,
});

const FACILITIES = [
  { Icon: Wifi, name: "Free WiFi", desc: "Gigabit fiber sampai ke setiap kamar." },
  { Icon: Dumbbell, name: "Gym 24/7", desc: "Peralatan modern dengan city view." },
  { Icon: UtensilsCrossed, name: "Restoran", desc: "All-day dining lokal & internasional." },
  { Icon: Shirt, name: "Laundry", desc: "Express laundry 6 jam selesai." },
  { Icon: Car, name: "Parkir Luas", desc: "Basement 3 lantai, gratis untuk tamu." },
  { Icon: Briefcase, name: "Co-working", desc: "Workstation profesional 24 jam." },
  { Icon: Coffee, name: "Coffee Bar", desc: "Specialty coffee setiap pagi." },
  { Icon: ShieldCheck, name: "Keamanan 24/7", desc: "CCTV & kartu akses lift." },
];

const DISTANCES = [
  { place: "Grand Mall Singkawang", time: "5 menit", pct: 90 },
  { place: "Pusat Kota", time: "3 menit", pct: 95 },
  { place: "Stasiun Bus", time: "8 menit", pct: 80 },
  { place: "Bandara Singkawang", time: "20 menit", pct: 55 },
  { place: "Pantai Pasir Panjang", time: "25 menit", pct: 45 },
];

function FacilitiesPage() {
  const [animate, setAnimate] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setAnimate(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <PageShell>
      <Breadcrumb current="Fasilitas" />
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <header className="mb-12 max-w-2xl">
          <p className="text-coral font-semibold uppercase tracking-[0.3em] text-xs">Apa yang tersedia</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold text-primary">Fasilitas.</h1>
          <p className="mt-4 text-muted-foreground">
            Semua yang dibutuhkan traveller kota — dirancang ringkas, profesional, siap pakai.
          </p>
        </header>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FACILITIES.map(({ Icon, name, desc }) => (
            <div key={name} className="group relative rounded-lg border border-border bg-card p-6 hover:border-coral transition-colors">
              <Icon className="icon-spin h-10 w-10 text-primary group-hover:text-coral" strokeWidth={1.5} />
              <h3 className="mt-5 font-display font-bold text-lg text-primary">{name}</h3>
              <div className="absolute inset-x-0 -bottom-2 mx-auto w-max max-w-[90%] translate-y-2 rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                {desc}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-primary">Jarak dari Hotel</h2>
          <p className="mt-2 text-sm text-muted-foreground">Strategis di pusat kota Singkawang.</p>
          <div className="mt-8 space-y-5">
            {DISTANCES.map((d, i) => (
              <div key={d.place}>
                <div className="flex justify-between text-sm font-medium mb-2">
                  <span className="text-foreground">{d.place}</span>
                  <span className="text-coral">{d.time}</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    key={`${d.place}-${animate}`}
                    className="progress-fill h-full rounded-full bg-gradient-to-r from-primary to-coral"
                    style={{ width: animate ? `${d.pct}%` : "0%", animationDelay: `${i * 0.15}s` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
