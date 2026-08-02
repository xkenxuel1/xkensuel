import type {
  League,
  PlacedBet,
  Promotion,
  Sport,
  SportEvent,
  Transaction,
  UserProfile,
} from "@/types";

export const sports: Sport[] = [
  { id: "football", name: "Fútbol", icon: "football" },
  { id: "basketball", name: "Baloncesto", icon: "basketball" },
  { id: "baseball", name: "Béisbol", icon: "baseball" },
  { id: "american-football", name: "Fútbol americano", icon: "american-football" },
  { id: "boxing", name: "Boxeo", icon: "boxing" },
  { id: "hockey", name: "Hockey", icon: "hockey" },
  { id: "tennis", name: "Tenis", icon: "tennis" },
];

export const leagues: League[] = [
  { id: "laliga", name: "LaLiga", country: "España", sportId: "football" },
  { id: "epl", name: "Premier League", country: "Inglaterra", sportId: "football" },
  { id: "ucl", name: "Champions League", country: "Europa", sportId: "football" },
  { id: "nba", name: "NBA", country: "EE.UU.", sportId: "basketball" },
  { id: "mlb", name: "MLB", country: "EE.UU.", sportId: "baseball" },
  { id: "nfl", name: "NFL", country: "EE.UU.", sportId: "american-football" },
  { id: "boxing-main", name: "Boxeo profesional", country: "Internacional", sportId: "boxing" },
  { id: "nhl", name: "NHL", country: "EE.UU.", sportId: "hockey" },
  { id: "atp", name: "ATP Tour", country: "Internacional", sportId: "tennis" },
];

const team = (id: string, name: string, shortName: string) => ({
  id,
  name,
  shortName,
});

function matchWinner(
  eventId: string,
  home: string,
  away: string,
  odds: [number, number, number],
) {
  return {
    key: "match_winner" as const,
    name: "Resultado final",
    options: [
      {
        id: `${eventId}-mw-1`,
        label: "1",
        value: odds[0],
        selectionName: home,
      },
      {
        id: `${eventId}-mw-x`,
        label: "X",
        value: odds[1],
        selectionName: "Empate",
      },
      {
        id: `${eventId}-mw-2`,
        label: "2",
        value: odds[2],
        selectionName: away,
      },
    ],
  };
}

function fullMarkets(
  eventId: string,
  home: string,
  away: string,
  odds: [number, number, number],
) {
  return [
    matchWinner(eventId, home, away, odds),
    {
      key: "double_chance" as const,
      name: "Doble oportunidad",
      options: [
        {
          id: `${eventId}-dc-1x`,
          label: "1X",
          value: Number((1 + odds[0] * 0.35).toFixed(2)),
          selectionName: `${home} o Empate`,
        },
        {
          id: `${eventId}-dc-12`,
          label: "12",
          value: Number((1 + Math.min(odds[0], odds[2]) * 0.4).toFixed(2)),
          selectionName: `${home} o ${away}`,
        },
        {
          id: `${eventId}-dc-x2`,
          label: "X2",
          value: Number((1 + odds[2] * 0.35).toFixed(2)),
          selectionName: `Empate o ${away}`,
        },
      ],
    },
    {
      key: "btts" as const,
      name: "Ambos equipos anotan",
      options: [
        {
          id: `${eventId}-btts-y`,
          label: "Sí",
          value: 1.72,
          selectionName: "Ambos anotan: Sí",
        },
        {
          id: `${eventId}-btts-n`,
          label: "No",
          value: 2.05,
          selectionName: "Ambos anotan: No",
        },
      ],
    },
    {
      key: "total_goals" as const,
      name: "Total de goles",
      options: [
        {
          id: `${eventId}-ou-over`,
          label: "Más 2.5",
          value: 1.85,
          selectionName: "Más de 2.5 goles",
        },
        {
          id: `${eventId}-ou-under`,
          label: "Menos 2.5",
          value: 1.95,
          selectionName: "Menos de 2.5 goles",
        },
      ],
    },
    {
      key: "handicap" as const,
      name: "Hándicap",
      options: [
        {
          id: `${eventId}-ah-home`,
          label: `${home} -0.5`,
          value: Number((odds[0] + 0.25).toFixed(2)),
          selectionName: `${home} (-0.5)`,
        },
        {
          id: `${eventId}-ah-away`,
          label: `${away} +0.5`,
          value: Number((odds[2] - 0.15).toFixed(2)),
          selectionName: `${away} (+0.5)`,
        },
      ],
    },
    {
      key: "correct_score" as const,
      name: "Resultado correcto",
      options: [
        {
          id: `${eventId}-cs-10`,
          label: "1-0",
          value: 7.5,
          selectionName: "Resultado 1-0",
        },
        {
          id: `${eventId}-cs-21`,
          label: "2-1",
          value: 8.0,
          selectionName: "Resultado 2-1",
        },
        {
          id: `${eventId}-cs-11`,
          label: "1-1",
          value: 6.5,
          selectionName: "Resultado 1-1",
        },
      ],
    },
    {
      key: "first_goal" as const,
      name: "Primer equipo en anotar",
      options: [
        {
          id: `${eventId}-fg-home`,
          label: home,
          value: Number((odds[0] * 0.9).toFixed(2)),
          selectionName: `Primer gol: ${home}`,
        },
        {
          id: `${eventId}-fg-away`,
          label: away,
          value: Number((odds[2] * 0.9).toFixed(2)),
          selectionName: `Primer gol: ${away}`,
        },
        {
          id: `${eventId}-fg-none`,
          label: "Ninguno",
          value: 12.0,
          selectionName: "Sin goles",
        },
      ],
    },
  ];
}

