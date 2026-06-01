import { Link } from "@tanstack/react-router";

export function Breadcrumb({ current }: { current: string }) {
  return (
    <nav className="mx-auto max-w-7xl px-6 py-6 text-sm text-muted-foreground">
      <Link to="/" className="hover:text-coral">Beranda</Link>
      <span className="mx-2">›</span>
      <span className="text-foreground font-medium">{current}</span>
    </nav>
  );
}
