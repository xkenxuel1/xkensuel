"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BetSlip } from "@/components/BetSlip";
import { DesktopSidebar } from "@/components/DesktopSidebar";
import { Header } from "@/components/Header";
import { MobileBetSlipDrawer } from "@/components/MobileBetSlipDrawer";
import { MobileBottomNavigation } from "@/components/MobileBottomNavigation";
import { ToastNotification } from "@/components/ToastNotification";
import { useUserStore } from "@/store/userStore";

const authRoutes = ["/login", "/register"];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const setHydrated = useUserStore((state) => state.setHydrated);
  const isAuth = authRoutes.some((route) => pathname.startsWith(route));

  useEffect(() => {
    setHydrated(true);
  }, [setHydrated]);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (menuOpen) setMenuOpen(false);
  }

  if (isAuth) {
    return (
      <div className="min-h-dvh">
        {children}
        <ToastNotification />
      </div>
    );
  }

  return (
    <div className="min-h-dvh">
      <Header onMenuClick={() => setMenuOpen(true)} />

      {menuOpen ? (
        <div className="fixed inset-0 z-[75] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/70"
            aria-label="Cerrar menú"
            onClick={() => setMenuOpen(false)}
          />
          <div className="relative h-full w-[min(84vw,320px)] border-r border-[#2a2a2a] bg-[#121212] p-4">
            <p className="brand-mark mb-6 text-xl text-cream">ODDSCROWN</p>
            <div className="space-y-2">
              {[
                ["/", "Inicio"],
                ["/live", "En vivo"],
                ["/sports", "Deportes"],
                ["/bets", "Mis apuestas"],
                ["/wallet", "Billetera"],
                ["/promotions", "Promociones"],
                ["/account", "Cuenta"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="flex min-h-11 items-center rounded-2xl px-3 text-sm text-cream transition duration-200 hover:bg-[#1b1b1b]"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      <div className="app-max flex">
        <DesktopSidebar />
        <main className="min-w-0 flex-1 px-4 py-4 pb-mobile-nav lg:px-6 lg:py-6">
          {children}
        </main>
        <aside className="sticky top-[var(--header-h)] hidden h-[calc(100dvh-var(--header-h))] w-[var(--slip-w)] shrink-0 border-l border-[#242424] p-4 xl:block">
          <BetSlip />
        </aside>
      </div>

      <MobileBottomNavigation />
      <MobileBetSlipDrawer />
      <ToastNotification />
    </div>
  );
}
