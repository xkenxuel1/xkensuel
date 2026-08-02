"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { OddsButton } from "@/components/OddsButton";
import { getLeague } from "@/data/mock";
import { formatTime } from "@/lib/format";
import type { SportEvent } from "@/types";

type EventCardProps = {
  event: SportEvent;
  showPrimaryMarketOnly?: boolean;
};

export function EventCard({
  event,
  showPrimaryMarketOnly = true,
}: EventCardProps) {
  const league = getLeague(event.leagueId);
  const market = event.markets[0];

  return (
    <article className="surface-soft p-4 transition duration-200 hover:border-[#333]">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {event.isLive ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3a3a3a] bg-[#1f1f1f] px-2.5 py-1 text-[10px] font-semibold tracking-wide text-cream">
              <span className="live-pulse h-1.5 w-1.5 rounded-full bg-cream" />
              EN VIVO
            </span>
          ) : (
            <span className="text-xs text-muted">{formatTime(event.startTime)}</span>
          )}
          <span className="truncate text-xs text-muted">
            {event.isLive ? event.minute : league?.name}
          </span>
        </div>
        <span className="shrink-0 text-xs text-muted">{league?.name}</span>
      </div>

      <Link
        href={`/event/${event.id}`}
        className="mb-4 block rounded-xl outline-none transition duration-200 focus-visible:ring-2 focus-visible:ring-cream/40"
      >
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <p className="truncate text-sm font-semibold text-cream">
              {event.homeTeam.name}
            </p>
            <p className="text-base font-bold tabular-nums text-cream">
              {event.score ? event.score[0] : "-"}
            </p>
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="truncate text-sm font-semibold text-cream">
              {event.awayTeam.name}
            </p>
            <p className="text-base font-bold tabular-nums text-cream">
              {event.score ? event.score[1] : "-"}
            </p>
          </div>
        </div>
      </Link>

      {market ? (
        <div
          className="flex items-stretch gap-2"
          onClick={(event) => event.stopPropagation()}
        >
          {market.options.map((option) => (
            <OddsButton
              key={option.id}
              event={event}
              market={market}
              optionId={option.id}
              label={option.label}
              value={option.value}
              compact
            />
          ))}
        </div>
      ) : null}

      {showPrimaryMarketOnly ? (
        <div className="mt-3 flex items-center justify-between">
          <span className="text-xs text-muted">+{event.marketsCount} mercados</span>
          <Link
            href={`/event/${event.id}`}
            className="inline-flex min-h-11 items-center gap-1 rounded-xl px-2 text-xs font-medium text-soft transition duration-200 hover:text-cream"
            aria-label={`Abrir todos los mercados de ${event.homeTeam.name} vs ${event.awayTeam.name}`}
          >
            Mercados
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      ) : null}
    </article>
  );
}
