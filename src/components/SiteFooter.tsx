import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="relative mt-24 bg-[color:var(--slate-deep)] text-primary-foreground overflow-hidden">
      <div className="skyline-strip absolute inset-x-0 top-0 h-[120px] opacity-30" />
      <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-10 grid gap-10 md:grid-cols-4">
        <div>
          <h3 className="font-display font-bold text-xl">Urban Chamber Hotel</h3>
          <p className="mt-3 text-sm text-primary-foreground/70 max-w-xs">
            Hotel bisnis modern di pusat kota Singkawang. Kamar praktis, co-working,
            dan akses strategis.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider text-coral">Navigasi</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link to="/" className="hover:text-coral">Beranda</Link></li>
            <li><Link to="/kamar" className="hover:text-coral">Kamar</Link></li>
            <li><Link to="/fasilitas" className="hover:text-coral">Fasilitas</Link></li>
            <li><Link to="/galeri" className="hover:text-coral">Galeri</Link></li>
            <li><Link to="/lokasi" className="hover:text-coral">Lokasi</Link></li>
            <li><Link to="/kontak" className="hover:text-coral">Kontak</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider text-coral">Kontak</h4>
          <ul className="mt-3 space-y-2 text-sm text-primary-foreground/80">
            <li>Jl. Diponegoro No. 88</li>
            <li>Singkawang, Kalimantan Barat</li>
            <li>+62 562 555 0188</li>
            <li>stay@urbanchamber.id</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider text-coral">Reservasi</h4>
          <p className="mt-3 text-sm text-primary-foreground/80">
            24 jam · Check-in 14:00 · Check-out 12:00
          </p>
          <Link
            to="/kontak"
            className="mt-4 inline-flex items-center rounded-md bg-coral px-4 py-2 text-sm font-semibold text-coral-foreground hover:opacity-90"
          >
            Booking via WhatsApp
          </Link>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-primary-foreground/60">
        © {new Date().getFullYear()} Urban Chamber Hotel. All rights reserved.
      </div>
    </footer>
  );
}
