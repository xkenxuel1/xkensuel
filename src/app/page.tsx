"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BalanceCard } from "@/components/BalanceCard";
import { LeagueSection } from "@/components/LeagueSection";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { SportSelector } from "@/components/SportSelector";
import { events } from "@/data/mock";
import { isSameDay } from "@/lib/format";
import { useUserStore } from "@/store/userStore";
import type { SportId } from "@/types";

export default function HomePage() {
  const selectedSport = useUserStore((state) => state.selectedSport) as SportId;
  const hydrated = useUserStore((state) => state.hydrated);
  const [leagueFilter, setLeagueFilter] = useState("all");
  const [timeFilter, setTimeFilter] = useState("all");

  const sportEvents = useMemo(
    () => events.filter((event) => event.sportId === selectedSport),
    [selectedSport],
  );

  const liveEvents = sportEvents.filter((event) => event.isLive);
  const today = sportEvents.filter(
    (event) => !event.isLive && isSameDay(event.startTime, 0),
  );
  const tomorrow = sportEvents.filter((event) => isSameDay(event.startTime, 1));
  const featured = sportEvents.filter((event) => event.featured && !event.isLive);

  const filteredUpcoming = useMemo(() => {
    let list = sportEvents.filter((event) => !event.isLive);
    if (leagueFilter !== "all") {
      list = list.filter((event) => event.leagueId === leagueFilter);
    }
    if (timeFilter === "today") {
      list = list.filter((event) => isSameDay(event.startTime, 0));
    }
    if (timeFilter === "tomorrow") {
      list = list.filter((event) => isSameDay(event.startTime, 1));
    }
    return list;
  }, [sportEvents, leagueFilter, timeFilter]);

  const leagues = Array.from(new Set(sportEvents.map((event) => event.leagueId)));

  if (!hydrated) {
    return <LoadingSkeleton rows={4} />;
  }

  return (
    <div className="fade-in space-y-6">
      <BalanceCard />

      <section className="space-y-3">
        <h2 className="text-sm font-semibold tracking-[0.12em] text-cream uppercase">
          Deportes
        </h2>
        <SportSelector />
      </section>

      <LeagueSection
        title="EN VIVO AHORA"
        events={liveEvents}
        href="/live"
        linkLabel="Ver todos"
      />

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold tracking-[0.12em] text-cream uppercase">
            Próximos partidos
          </h2>
          <Link
            href={`/sports/${selectedSport}`}
            className="min-h-11 inline-flex items-center text-sm text-muted transition duration-200 hover:text-cream"
          >
            Ver todos
          </Link>
        </div>

        <div className="scrollbar-thin flex gap-2 overflow-x-auto pb-1">
          {[
            { id: "all", label: "Todos" },
            { id: "today", label: "Hoy" },
            { id: "tomorrow", label: "Mañana" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTimeFilter(item.id)}
              className={[
                "min-h-11 shrink-0 rounded-2xl border px-4 text-sm transition duration-200",
                timeFilter === item.id
                  ? "border-cream bg-cream text-carbon"
                  : "border-[#2c2c2c] bg-[#171717] text-soft",
              ].join(" ")}
            >
              {item.label}
            </button>
          ))}
          <select
            value={leagueFilter}
            onChange={(event) => setLeagueFilter(event.target.value)}
            className="min-h-11 rounded-2xl border border-[#2c2c2c] bg-[#171717] px-3 text-sm text-cream"
            aria-label="Filtrar por liga"
          >
            <option value="all">Liga</option>
            {leagues.map((leagueId) => (
              <option key={leagueId} value={leagueId}>
                {leagueId.toUpperCase()}
              </option>
            ))}
          </select>
          <select
            className="min-h-11 rounded-2xl border border-[#2c2c2c] bg-[#171717] px-3 text-sm text-cream"
            aria-label="Filtrar por país"
            defaultValue="all"
          >
            <option value="all">País</option>
            <option value="es">España</option>
            <option value="uk">Inglaterra</option>
            <option value="eu">Europa</option>
            <option value="us">EE.UU.</option>
          </select>
          <select
            className="min-h-11 rounded-2xl border border-[#2c2c2c] bg-[#171717] px-3 text-sm text-cream"
            aria-label="Tipo de apuesta"
            defaultValue="match"
          >
            <option value="match">Resultado final</option>
            <option value="totals">Totales</option>
            <option value="handicap">Hándicap</option>
          </select>
        </div>
      </section>

      <LeagueSection title="Hoy" events={today} />
      <LeagueSection title="Mañana" events={tomorrow} />
      <LeagueSection title="Partidos destacados" events={featured} />
      <LeagueSection title="Próximas ligas" events={filteredUpcoming.slice(0, 6)} />
    </div>
  );
}
