import Link from "next/link";
import {
  Activity,
  CircleDot,
  Dumbbell,
  Goal,
  Hexagon,
  Trophy,
  Volleyball,
} from "lucide-react";
import { sports, events } from "@/data/mock";

const icons = {
  football: Goal,
  basketball: CircleDot,
  baseball: Hexagon,
  "american-football": Trophy,
  boxing: Dumbbell,
  hockey: Activity,
  tennis: Volleyball,
} as const;

export default function SportsPage() {
  return (
    <div className="fade-in space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">Catálogo</p>
        <h1 className="mt-1 text-2xl font-semibold text-cream">Todos los deportes</h1>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sports.map((sport) => {
          const Icon = icons[sport.id];
          const count = events.filter((event) => event.sportId === sport.id).length;
          return (
            <Link
              key={sport.id}
              href={`/sports/${sport.id}`}
              className="surface-soft flex min-h-[96px] items-center justify-between p-5 transition duration-200 hover:border-[#353535]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2e2e2e] bg-[#1a1a1a]">
                  <Icon className="h-5 w-5 text-cream" />
                </div>
                <div>
                  <p className="font-semibold text-cream">{sport.name}</p>
                  <p className="text-sm text-muted">{count} eventos</p>
                </div>
              </div>
              <span className="text-sm text-soft">Abrir</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
