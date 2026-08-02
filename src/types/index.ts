export type SportId =
  | "football"
  | "basketball"
  | "baseball"
  | "american-football"
  | "boxing"
  | "hockey"
  | "tennis";

export type MarketKey =
  | "match_winner"
  | "double_chance"
  | "btts"
  | "total_goals"
  | "handicap"
  | "correct_score"
  | "first_goal";

export type BetStatus = "open" | "won" | "lost";

export type TransactionType = "deposit" | "withdrawal" | "bet" | "win" | "bonus";

export interface Sport {
  id: SportId;
  name: string;
  icon: string;
}

export interface League {
  id: string;
  name: string;
  country: string;
  sportId: SportId;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
}

export interface OddsOption {
  id: string;
  label: string;
  value: number;
  selectionName: string;
}

export interface Market {
  key: MarketKey;
  name: string;
  options: OddsOption[];
}

export interface EventStats {
  possession?: [number, number];
  shots?: [number, number];
  shotsOnTarget?: [number, number];
  corners?: [number, number];
  fouls?: [number, number];
}

export interface SportEvent {
  id: string;
  sportId: SportId;
  leagueId: string;
  homeTeam: Team;
  awayTeam: Team;
  startTime: string;
  isLive: boolean;
  minute?: string;
  score?: [number, number];
  marketsCount: number;
  markets: Market[];
  featured?: boolean;
  stats?: EventStats;
}

export interface BetSelection {
  id: string;
  eventId: string;
  marketKey: MarketKey;
  marketName: string;
  optionId: string;
  selectionName: string;
  eventLabel: string;
  odds: number;
}

export interface PlacedBet {
  id: string;
  createdAt: string;
  selections: BetSelection[];
  stake: number;
  totalOdds: number;
  potentialWin: number;
  status: BetStatus;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  label: string;
  createdAt: string;
  status: "completed" | "pending" | "failed";
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  balance: number;
  bonus: number;
  responsibleGamingLimit: number;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  code?: string;
  expiresAt: string;
}