const now = Date.now();
const hours = (h: number) => new Date(now + h * 60 * 60 * 1000).toISOString();

export const events: SportEvent[] = [
  {
    id: "evt-rm-mc",
    sportId: "football",
    leagueId: "ucl",
    homeTeam: team("rm", "Real Madrid", "RMA"),
    awayTeam: team("mc", "Manchester City", "MCI"),
    startTime: hours(-1.2),
    isLive: true,
    minute: "67'",
    score: [1, 0],
    marketsCount: 142,
    featured: true,
    stats: {
      possession: [48, 52],
      shots: [11, 14],
      shotsOnTarget: [5, 6],
      corners: [4, 7],
      fouls: [9, 8],
    },
    markets: fullMarkets("evt-rm-mc", "Real Madrid", "Manchester City", [
      1.8, 3.6, 4.4,
    ]),
  },
  {
    id: "evt-ars-tot",
    sportId: "football",
    leagueId: "epl",
    homeTeam: team("ars", "Arsenal", "ARS"),
    awayTeam: team("tot", "Tottenham", "TOT"),
    startTime: hours(-0.8),
    isLive: true,
    minute: "54'",
    score: [2, 1],
    marketsCount: 128,
    featured: true,
    stats: {
      possession: [57, 43],
      shots: [13, 8],
      shotsOnTarget: [7, 3],
      corners: [6, 2],
      fouls: [7, 11],
    },
    markets: fullMarkets("evt-ars-tot", "Arsenal", "Tottenham", [1.55, 4.2, 6.1]),
  },
  {
    id: "evt-bar-atm",
    sportId: "football",
    leagueId: "laliga",
    homeTeam: team("bar", "Barcelona", "BAR"),
    awayTeam: team("atm", "Atlético Madrid", "ATM"),
    startTime: hours(-0.5),
    isLive: true,
    minute: "38'",
    score: [0, 0],
    marketsCount: 119,
    featured: true,
    stats: {
      possession: [61, 39],
      shots: [9, 4],
      shotsOnTarget: [3, 1],
      corners: [5, 1],
      fouls: [6, 10],
    },
    markets: fullMarkets("evt-bar-atm", "Barcelona", "Atlético Madrid", [
      2.1, 3.25, 3.3,
    ]),
  },
  {
    id: "evt-liv-che",
    sportId: "football",
    leagueId: "epl",
    homeTeam: team("liv", "Liverpool", "LIV"),
    awayTeam: team("che", "Chelsea", "CHE"),
    startTime: hours(3),
    isLive: false,
    marketsCount: 156,
    featured: true,
    markets: fullMarkets("evt-liv-che", "Liverpool", "Chelsea", [1.95, 3.5, 3.8]),
  },
  {
    id: "evt-psg-bay",
    sportId: "football",
    leagueId: "ucl",
    homeTeam: team("psg", "PSG", "PSG"),
    awayTeam: team("bay", "Bayern Múnich", "BAY"),
    startTime: hours(5),
    isLive: false,
    marketsCount: 168,
    featured: true,
    markets: fullMarkets("evt-psg-bay", "PSG", "Bayern Múnich", [2.45, 3.4, 2.75]),
  },
  {
    id: "evt-sev-vil",
    sportId: "football",
    leagueId: "laliga",
    homeTeam: team("sev", "Sevilla", "SEV"),
    awayTeam: team("vil", "Villarreal", "VIL"),
    startTime: hours(8),
    isLive: false,
    marketsCount: 98,
    markets: fullMarkets("evt-sev-vil", "Sevilla", "Villarreal", [2.2, 3.2, 3.25]),
  },
  {
    id: "evt-int-juv",
    sportId: "football",
    leagueId: "ucl",
    homeTeam: team("int", "Inter", "INT"),
    awayTeam: team("juv", "Juventus", "JUV"),
    startTime: hours(26),
    isLive: false,
    marketsCount: 134,
    featured: true,
    markets: fullMarkets("evt-int-juv", "Inter", "Juventus", [2.05, 3.3, 3.55]),
  },
  {
    id: "evt-mci-ars",
    sportId: "football",
    leagueId: "epl",
    homeTeam: team("mci2", "Manchester City", "MCI"),
    awayTeam: team("ars2", "Arsenal", "ARS"),
    startTime: hours(28),
    isLive: false,
    marketsCount: 145,
    markets: fullMarkets("evt-mci-ars", "Manchester City", "Arsenal", [
      1.9, 3.6, 3.9,
    ]),
  },
  {
    id: "evt-lal-bos",
    sportId: "basketball",
    leagueId: "nba",
    homeTeam: team("lal", "Los Angeles Lakers", "LAL"),
    awayTeam: team("bos", "Boston Celtics", "BOS"),
    startTime: hours(-0.3),
    isLive: true,
    minute: "Q3 04:12",
    score: [88, 91],
    marketsCount: 86,
    featured: true,
    markets: [
      {
        key: "match_winner",
        name: "Ganador del partido",
        options: [
          {
            id: "evt-lal-bos-mw-1",
            label: "1",
            value: 2.15,
            selectionName: "Los Angeles Lakers",
          },
          {
            id: "evt-lal-bos-mw-2",
            label: "2",
            value: 1.72,
            selectionName: "Boston Celtics",
          },
        ],
      },
      {
        key: "total_goals",
        name: "Total de puntos",
        options: [
          {
            id: "evt-lal-bos-ou-o",
            label: "Más 224.5",
            value: 1.9,
            selectionName: "Más de 224.5",
          },
          {
            id: "evt-lal-bos-ou-u",
            label: "Menos 224.5",
            value: 1.9,
            selectionName: "Menos de 224.5",
          },
        ],
      },
    ],
  },
  {
    id: "evt-nyk-gsw",
    sportId: "basketball",
    leagueId: "nba",
    homeTeam: team("nyk", "New York Knicks", "NYK"),
    awayTeam: team("gsw", "Golden State Warriors", "GSW"),
    startTime: hours(6),
    isLive: false,
    marketsCount: 74,
    markets: [
      {
        key: "match_winner",
        name: "Ganador del partido",
        options: [
          {
            id: "evt-nyk-gsw-mw-1",
            label: "1",
            value: 1.88,
            selectionName: "New York Knicks",
          },
          {
            id: "evt-nyk-gsw-mw-2",
            label: "2",
            value: 1.95,
            selectionName: "Golden State Warriors",
          },
        ],
      },
    ],
  },
  {
    id: "evt-nyy-bosb",
    sportId: "baseball",
    leagueId: "mlb",
    homeTeam: team("nyy", "New York Yankees", "NYY"),
    awayTeam: team("bosb", "Boston Red Sox", "BOS"),
    startTime: hours(4),
    isLive: false,
    marketsCount: 52,
    markets: [
      {
        key: "match_winner",
        name: "Ganador del partido",
        options: [
          {
            id: "evt-nyy-bosb-mw-1",
            label: "1",
            value: 1.78,
            selectionName: "New York Yankees",
          },
          {
            id: "evt-nyy-bosb-mw-2",
            label: "2",
            value: 2.05,
            selectionName: "Boston Red Sox",
          },
        ],
      },
    ],
  },
  {
    id: "evt-kc-buf",
    sportId: "american-football",
    leagueId: "nfl",
    homeTeam: team("kc", "Kansas City Chiefs", "KC"),
    awayTeam: team("buf", "Buffalo Bills", "BUF"),
    startTime: hours(30),
    isLive: false,
    marketsCount: 110,
    featured: true,
    markets: [
      {
        key: "match_winner",
        name: "Ganador del partido",
        options: [
          {
            id: "evt-kc-buf-mw-1",
            label: "1",
            value: 1.92,
            selectionName: "Kansas City Chiefs",
          },
          {
            id: "evt-kc-buf-mw-2",
            label: "2",
            value: 1.92,
            selectionName: "Buffalo Bills",
          },
        ],
      },
    ],
  },
  {
    id: "evt-box-main",
    sportId: "boxing",
    leagueId: "boxing-main",
    homeTeam: team("can", "Canelo Álvarez", "CAN"),
    awayTeam: team("ben", "Edgar Berlanga", "BEN"),
    startTime: hours(48),
    isLive: false,
    marketsCount: 34,
    markets: [
      {
        key: "match_winner",
        name: "Ganador del combate",
        options: [
          {
            id: "evt-box-main-mw-1",
            label: "1",
            value: 1.28,
            selectionName: "Canelo Álvarez",
          },
          {
            id: "evt-box-main-mw-2",
            label: "2",
            value: 3.85,
            selectionName: "Edgar Berlanga",
          },
        ],
      },
    ],
  },
  {
    id: "evt-tor-edm",
    sportId: "hockey",
    leagueId: "nhl",
    homeTeam: team("tor", "Toronto Maple Leafs", "TOR"),
    awayTeam: team("edm", "Edmonton Oilers", "EDM"),
    startTime: hours(7),
    isLive: false,
    marketsCount: 61,
    markets: [
      {
        key: "match_winner",
        name: "Ganador del partido",
        options: [
          {
            id: "evt-tor-edm-mw-1",
            label: "1",
            value: 2.05,
            selectionName: "Toronto Maple Leafs",
          },
          {
            id: "evt-tor-edm-mw-x",
            label: "X",
            value: 4.1,
            selectionName: "Empate",
          },
          {
            id: "evt-tor-edm-mw-2",
            label: "2",
            value: 2.9,
            selectionName: "Edmonton Oilers",
          },
        ],
      },
    ],
  },
  {
    id: "evt-atp-final",
    sportId: "tennis",
    leagueId: "atp",
    homeTeam: team("alcaraz", "Carlos Alcaraz", "ALC"),
    awayTeam: team("sinner", "Jannik Sinner", "SIN"),
    startTime: hours(2),
    isLive: false,
    marketsCount: 48,
    featured: true,
    markets: [
      {
        key: "match_winner",
        name: "Ganador del partido",
        options: [
          {
            id: "evt-atp-final-mw-1",
            label: "1",
            value: 1.95,
            selectionName: "Carlos Alcaraz",
          },
          {
            id: "evt-atp-final-mw-2",
            label: "2",
            value: 1.85,
            selectionName: "Jannik Sinner",
          },
        ],
      },
    ],
  },
];

