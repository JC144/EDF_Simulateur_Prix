defineTarif({
    name: "La Belle Energie - Garance",
    offer_type: "Marché",
    lastUpdate: "2026-11-24",
    isCommunity: true,
    subscription_url: "https://labellenergie.fr/offre-electricite-verte/",
    price_url: "https://labellenergie.fr/pdf/grille-tarifaire-la-bellenergie-particuliers.pdf",
    subscriptions: {
        3: 20.53,
        6: 24.26,
        9: 28.28,
        12: 32.16,
        15: 35.8,
        18: 39.54,
        24: 47.54,
        30: 54.87,
        36: 62.28
    },
    dayTypes: { bleu: { price: 19.85 } },
    priceOverrides: {
        3: { bleu: { price: 20.01 } },
        6: { bleu: { price: 20.01 } }
    },
    dayRule: { type: "constant", dayType: "bleu" }
});
