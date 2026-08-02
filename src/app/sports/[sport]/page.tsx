"use client";

import { use } from "react";
import { Trophy } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { EventCard } from "@/components/EventCard";
import { events, getSport } from "@/data/mock";
import type { SportId } from "@/types";

export default function SportDetailPage({
  params,
}: {
  params: Promise<{ sport: string }>;
}) {
  const { sport } = use(params);
  const sportMeta = getSport(sport);
  const list = events.filter((event) => event.sportId === (sport as SportId));

  return (
    <div className="fade-in space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Deporte</p>
        <h1 className="mt-1 text-2xl font-semibold text-cream">
          {sportMeta?.name ?? "Deporte"}
        </h1>
      </div>

      {list.length ? (
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {list.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Trophy}
          title="Sin eventos para este deporte"
          description="Vuelve más tarde o explora otro deporte del catálogo."
        />
      )}
    </div>
  );
}
