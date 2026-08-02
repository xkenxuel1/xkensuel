"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { Suspense } from "react";
import { EmptyState } from "@/components/EmptyState";
import { EventCard } from "@/components/EventCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { SearchBar } from "@/components/SearchBar";
import { events, getLeague, leagues } from "@/data/mock";

function SearchContent() {
  const params = useSearchParams();
  const initial = params.get("q") ?? "";
  const [query, setQuery] = useState(initial);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return events.filter((event) => {
      const league = getLeague(event.leagueId);
      return (
        event.homeTeam.name.toLowerCase().includes(q) ||
        event.awayTeam.name.toLowerCase().includes(q) ||
        league?.name.toLowerCase().includes(q) ||
        league?.country.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const leagueHits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return leagues.filter(
      (league) =>
        league.name.toLowerCase().includes(q) ||
        league.country.toLowerCase().includes(q),
    );
  }, [query]);

  return (
    <div className="fade-in space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Explorar</p>
        <h1 className="mt-1 text-2xl font-semibold text-cream">Buscar</h1>
      </div>

      <SearchBar value={query} onChange={setQuery} id="page-search" />

      {!query.trim() ? (
        <EmptyState
          icon={Search}
          title="Busca equipos, ligas o eventos"
          description="Prueba con Arsenal, LaLiga, NBA o Champions."
        />
      ) : (
        <>
          {leagueHits.length ? (
            <section className="space-y-2">
              <h2 className="text-sm font-semibold tracking-[0.12em] text-cream uppercase">
                Ligas
              </h2>
              <div className="flex flex-wrap gap-2">
                {leagueHits.map((league) => (
                  <span
                    key={league.id}
                    className="rounded-2xl border border-[#2c2c2c] bg-[#171717] px-3 py-2 text-sm text-soft"
                  >
                    {league.name} · {league.country}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          {results.length ? (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {results.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Search}
              title="Sin resultados"
              description={`No encontramos coincidencias para “${query.trim()}”.`}
            />
          )}
        </>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<LoadingSkeleton rows={3} />}>
      <SearchContent />
    </Suspense>
  );
}
