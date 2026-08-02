import Link from "next/link";
import { EventCard } from "@/components/EventCard";
import type { SportEvent } from "@/types";

type LeagueSectionProps = {
  title: string;
  events: SportEvent[];
  href?: string;
  linkLabel?: string;
};

export function LeagueSection({
  title,
  events,
  href,
  linkLabel = "Ver todos",
}: LeagueSectionProps) {
  if (!events.length) return null;

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold tracking-[0.12em] text-cream uppercase">
          {title}
        </h2>
        {href ? (
          <Link
            href={href}
            className="min-h-11 inline-flex items-center text-sm text-muted transition duration-200 hover:text-cream"
          >
            {linkLabel}
          </Link>
        ) : null}
      </div>
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </section>
  );
}
