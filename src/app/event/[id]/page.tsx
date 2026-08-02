"use client";

import { use, useMemo, useState } from "react";
import { ChevronDown, LineChart } from "lucide-react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { EmptyState } from "@/components/EmptyState";
import { OddsButton } from "@/components/OddsButton";
import { getEvent, getLeague } from "@/data/mock";
import { formatDateTime } from "@/lib/format";

export default function EventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const event = getEvent(id);
  const [openMarkets, setOpenMarkets] = useState<string[]>(["match_winner"]);

  const chartData = useMemo(() => {
    if (!event?.stats) return [];
    return [
      {
        name: "Posesión",
        home: event.stats.possession?.[0] ?? 0,
        away: event.stats.possession?.[1] ?? 0,
      },
      {
        name: "Tiros",
        home: event.stats.shots?.[0] ?? 0,
        away: event.stats.shots?.[1] ?? 0,
      },
      {
        name: "A puerta",
        home: event.stats.shotsOnTarget?.[0] ?? 0,
        away: event.stats.shotsOnTarget?.[1] ?? 0,
      },
      {
        name: "Córners",
        home: event.stats.corners?.[0] ?? 0,
        away: event.stats.corners?.[1] ?? 0,
      },
    ];
  }, [event]);

  if (!event) {
    return (
      <EmptyState
        icon={LineChart}
        title="Evento no encontrado"
        description="El partido que buscas no está disponible en la demo."
      />
    );
  }

  const league = getLeague(event.leagueId);

  const toggleMarket = (key: string) => {
    setOpenMarkets((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key],
    );
  };

  return (
    <div className="fade-in mx-auto max-w-3xl space-y-5">
      <section className="surface p-5">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="text-sm text-muted">{league?.name}</p>
          {event.isLive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3a3a3a] px-2.5 py-1 text-[10px] font-semibold text-cream">
              <span className="live-pulse h-1.5 w-1.5 rounded-full bg-cream" />
              EN VIVO · {event.minute}
            </span>
          ) : (
            <span className="text-sm text-muted">
              {formatDateTime(event.startTime)}
            </span>
          )}
        </div>

        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="text-right">
            <p className="text-lg font-semibold text-cream">
              {event.homeTeam.name}
            </p>
          </div>
          <div className="rounded-2xl border border-[#2e2e2e] bg-[#171717] px-4 py-2 text-center">
            <p className="text-2xl font-bold tabular-nums text-cream">
              {event.score ? `${event.score[0]} - ${event.score[1]}` : "vs"}
            </p>
          </div>
          <div>
            <p className="text-lg font-semibold text-cream">
              {event.awayTeam.name}
            </p>
          </div>
        </div>
      </section>

      {event.stats ? (
        <section className="surface p-5">
          <h2 className="mb-4 text-sm font-semibold tracking-[0.12em] text-cream uppercase">
            Estadísticas básicas
          </h2>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="#737373" fontSize={12} />
                <YAxis stroke="#737373" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "#171717",
                    border: "1px solid #2e2e2e",
                    borderRadius: 12,
                    color: "#F5F5F0",
                  }}
                />
                <Bar dataKey="home" fill="#F5F5F0" radius={[6, 6, 0, 0]} />
                <Bar dataKey="away" fill="#737373" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-sm font-semibold tracking-[0.12em] text-cream uppercase">
          Mercados
        </h2>
        {event.markets.map((market) => {
          const open = openMarkets.includes(market.key);
          return (
            <div key={market.key} className="surface-soft overflow-hidden">
              <button
                type="button"
                onClick={() => toggleMarket(market.key)}
                className="flex min-h-14 w-full items-center justify-between px-4 text-left transition duration-200 hover:bg-[#1a1a1a]"
                aria-expanded={open}
              >
                <span className="font-medium text-cream">{market.name}</span>
                <ChevronDown
                  className={`h-4 w-4 text-muted transition duration-200 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open ? (
                <div className="flex flex-wrap gap-2 border-t border-[#262626] p-4">
                  {market.options.map((option) => (
                    <div key={option.id} className="min-w-[96px] flex-1">
                      <OddsButton
                        event={event}
                        market={market}
                        optionId={option.id}
                        label={option.label}
                        value={option.value}
                      />
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          );
        })}
      </section>
    </div>
  );
}
