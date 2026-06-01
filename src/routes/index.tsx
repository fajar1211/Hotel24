import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { PageShell } from "@/components/PageShell";
import heroUrban from "@/assets/hero-urban.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Urban Chamber Hotel — Hotel Bisnis Modern di Pusat Kota Singkawang" },
      { name: "description", content: "Hotel bisnis modern untuk traveller kota di Singkawang. Kamar praktis, co-working space, dan akses strategis ke pusat kota dan bandara." },
      { property: "og:title", content: "Urban Chamber Hotel — Singkawang" },
      { property: "og:description", content: "Hotel bisnis modern untuk traveller kota di Singkawang." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function useCounter(target: number, duration = 1600) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let started = false;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / duration);
            setV(Math.floor(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [target, duration]);
  return { v, ref };
}

function Stat({ value, label, suffix = "" }: { value: number; label: string; suffix?: string }) {
  const { v, ref } = useCounter(value);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-5xl md:text-6xl font-bold text-primary tabular-nums">
        {v.toLocaleString("id-ID")}<span className="text-coral">{suffix}</span>
      </div>
      <div className="mt-2 text-sm uppercase tracking-wider text-muted-foreground">{label}</div>
    </div>
  );
}

function Index() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative h-[92vh] min-h-[600px] overflow-hidden urban-hero-blur">
        <img
          src={heroUrban}
          alt="Pemandangan jalan kota saat blue hour dengan pintu masuk hotel bercahaya hangat"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* car lights */}
        <div className="absolute inset-x-0 bottom-[18%] z-10">
          <div className="car-light" style={{ width: "40%", top: 0, animationDelay: "0s" }} />
          <div className="car-light" style={{ width: "30%", top: 14, animationDelay: "1.4s", animationDuration: "3.2s" }} />
          <div className="car-light" style={{ width: "50%", top: 28, animationDelay: "2.6s", animationDuration: "5s" }} />
        </div>
        <div className="relative z-20 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-6">
            <p className="text-coral font-semibold uppercase tracking-[0.3em] text-xs fade-up">Singkawang · Eksekutif</p>
            <h1 className="mt-4 font-display text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] max-w-4xl fade-up" style={{ animationDelay: ".1s" }}>
              Hotel bisnis modern<br />di jantung kota.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/85 fade-up" style={{ animationDelay: ".2s" }}>
              Kamar praktis, co-working space, dan akses strategis ke pusat kota
              dan Bandara Singkawang. Dirancang untuk traveller kota yang dinamis.
            </p>
            <div className="mt-10 flex flex-wrap gap-4 fade-up" style={{ animationDelay: ".3s" }}>
              <Link to="/kamar" className="ripple-btn inline-flex items-center rounded-md bg-coral px-7 py-3.5 font-semibold text-coral-foreground hover:opacity-90 transition">
                Lihat Kamar →
              </Link>
              <Link to="/lokasi" className="inline-flex items-center rounded-md border border-white/30 bg-white/5 backdrop-blur px-7 py-3.5 font-semibold text-white hover:bg-white/10 transition">
                Lihat Lokasi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid md:grid-cols-2 gap-12 items-end mb-16">
            <div>
              <p className="text-coral font-semibold uppercase tracking-[0.3em] text-xs">Mengapa Urban Chamber</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold text-primary">
                Dibuat untuk ritme kota yang tidak berhenti.
              </h2>
            </div>
            <p className="text-muted-foreground text-lg">
              Lokasi strategis, jaringan internet kelas eksekutif, dan ruang kerja
              yang siap pakai 24/7. Tidur nyenyak, kerja produktif, langsung beraksi.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-y border-border py-14">
            <Stat value={120} label="Kamar Eksekutif" suffix="+" />
            <Stat value={48000} label="Tamu Per Tahun" suffix="+" />
            <Stat value={12} label="Tahun Pengalaman" />
            <Stat value={98} label="Kepuasan Tamu" suffix="%" />
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {[
              { t: "Lokasi Strategis", d: "5 menit ke Grand Mall, 20 menit ke Bandara." },
              { t: "Co-working Ready", d: "Workstation 24/7 dengan kopi tanpa batas." },
              { t: "Praktis & Cepat", d: "Self check-in, smart room, layanan responsif." },
            ].map((c) => (
              <div key={c.t} className="group relative rounded-lg bg-secondary p-8 hover:bg-primary hover:text-primary-foreground transition-colors duration-500">
                <div className="h-1 w-10 bg-coral mb-5" />
                <h3 className="font-display text-xl font-bold">{c.t}</h3>
                <p className="mt-2 text-sm opacity-80">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="relative overflow-hidden bg-[color:var(--slate-deep)] text-primary-foreground">
        <div className="skyline-strip absolute inset-x-0 bottom-0 h-[120px] opacity-30" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold">Siap untuk menginap?</h2>
            <p className="mt-2 text-primary-foreground/70">Pesan langsung tanpa biaya tambahan.</p>
          </div>
          <Link to="/kamar" className="ripple-btn inline-flex items-center rounded-md bg-coral px-8 py-4 font-semibold text-coral-foreground hover:opacity-90">
            Lihat Kamar Tersedia →
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
