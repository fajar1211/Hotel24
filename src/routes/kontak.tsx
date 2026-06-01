import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageShell } from "@/components/PageShell";
import { Breadcrumb } from "@/components/Breadcrumb";
import { MessageCircle, Phone, Mail, MapPin } from "lucide-react";

export const Route = createFileRoute("/kontak")({
  head: () => ({
    meta: [
      { title: "Kontak — Urban Chamber Hotel" },
      { name: "description", content: "Hubungi Urban Chamber Hotel untuk reservasi cepat via WhatsApp, telepon, atau form booking online." },
      { property: "og:title", content: "Kontak — Urban Chamber Hotel" },
      { property: "og:description", content: "Hubungi kami untuk reservasi cepat." },
      { property: "og:url", content: "/kontak" },
    ],
    links: [{ rel: "canonical", href: "/kontak" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <Breadcrumb current="Kontak" />

      <section className="mx-auto max-w-7xl px-6 pb-24">
        <header className="mb-10 max-w-2xl">
          <p className="text-coral font-semibold uppercase tracking-[0.3em] text-xs">Mulai menginap</p>
          <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold text-primary">Kontak & Booking.</h1>
          <p className="mt-4 text-muted-foreground">
            Tim kami siap membantu reservasi Anda 24 jam. Pilih cara paling nyaman.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Form */}
          <div className="rounded-lg bg-card border border-border p-8">
            <h2 className="font-display text-xl font-bold text-primary">Booking Cepat</h2>
            {sent ? (
              <div className="mt-6 rounded-md bg-secondary p-6 text-center fade-up">
                <p className="font-display font-bold text-lg text-primary">Terima kasih!</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Tim kami akan menghubungi Anda dalam 1 jam.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
                className="mt-6 space-y-4"
              >
                <Field label="Nama Lengkap" type="text" name="name" required />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Check-in" type="date" name="in" required />
                  <Field label="Check-out" type="date" name="out" required />
                </div>
                <Field label="Email" type="email" name="email" required />
                <Field label="Nomor WhatsApp" type="tel" name="phone" required />
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Pesan (opsional)</label>
                  <textarea name="note" rows={3} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-coral" />
                </div>
                <button type="submit" className="ripple-btn w-full rounded-md bg-coral px-6 py-3 font-semibold text-coral-foreground hover:opacity-90">
                  Kirim Booking
                </button>
              </form>
            )}
          </div>

          {/* Info */}
          <div className="space-y-6">
            <InfoCard Icon={Phone} title="Telepon" lines={["+62 562 555 0188", "+62 562 555 0189"]} />
            <InfoCard Icon={Mail} title="Email" lines={["stay@urbanchamber.id", "corporate@urbanchamber.id"]} />
            <InfoCard Icon={MapPin} title="Alamat" lines={["Jl. Diponegoro No. 88", "Singkawang Tengah, Kalbar 79123"]} />

            <div className="rounded-lg overflow-hidden border border-border h-64">
              <iframe
                title="Peta lokasi Urban Chamber Hotel"
                src="https://www.google.com/maps?q=Singkawang+Kalimantan+Barat&output=embed"
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Floating booking bar */}
      <div className="booking-bar fixed bottom-0 inset-x-0 z-40 bg-[color:var(--slate-deep)] text-primary-foreground shadow-2xl">
        <div className="mx-auto max-w-7xl px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="font-display font-bold text-sm">Booking 24 Jam</div>
            <div className="text-xs text-primary-foreground/70">Respon dalam 5 menit via WhatsApp</div>
          </div>
          <a
            href="https://wa.me/6256255500188"
            target="_blank" rel="noopener noreferrer"
            className="ripple-btn inline-flex items-center gap-2 rounded-md bg-coral px-5 py-2.5 text-sm font-semibold text-coral-foreground hover:opacity-90"
          >
            <MessageCircle className="h-4 w-4" /> WhatsApp Sekarang
          </a>
        </div>
      </div>

      {/* WA floating button */}
      <a
        href="https://wa.me/6256255500188"
        target="_blank" rel="noopener noreferrer"
        className="wa-float fixed bottom-24 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-2xl hover:scale-110 transition"
        aria-label="Chat WhatsApp"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </PageShell>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input {...props} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-coral" />
    </div>
  );
}

function InfoCard({ Icon, title, lines }: { Icon: typeof Phone; title: string; lines: string[] }) {
  return (
    <div className="flex gap-4 rounded-lg bg-card border border-border p-5">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <h3 className="font-display font-bold text-primary">{title}</h3>
        {lines.map((l) => (
          <div key={l} className="text-sm text-muted-foreground">{l}</div>
        ))}
      </div>
    </div>
  );
}
