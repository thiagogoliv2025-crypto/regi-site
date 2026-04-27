import Link from "next/link";
import { SiteContent } from "@/lib/content";

const navItems = [
  { href: "/", label: "Inicio" },
  { href: "/como-ajudo", label: "Como Ajudo" },
  { href: "/sobre", label: "Sobre" },
  { href: "/como-funciona", label: "Como Funciona" },
  { href: "/depoimentos", label: "Depoimentos" },
  { href: "/instagram", label: "Instagram" },
  { href: "/faq", label: "FAQ" },
];

type SiteShellProps = {
  content: SiteContent;
  children: React.ReactNode;
};

export function SiteShell({ content, children }: SiteShellProps) {
  return (
    <main className="min-h-screen bg-[var(--sand)] text-[var(--ink)]">
      <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--sand)]/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 md:px-10">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-serif text-2xl font-semibold">{content.branding.name}</p>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-soft)]">
                {content.branding.subtitle}
              </p>
            </div>
            <Link
              href={content.hero.ctaLink}
              className="rounded-full bg-[var(--ink)] px-5 py-2 text-xs font-semibold tracking-wide text-white transition hover:bg-black"
            >
              Agendar sessao
            </Link>
          </div>
          <nav className="flex gap-2 overflow-x-auto pb-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap rounded-full border border-[var(--line)] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wide transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {children}

      <footer className="border-t border-[var(--line)] px-6 py-10 md:px-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 text-sm text-[var(--ink-soft)] md:flex-row md:justify-between">
          <span>{content.footer.contactEmail}</span>
          <span>{content.footer.whatsapp}</span>
          <span>{content.footer.instagram}</span>
          <span>{content.footer.copyright}</span>
        </div>
      </footer>
    </main>
  );
}
