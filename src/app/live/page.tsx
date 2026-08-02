"use client";

import { Radio } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { EventCard } from "@/components/EventCard";
import { SportSelector } from "@/components/SportSelector";
import { events } from "@/data/mock";
import { useUserStore } from "@/store/userStore";

export default function LivePage() {
  const selectedSport = useUserStore((state) => state.selectedSport);
  const live = events.filter(
    (event) => event.isLive && event.sportId === selectedSport,
  );
  const allLive = events.filter((event) => event.isLive);

  return (
    <div className="fade-in space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">En directo</p>
        <h1 className="mt-1 text-2xl font-semibold text-cream">Eventos en vivo</h1>
      </div>

      <SportSelector />

      {live.length ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {live.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Radio}
          title="Sin eventos en vivo en este deporte"
          description={`Hay ${allLive.length} eventos en vivo en total. Cambia de deporte o vuelve en unos minutos.`}
        />
      )}
    </div>
  );
}
