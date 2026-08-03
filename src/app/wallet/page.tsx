"use client";

import { useState } from "react";
import { Wallet } from "lucide-react";
import { ConfirmationModal } from "@/components/ConfirmationModal";
import { paymentMethods } from "@/data/mock";
import { formatDateTime, formatMoney } from "@/lib/format";
import { useToastStore } from "@/store/toastStore";
import { useUserStore } from "@/store/userStore";

export default function WalletPage() {
  const user = useUserStore((state) => state.user);
  const transactions = useUserStore((state) => state.transactions);
  const simulateDeposit = useUserStore((state) => state.simulateDeposit);
  const simulateWithdraw = useUserStore((state) => state.simulateWithdraw);
  const showToast = useToastStore((state) => state.show);

  const [amount, setAmount] = useState(100);
  const [method, setMethod] = useState(paymentMethods[0].name);
  const [mode, setMode] = useState<"deposit" | "withdraw" | null>(null);

  const runAction = () => {
    if (!mode) return;
    const result =
      mode === "deposit"
        ? simulateDeposit(amount, method)
        : simulateWithdraw(amount, method);
    setMode(null);
    if (!result.ok) {
      showToast(result.error ?? "Operación no disponible", "error");
      return;
    }
    showToast(
      mode === "deposit"
        ? `Depósito simulado de ${formatMoney(amount)} completado`
        : `Retiro simulado de ${formatMoney(amount)} solicitado`,
      "success",
    );
  };

  return (
    <div className="fade-in mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Billetera</p>
        <h1 className="mt-1 text-2xl font-semibold text-cream">Tu saldo</h1>
      </div>

      <section className="surface p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.14em] text-muted">
              Balance disponible
            </p>
            <p className="mt-2 text-3xl font-semibold text-cream">
              {formatMoney(user.balance)}
            </p>
            <p className="mt-3 text-sm text-muted">
              Bono:{" "}
              <span className="font-medium text-soft">
                {formatMoney(user.bonus)}
              </span>
            </p>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#333] bg-[#1a1a1a]">
            <Wallet className="h-5 w-5 text-cream" />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setMode("deposit")}
            className="min-h-12 rounded-2xl bg-cream px-4 text-sm font-semibold text-carbon transition duration-200 hover:bg-white"
          >
            Depositar
          </button>
          <button
            type="button"
            onClick={() => setMode("withdraw")}
            className="min-h-12 rounded-2xl border border-[#333] bg-[#1a1a1a] px-4 text-sm font-semibold text-cream transition duration-200 hover:border-[#444]"
          >
            Retirar
          </button>
        </div>
        <p className="mt-3 text-xs text-muted">
          No se procesan pagos reales. Métodos simulados únicamente.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold tracking-[0.12em] text-cream uppercase">
          Métodos de pago simulados
        </h2>
        <div className="grid gap-3">
          {paymentMethods.map((item) => (
            <label
              key={item.id}
              className={[
                "surface-soft flex min-h-14 cursor-pointer items-center justify-between px-4 transition duration-200",
                method === item.name ? "border-cream" : "",
              ].join(" ")}
            >
              <span>
                <span className="block font-medium text-cream">{item.name}</span>
                <span className="block text-xs text-muted">{item.detail}</span>
              </span>
              <input
                type="radio"
                name="method"
                checked={method === item.name}
                onChange={() => setMethod(item.name)}
                className="h-4 w-4 accent-cream"
              />
            </label>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-sm font-semibold tracking-[0.12em] text-cream uppercase">
          Historial de transacciones
        </h2>
        <div className="space-y-2">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="surface-soft flex items-center justify-between gap-3 px-4 py-3"
            >
              <div>
                <p className="text-sm font-medium text-cream">{tx.label}</p>
                <p className="text-xs text-muted">
                  {formatDateTime(tx.createdAt)} · {tx.status}
                </p>
              </div>
              <p
                className={`text-sm font-semibold tabular-nums ${
                  tx.amount >= 0 ? "text-cream" : "text-soft"
                }`}
              >
                {tx.amount >= 0 ? "+" : ""}
                {formatMoney(tx.amount)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <ConfirmationModal
        open={mode !== null}
        title={mode === "deposit" ? "Confirmar depósito" : "Confirmar retiro"}
        description={`Vas a ${mode === "deposit" ? "depositar" : "retirar"} ${formatMoney(amount)} con ${method}. Esta operación es una simulación y no mueve dinero real.`}
        confirmLabel="Continuar"
        onCancel={() => setMode(null)}
        onConfirm={runAction}
      />

      {mode ? (
        <div className="fixed bottom-24 left-1/2 z-[85] w-[min(92vw,420px)] -translate-x-1/2 rounded-2xl border border-[#333] bg-[#161616] p-4 lg:bottom-8">
          <label className="block text-sm text-muted">
            Monto
            <input
              type="number"
              min={1}
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value))}
              className="mt-2 min-h-11 w-full rounded-2xl border border-[#2c2c2c] bg-[#121212] px-3 text-cream outline-none"
            />
          </label>
        </div>
      ) : null}
    </div>
  );
}
