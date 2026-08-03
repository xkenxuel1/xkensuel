"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Compass, Home, Radio, Ticket, UserRound } from "lucide-react";

const items = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/live", label: "En vivo", icon: Radio },
  { href: "/bets", label: "Mis apuestas", icon: Ticket },
  { href: "/search", label: "Explorar", icon: Compass },
  { href: "/account", label: "Cuenta", icon: UserRound },
];

export function MobileBottomNavigation() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#242424] bg-[#111111]/96 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: "var(--safe-bottom)" }}
      aria-label="Navegación inferior"
    >
      <ul className="grid h-[var(--bottom-nav-h)] grid-cols-5">
        {items.map(({ href, label, icon: Icon }) => {
          const active =
            href === "/"
              ? pathname === "/"
              : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link
                href={href}
                className={[
                  "flex h-full min-h-11 flex-col items-center justify-center gap-1 px-1 text-[10px] font-medium transition duration-200",
                  active ? "text-cream" : "text-muted",
                ].join(" ")}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="h-5 w-5" aria-hidden />
                <span>{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