export const initialUser: UserProfile = {
  id: "user-demo",
  name: "Alex Rivera",
  email: "alex@oddscrown.demo",
  balance: 2450,
  bonus: 150,
  responsibleGamingLimit: 1000,
};

export const initialTransactions: Transaction[] = [
  {
    id: "tx-1",
    type: "deposit",
    amount: 500,
    label: "Depósito simulado · Tarjeta",
    createdAt: hours(-72),
    status: "completed",
  },
  {
    id: "tx-2",
    type: "bonus",
    amount: 150,
    label: "Bono de bienvenida",
    createdAt: hours(-70),
    status: "completed",
  },
  {
    id: "tx-3",
    type: "bet",
    amount: -120,
    label: "Apuesta combinada #OC-1042",
    createdAt: hours(-48),
    status: "completed",
  },
  {
    id: "tx-4",
    type: "win",
    amount: 276,
    label: "Ganancia apuesta #OC-1042",
    createdAt: hours(-46),
    status: "completed",
  },
  {
    id: "tx-5",
    type: "withdrawal",
    amount: -200,
    label: "Retiro simulado · Cuenta bancaria",
    createdAt: hours(-24),
    status: "pending",
  },
];

export const initialBets: PlacedBet[] = [
  {
    id: "OC-2041",
    createdAt: hours(-6),
    stake: 100,
    totalOdds: 1.8,
    potentialWin: 180,
    status: "open",
    selections: [
      {
        id: "sel-open-1",
        eventId: "evt-rm-mc",
        marketKey: "match_winner",
        marketName: "Resultado final",
        optionId: "evt-rm-mc-mw-1",
        selectionName: "Real Madrid",
        eventLabel: "Real Madrid vs Manchester City",
        odds: 1.8,
      },
    ],
  },
  {
    id: "OC-1988",
    createdAt: hours(-30),
    stake: 50,
    totalOdds: 2.79,
    potentialWin: 139.5,
    status: "won",
    selections: [
      {
        id: "sel-won-1",
        eventId: "evt-ars-tot",
        marketKey: "match_winner",
        marketName: "Resultado final",
        optionId: "evt-ars-tot-mw-1",
        selectionName: "Arsenal",
        eventLabel: "Arsenal vs Tottenham",
        odds: 1.55,
      },
      {
        id: "sel-won-2",
        eventId: "evt-rm-mc",
        marketKey: "match_winner",
        marketName: "Resultado final",
        optionId: "evt-rm-mc-mw-1",
        selectionName: "Real Madrid",
        eventLabel: "Real Madrid vs Manchester City",
        odds: 1.8,
      },
    ],
  },
  {
    id: "OC-1870",
    createdAt: hours(-50),
    stake: 75,
    totalOdds: 3.25,
    potentialWin: 243.75,
    status: "lost",
    selections: [
      {
        id: "sel-lost-1",
        eventId: "evt-bar-atm",
        marketKey: "match_winner",
        marketName: "Resultado final",
        optionId: "evt-bar-atm-mw-2",
        selectionName: "Atlético Madrid",
        eventLabel: "Barcelona vs Atlético Madrid",
        odds: 3.25,
      },
    ],
  },
];

