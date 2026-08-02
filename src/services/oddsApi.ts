/**
 * Servicio preparado para The Odds API.
 * Las claves privadas nunca deben usarse en el cliente.
 * Usa THE_ODDS_API_KEY solo en rutas/servidor.
 */

import { events, getEvent, getSport, sports } from "@/data/mock";
import type { SportEvent, SportId } from "@/types";

const PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export type OddsApiConfig = {
  apiKey?: string;
  baseUrl?: string;
};

function getServerConfig(): OddsApiConfig {
  return {
    apiKey: process.env.THE_ODDS_API_KEY,
    baseUrl: PUBLIC_API_URL || "https://api.the-odds-api.com/v4",
  };
}

/** Indica si la integración real está configurada en el servidor. */
export function isOddsApiConfigured(): boolean {
  const { apiKey } = getServerConfig();
  return Boolean(apiKey);
}

/**
 * Placeholder de integración con The Odds API.
 * Hoy devuelve datos simulados; cuando exista THE_ODDS_API_KEY
 * se puede reemplazar el cuerpo por fetch al endpoint real.
 */
export async function fetchSports() {
  if (isOddsApiConfigured()) {
    // Ejemplo futuro:
    // const { apiKey, baseUrl } = getServerConfig();
    // const res = await fetch(`${baseUrl}/sports/?apiKey=${apiKey}`);
    // return res.json();
  }
  return sports;
}

export async function fetchEventsBySport(sportId: SportId): Promise<SportEvent[]> {
  if (isOddsApiConfigured()) {
    // Integración futura con /sports/{sport}/odds
  }
  return events.filter((event) => event.sportId === sportId);
}

export async function fetchLiveEvents(): Promise<SportEvent[]> {
  return events.filter((event) => event.isLive);
}

export async function fetchEventById(id: string): Promise<SportEvent | undefined> {
  return getEvent(id);
}

export async function searchCatalog(query: string): Promise<SportEvent[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return events.filter((event) => {
    const sport = getSport(event.sportId)?.name ?? "";
    return (
      event.homeTeam.name.toLowerCase().includes(q) ||
      event.awayTeam.name.toLowerCase().includes(q) ||
      sport.toLowerCase().includes(q) ||
      event.leagueId.toLowerCase().includes(q)
    );
  });
}

export function mapTheOddsApiEvent(payload: unknown): SportEvent | null {
  // Adaptador futuro: transformar respuesta de The Odds API al modelo local.
  void payload;
  return null;
}
