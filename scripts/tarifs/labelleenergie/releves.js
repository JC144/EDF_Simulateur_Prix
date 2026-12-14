defineTarif({
    name: "La Belle Energie - Constance avec producteur EnR - Base",
    offer_type: "Marché",
    lastUpdate: "2026-11-24",
    isCommunity: true,
    subscription_url: "https://labellenergie.fr/offre-electricite-verte/",
    price_url: "https://labellenergie.fr/pdf/grille-tarifaire-la-bellenergie-particuliers.pdf",
    subscriptions: {
        3: 18.13,
        6: 21.86,
        9: 25.88,
        12: 29.76,
        15: 33.4,
        18: 37.14,
        24: 45.14,
        30: 52.47,
        36: 59.88
    },
    dayTypes: {
        bleu: {
            price: 20.85
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    priceOverrides: {
        3: {
            bleu: {
                price: 21.01
            }
        },
        6: {
            bleu: {
                price: 21.01
            }
        }
    }
});

defineTarif({
    name: "La Belle Energie - Constance avec producteur EnR - HP/HC",
    offer_type: "Marché",
    lastUpdate: "2026-11-24",
    isCommunity: true,
    subscription_url: "https://labellenergie.fr/offre-electricite-verte/",
    price_url: "https://labellenergie.fr/pdf/grille-tarifaire-la-bellenergie-particuliers.pdf",
    subscriptions: {
        6: 21.86,
        9: 26.16,
        12: 30.13,
        15: 33.86,
        18: 37.7,
        24: 45.88,
        30: 53.4,
        36: 60.99
    },
    dayTypes: {
        bleu: {
            HP: 22.42,
            HC: 16.89
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    hcRanges: "custom"
});

defineTarif({
    name: "La Belle Energie - Garance avec producteur EnR - Base",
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
    dayTypes: {
        bleu: {
            price: 20.85
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    priceOverrides: {
        3: {
            bleu: {
                price: 21.01
            }
        },
        6: {
            bleu: {
                price: 21.01
            }
        }
    }
});

defineTarif({
    name: "La Belle Energie - Garance avec producteur EnR - HP/HC",
    offer_type: "Marché",
    lastUpdate: "2026-11-24",
    isCommunity: true,
    subscription_url: "https://labellenergie.fr/offre-electricite-verte/",
    price_url: "https://labellenergie.fr/pdf/grille-tarifaire-la-bellenergie-particuliers.pdf",
    subscriptions: {
        6: 24.26,
        9: 28.56,
        12: 32.53,
        15: 36.26,
        18: 40.1,
        24: 48.28,
        30: 55.8,
        36: 63.39
    },
    dayTypes: {
        bleu: {
            HP: 22.42,
            HC: 16.89
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    hcRanges: "custom"
});

defineTarif({
    name: "La Belle Energie - Prudence avec producteur EnR - Base",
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
    dayTypes: {
        bleu: {
            price: 20.85
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    priceOverrides: {
        3: {
            bleu: {
                price: 21.01
            }
        },
        6: {
            bleu: {
                price: 21.01
            }
        }
    }
});

defineTarif({
    name: "La Belle Energie - Prudence avec producteur EnR - HP/HC",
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
    dayTypes: {
        bleu: {
            HP: 22.42,
            HC: 16.89
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    hcRanges: "custom"
});
