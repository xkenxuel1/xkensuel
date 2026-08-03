# ODDSCROWN

App PWA de apuestas deportivas (demo con dinero ficticio) construida con Next.js (App Router) + TypeScript, Tailwind CSS v4, Zustand y Lucide/Recharts. Los datos son simulados (`src/data/mock.ts`); no requiere API key ni backend para funcionar.

## Cursor Cloud specific instructions

- Node 20+ es requerido; el VM trae Node 22 y npm 10, que funcionan sin cambios.
- Comandos estándar (ver `package.json` / `README.md`): `npm run dev` (servidor de desarrollo en `http://localhost:3000`), `npm run build`, `npm run start`, `npm run lint`.
- La app corre sin credenciales: permite apostar como invitado con saldo ficticio, así que no se necesita login ni secrets para probar el flujo principal (seleccionar cuota → boleto → monto → "Realizar apuesta" → confirmar → aparece en "Mis apuestas").
- `THE_ODDS_API_KEY` y `NEXT_PUBLIC_API_URL` en `.env.local` son opcionales y solo para una integración futura con The Odds API (`src/services/oddsApi.ts`); la demo no los necesita.
- El estado de usuario/boleto se persiste en LocalStorage vía Zustand, por lo que las apuestas colocadas sobreviven a recargas del navegador (pero no entre navegadores distintos).
