# ODDSCROWN

App de apuestas deportivas premium (PWA) con apariencia nativa. Demo funcional con dinero ficticio, boleto de apuestas en tiempo real y datos simulados listos para conectar The Odds API.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS
- Zustand (boleto, usuario, preferencias + LocalStorage)
- Lucide React
- Recharts
- PWA (`manifest`, iconos, standalone, metadata iOS)

## Requisitos

- Node.js 20+
- npm 10+

## Instalación

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run start` | Servir build |
| `npm run lint` | ESLint |

## PWA / App instalable

1. Abre la app en Chrome/Safari (móvil o escritorio).
2. Usa “Añadir a pantalla de inicio” / Install.
3. Se abre en modo `standalone` con tema `#111111`.

## The Odds API (futuro)

Configura solo en servidor:

```env
THE_ODDS_API_KEY=
NEXT_PUBLIC_API_URL=
```

El adaptador está en `src/services/oddsApi.ts`. No uses la clave privada en el frontend.

## Rutas

- `/` Inicio
- `/live` En vivo
- `/sports` Deportes
- `/sports/[sport]` Deporte
- `/event/[id]` Mercados del evento
- `/bets` Mis apuestas
- `/wallet` Billetera
- `/promotions` Bonos
- `/search` Buscar
- `/account` Cuenta
- `/login` / `/register`

## Aviso legal de la demo

Debes ser mayor de edad para participar. Esta versión no procesa dinero real ni almacena información bancaria.
