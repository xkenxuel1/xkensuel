"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToastStore } from "@/store/toastStore";

export default function LoginPage() {
  const router = useRouter();
  const showToast = useToastStore((state) => state.show);
  const [email, setEmail] = useState("alex@oddscrown.demo");
  const [password, setPassword] = useState("");

  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="surface w-full max-w-md p-6">
        <Link href="/" className="brand-mark text-2xl text-cream">
          ODDSCROWN
        </Link>
        <h1 className="mt-4 text-2xl font-semibold text-cream">Iniciar sesión</h1>
        <p className="mt-2 text-sm text-muted">
          Acceso simulado para la demo. No se valida contra un servidor real.
        </p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!email || !password) {
              showToast("Completa correo y contraseña", "error");
              return;
            }
            showToast("Sesión iniciada (simulación)", "success");
            router.push("/");
          }}
        >
          <label className="block text-sm text-muted">
            Correo
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-2xl border border-[#2c2c2c] bg-[#141414] px-4 text-cream outline-none"
              required
            />
          </label>
          <label className="block text-sm text-muted">
            Contraseña
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-2xl border border-[#2c2c2c] bg-[#141414] px-4 text-cream outline-none"
              required
            />
          </label>
          <button
            type="submit"
            className="min-h-12 w-full rounded-2xl bg-cream text-sm font-semibold text-carbon transition duration-200 hover:bg-white"
          >
            Entrar
          </button>
        </form>

        <p className="mt-4 text-sm text-muted">
          ¿No tienes cuenta?{" "}
          <Link href="/register" className="text-cream underline-offset-2 hover:underline">
            Regístrate
          </Link>
        </p>
        <p className="mt-3 text-xs text-muted">
          Debes ser mayor de edad para participar.
        </p>
      </div>
    </div>
  );
}
