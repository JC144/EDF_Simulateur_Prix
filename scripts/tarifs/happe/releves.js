defineTarif({
    name: "Happ-e - Électricité 1 an - Base",
    offer_type: "Marché",
    lastUpdate: "2026-12-01",
    isCommunity: true,
    subscription_url: "https://particuliers.engie.fr/content/dam/happe-public/pdf/fiche_descriptive_offre_%C3%A9lectricit%C3%A9_fixe_happ-e.pdf",
    price_url: "https://particuliers.engie.fr/content/dam/happe-public/pdf/grille_tarifaire.pdf",
    subscriptions: {
        3: 12.20833333,
        6: 16.145,
        9: 20.08083333,
        12: 24.0175,
        15: 27.95416667,
        18: 31.89,
        24: 39.76333333,
        30: 47.63583333,
        36: 55.50916667
    },
    dayTypes: {
        bleu: {
            price: 29.204
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    }
});

defineTarif({
    name: "Happ-e - Électricité 1 an - HP/HC",
    offer_type: "Marché",
    lastUpdate: "2026-12-01",
    isCommunity: true,
    subscription_url: "https://particuliers.engie.fr/content/dam/happe-public/pdf/fiche_descriptive_offre_%C3%A9lectricit%C3%A9_fixe_happ-e.pdf",
    price_url: "https://particuliers.engie.fr/content/dam/happe-public/pdf/grille_tarifaire.pdf",
    subscriptions: {
        6: 17.8625,
        9: 22.65833333,
        12: 27.45333333,
        15: 32.24916667,
        18: 37.045,
        24: 46.63583333,
        30: 56.22666667,
        36: 65.8175
    },
    dayTypes: {
        bleu: {
            HP: 30.101,
            HC: 25.775
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    hcRanges: "custom"
});

defineTarif({
    name: "Happ-e - Électricité 1 an VertÉlec+ - Base",
    offer_type: "Marché",
    lastUpdate: "2026-12-01",
    isCommunity: true,
    subscription_url: "https://particuliers.engie.fr/content/dam/happe-public/pdf/fiche_descriptive_offre_%C3%A9lectricit%C3%A9_fixe_happ-e.pdf",
    price_url: "https://particuliers.engie.fr/content/dam/happe-public/pdf/grille_tarifaire.pdf",
    subscriptions: {
        3: 15.19833333,
        6: 19.135,
        9: 23.07083333,
        12: 27.0075,
        15: 30.94416667,
        18: 34.88,
        24: 42.75333333,
        30: 50.62583333,
        36: 58.49916667
    },
    dayTypes: {
        bleu: {
            price: 29.204
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    }
});

defineTarif({
    name: "Happ-e - Électricité 1 an VertÉlec+ - HP/HC",
    offer_type: "Marché",
    lastUpdate: "2026-12-01",
    isCommunity: true,
    subscription_url: "https://particuliers.engie.fr/content/dam/happe-public/pdf/fiche_descriptive_offre_%C3%A9lectricit%C3%A9_fixe_happ-e.pdf",
    price_url: "https://particuliers.engie.fr/content/dam/happe-public/pdf/grille_tarifaire.pdf",
    subscriptions: {
        6: 20.8525,
        9: 25.64833333,
        12: 30.44333333,
        15: 35.23916667,
        18: 40.035,
        24: 49.62583333,
        30: 59.21666667,
        36: 68.8075
    },
    dayTypes: {
        bleu: {
            HP: 30.101,
            HC: 25.775
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    hcRanges: "custom"
});
