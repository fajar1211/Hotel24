import { Link } from "@tanstack/react-router";

const links = [
  { to: "/", label: "Beranda" },
  { to: "/kamar", label: "Kamar" },
  { to: "/fasilitas", label: "Fasilitas" },
  { to: "/galeri", label: "Galeri" },
  { to: "/lokasi", label: "Lokasi" },
  { to: "/kontak", label: "Kontak" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/90 backdrop-blur border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="inline-block h-8 w-8 rounded-md bg-primary relative">
            <span className="absolute inset-1 rounded-sm bg-coral" />
          </span>
          <span className="font-display font-bold tracking-tight text-lg text-primary">
            URBAN<span className="text-coral">·</span>CHAMBER
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="nav-link text-sm uppercase tracking-wider"
              activeOptions={{ exact: l.to === "/" }}
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <Link
          to="/kontak"
          className="ripple-btn hidden md:inline-flex items-center rounded-md bg-coral px-4 py-2 text-sm font-semibold text-coral-foreground hover:opacity-90 transition"
        >
          Pesan Sekarang
        </Link>
      </div>
    </header>
  );
}
