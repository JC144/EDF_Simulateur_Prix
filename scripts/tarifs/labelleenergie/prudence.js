defineTarif({
    name: "La Belle Energie - Prudence",
    offer_type: "Marché",
    lastUpdate: "2026-11-24",
    isCommunity: true,
    subscription_url: "https://labellenergie.fr/offre-electricite-verte/",
    price_url: "https://labellenergie.fr/pdf/grille-tarifaire-la-bellenergie-particuliers.pdf",
    subscriptions: {
        3: 15.73,
        6: 19.46,
        9: 23.48,
        12: 27.36,
        15: 31,
        18: 34.74,
        24: 42.74,
        30: 50.07,
        36: 57.48
    },
    dayTypes: { bleu: { price: 19.85 } },
    priceOverrides: {
        3: { bleu: { price: 20.01 } },
        6: { bleu: { price: 20.01 } }
    },
    dayRule: { type: "constant", dayType: "bleu" }
});
