import Link from "next/link";

export function Navbar() {
  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/60 bg-white/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg transition-transform group-hover:scale-105"
                style={{ backgroundColor: "#0047AB" }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <rect x="2" y="2" width="5" height="5" rx="1.5" fill="white" />
                  <rect x="9" y="2" width="5" height="5" rx="1.5" fill="white" opacity=".7" />
                  <rect x="2" y="9" width="5" height="5" rx="1.5" fill="white" opacity=".7" />
                  <rect x="9" y="9" width="5" height="5" rx="1.5" fill="white" opacity=".45" />
                </svg>
              </div>
              <span className="font-display font-bold text-slate-900 tracking-tight">
                GestionPark
              </span>
            </Link>

            <div className="hidden items-center gap-6 md:flex">
              {[
                { label: "Fonctionnalités", href: "#fonctionnalites" },
                { label: "Pour qui ?", href: "#pour-qui" },
                { label: "Tarifs", href: "#tarifs" },
                { label: "Tutoriel", href: "/tutoriel" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="text-sm text-slate-500 hover:text-slate-900 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/auth"
              className="hidden text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors sm:block"
            >
              Connexion
            </Link>
            <Link
              href="/auth/register"
              className="inline-flex h-9 items-center justify-center rounded-lg px-4 text-sm font-semibold text-white transition-colors"
              style={{ backgroundColor: "#0097A7" }}
            >
              Essai gratuit
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
