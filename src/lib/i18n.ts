/**
 * Estructura preparada para i18n futuro.
 * La interfaz actual está en español.
 */
export const defaultLocale = "es" as const;

export type Locale = "es" | "en";

export const messages = {
  es: {
    brand: "ODDSCROWN",
    balanceAvailable: "Saldo disponible",
    bonusAvailable: "Bono disponible",
    liveNow: "EN VIVO AHORA",
    seeAll: "Ver todos",
    placeBet: "REALIZAR APUESTA",
    ageNotice: "Debes ser mayor de edad para participar",
    demoNotice: "Dinero ficticio · Solo demostración",
  },
  en: {
    brand: "ODDSCROWN",
    balanceAvailable: "Available balance",
    bonusAvailable: "Available bonus",
    liveNow: "LIVE NOW",
    seeAll: "See all",
    placeBet: "PLACE BET",
    ageNotice: "You must be of legal age to participate",
    demoNotice: "Play money · Demo only",
  },
} as const;

export function t(key: keyof (typeof messages)["es"], locale: Locale = defaultLocale) {
  return messages[locale][key];
}
