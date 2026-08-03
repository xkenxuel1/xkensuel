"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToastStore } from "@/store/toastStore";

export default function RegisterPage() {
  const router = useRouter();
  const showToast = useToastStore((state) => state.show);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [ageConfirmed, setAgeConfirmed] = useState(false);

  return (
    <div className="flex min-h-dvh items-center justify-center px-4 py-10">
      <div className="surface w-full max-w-md p-6">
        <Link href="/" className="brand-mark text-2xl text-cream">
          ODDSCROWN
        </Link>
        <h1 className="mt-4 text-2xl font-semibold text-cream">Crear cuenta</h1>
        <p className="mt-2 text-sm text-muted">
          Registro simulado. Tus datos no se envían a ningún backend.
        </p>

        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (!ageConfirmed) {
              showToast("Debes confirmar que eres mayor de edad", "error");
              return;
            }
            if (!name || !email || !password) {
              showToast("Completa todos los campos", "error");
              return;
            }
            showToast("Cuenta creada (simulación). ¡Bienvenido!", "success");
            router.push("/");
          }}
        >
          <label className="block text-sm text-muted">
            Nombre
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 min-h-11 w-full rounded-2xl border border-[#2c2c2c] bg-[#141414] px-4 text-cream outline-none"
              required
            />
          </label>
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
          <label className="flex min-h-11 items-start gap-3 text-sm text-soft">
            <input
              type="checkbox"
              checked={ageConfirmed}
              onChange={(event) => setAgeConfirmed(event.target.checked)}
              className="mt-1 h-4 w-4 accent-cream"
            />
            Confirmo que soy mayor de edad y entiendo que esta es una demo con
            dinero ficticio.
          </label>
          <button
            type="submit"
            className="min-h-12 w-full rounded-2xl bg-cream text-sm font-semibold text-carbon transition duration-200 hover:bg-white"
          >
            Crear cuenta
          </button>
        </form>

        <p className="mt-4 text-sm text-muted">
          ¿Ya tienes cuenta?{" "}
          <Link href="/login" className="text-cream underline-offset-2 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
