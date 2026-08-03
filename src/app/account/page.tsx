"use client";

import Link from "next/link";
import {
  BadgeCheck,
  Gift,
  LogIn,
  ShieldAlert,
  UserRound,
  Wallet,
} from "lucide-react";
import { formatMoney } from "@/lib/format";
import { useToastStore } from "@/store/toastStore";
import { useUserStore } from "@/store/userStore";

export default function AccountPage() {
  const user = useUserStore((state) => state.user);
  const showToast = useToastStore((state) => state.show);

  return (
    <div className="fade-in mx-auto max-w-2xl space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Perfil</p>
        <h1 className="mt-1 text-2xl font-semibold text-cream">Cuenta</h1>
      </div>

      <section className="surface p-5">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#333] bg-[#1a1a1a]">
            <UserRound className="h-6 w-6 text-cream" />
          </div>
          <div>
            <p className="text-lg font-semibold text-cream">{user.name}</p>
            <p className="text-sm text-muted">{user.email}</p>
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          <div className="rounded-2xl border border-[#2a2a2a] bg-[#151515] p-3">
            <p className="text-muted">Saldo</p>
            <p className="mt-1 font-semibold text-cream">
              {formatMoney(user.balance)}
            </p>
          </div>
          <div className="rounded-2xl border border-[#2a2a2a] bg-[#151515] p-3">
            <p className="text-muted">Bono</p>
            <p className="mt-1 font-semibold text-cream">
              {formatMoney(user.bonus)}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-2">
        {[
          { href: "/wallet", label: "Billetera", icon: Wallet },
          { href: "/promotions", label: "Promociones", icon: Gift },
          { href: "/login", label: "Iniciar sesión", icon: LogIn },
          { href: "/register", label: "Crear cuenta", icon: BadgeCheck },
        ].map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="surface-soft flex min-h-14 items-center gap-3 px-4 transition duration-200 hover:border-[#353535]"
          >
            <Icon className="h-4 w-4 text-soft" />
            <span className="text-sm font-medium text-cream">{label}</span>
          </Link>
        ))}
      </section>

      <section className="surface-soft p-5">
        <div className="mb-3 flex items-center gap-2 text-cream">
          <ShieldAlert className="h-5 w-5" />
          <h2 className="font-semibold">Juego responsable</h2>
        </div>
        <p className="text-sm text-muted">
          Debes ser mayor de edad para participar. Límite por apuesta en esta
          demo: {formatMoney(user.responsibleGamingLimit)}. No se procesa dinero
          real ni se almacenan datos bancarios.
        </p>
        <button
          type="button"
          onClick={() =>
            showToast(
              "Control de pausa activado (simulado). Vuelve cuando quieras.",
              "info",
            )
          }
          className="mt-4 min-h-11 rounded-2xl border border-[#333] px-4 text-sm font-medium text-cream transition duration-200 hover:border-[#444]"
        >
          Activar pausa temporal
        </button>
      </section>
    </div>
  );
}
