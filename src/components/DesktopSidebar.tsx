"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Compass,
  Gift,
  Home,
  Radio,
  Ticket,
  UserRound,
  Wallet,
  Trophy,
} from "lucide-react";

const links = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/live", label: "En vivo", icon: Radio },
  { href: "/sports", label: "Deportes", icon: Trophy },
  { href: "/bets", label: "Mis apuestas", icon: Ticket },
  { href: "/wallet", label: "Billetera", icon: Wallet },
  { href: "/promotions", label: "Promociones", icon: Gift },
  { href: "/search", label: "Explorar", icon: Compass },
  { href: "/account", label: "Cuenta", icon: UserRound },
];

export function DesktopSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-[var(--header-h)] hidden h-[calc(100dvh-var(--header-h))] w-[var(--sidebar-w)] shrink-0 border-r border-[#242424] bg-[#111111]/90 p-4 lg:block">
      <nav className="space-y-1" aria-label="Navegación principal">
        {links.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={[
                "flex min-h-11 items-center gap-3 rounded-2xl px-3 text-sm font-medium transition duration-200",
                active
                  ? "bg-cream text-carbon"
                  : "text-soft hover:bg-[#1a1a1a] hover:text-cream",
              ].join(" ")}
              aria-current={active ? "page" : undefined}
            >
              <Icon className="h-4 w-4" aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 rounded-2xl border border-[#2a2a2a] bg-[#161616] p-4">
        <p className="text-xs uppercase tracking-[0.14em] text-muted">
          Juego responsable
        </p>
        <p className="mt-2 text-sm text-soft">
          Debes ser mayor de edad para participar. Esta app usa dinero ficticio.
        </p>
      </div>
    </aside>
  );
}