export const promotions: Promotion[] = [
  {
    id: "promo-1",
    title: "Bono de bienvenida 100%",
    description:
      "Duplicamos tu primer depósito simulado hasta $150. Solo para demostración.",
    code: "CROWN100",
    expiresAt: hours(120),
  },
  {
    id: "promo-2",
    title: "Cuota mejorada Champions",
    description:
      "Cuota mejorada en el Real Madrid vs Manchester City para nuevas apuestas.",
    expiresAt: hours(12),
  },
  {
    id: "promo-3",
    title: "Apuesta sin riesgo",
    description:
      "Si tu primera apuesta combinada pierde, te devolvemos el monto en bono (simulado).",
    code: "SAFECROWN",
    expiresAt: hours(72),
  },
];

export const paymentMethods = [
  { id: "card", name: "Tarjeta de crédito/débito", detail: "Visa · Mastercard" },
  { id: "bank", name: "Transferencia bancaria", detail: "1–2 días hábiles" },
  { id: "wallet", name: "Billetera digital", detail: "PayDemo · Instantáneo" },
];

export function getLeague(leagueId: string) {
  return leagues.find((league) => league.id === leagueId);
}

export function getSport(sportId: string) {
  return sports.find((sport) => sport.id === sportId);
}

export function getEvent(eventId: string) {
  return events.find((event) => event.id === eventId);
}
