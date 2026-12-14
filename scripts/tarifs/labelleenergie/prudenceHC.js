defineTarif({
    name: "La Belle Energie - Prudence HC",
    offer_type: "Marché",
    lastUpdate: "2026-11-24",
    isCommunity: true,
    subscription_url: "https://labellenergie.fr/offre-electricite-verte/",
    price_url: "https://labellenergie.fr/pdf/grille-tarifaire-la-bellenergie-particuliers.pdf",
    subscriptions: {
        6: 19.46,
        9: 23.76,
        12: 27.73,
        15: 31.46,
        18: 35.3,
        24: 43.48,
        30: 51,
        36: 58.59
    },
    dayTypes: { bleu: { HP: 21.42, HC: 15.89 } },
    dayRule: { type: "constant", dayType: "bleu" },
    hcRanges: [{ from: "22:00", to: "24:00" }, { from: "00:00", to: "06:00" }]
});
