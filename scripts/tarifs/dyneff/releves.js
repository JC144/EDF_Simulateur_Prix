defineTarif({
    name: "Dyneff - Contrat+ Électricité - Base",
    offer_type: "Marché",
    lastUpdate: "2026-11-25",
    isCommunity: true,
    subscription_url: "https://www.dyneff-elec-gaz.fr/particulier/offres-electricite-gaz-particuliers/",
    price_url: "https://www.dyneff-elec-gaz.fr/wp-content/uploads/2026/02/ContratElec_JAN27_BASE_270101-1.pdf",
    subscriptions: {
        3: 12.13,
        4: 12.13,
        5: 12.13,
        6: 15.86,
        7: 15.86,
        8: 15.86,
        9: 19.88,
        10: 19.88,
        11: 19.88,
        12: 23.76,
        13: 23.76,
        14: 23.76,
        15: 27.4,
        16: 27.4,
        17: 27.4,
        18: 31.14,
        19: 31.14,
        20: 31.14,
        21: 31.14,
        22: 31.14,
        23: 31.14,
        24: 39.14,
        25: 39.14,
        26: 39.14,
        27: 39.14,
        28: 39.14,
        29: 39.14,
        30: 46.47,
        31: 46.47,
        32: 46.47,
        33: 46.47,
        34: 46.47,
        35: 46.47,
        36: 53.88
    },
    dayTypes: {
        bleu: {
            price: 21.132
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    }
});

defineTarif({
    name: "Dyneff - Contrat+ Électricité - HP/HC",
    offer_type: "Marché",
    lastUpdate: "2026-11-25",
    isCommunity: true,
    subscription_url: "https://www.dyneff-elec-gaz.fr/particulier/offres-electricite-gaz-particuliers/",
    price_url: "https://www.dyneff-elec-gaz.fr/wp-content/uploads/2026/02/ContratElec_JAN27_HPHC_270101-1.pdf",
    subscriptions: {
        6: 15.8,
        7: 15.8,
        8: 15.8,
        9: 19.7,
        10: 19.7,
        11: 19.7,
        12: 23.5,
        13: 23.5,
        14: 23.5,
        15: 27.01,
        16: 27.01,
        17: 27.01,
        18: 30.69,
        19: 30.69,
        20: 30.69,
        21: 30.69,
        22: 30.69,
        23: 30.69,
        24: 38.21,
        25: 38.21,
        26: 38.21,
        27: 38.21,
        28: 38.21,
        29: 38.21,
        30: 45.82,
        31: 45.82,
        32: 45.82,
        33: 45.82,
        34: 45.82,
        35: 45.82,
        36: 53.76
    },
    dayTypes: {
        bleu: {
            HP: 22.31,
            HC: 16.3
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    hcRanges: "custom"
});

defineTarif({
    name: "Dyneff - Contrat+ Électricité Verte - Base",
    offer_type: "Marché",
    lastUpdate: "2026-08-01",
    isCommunity: true,
    subscription_url: "https://www.dyneff-elec-gaz.fr/particulier/offres-electricite-gaz-particuliers/",
    price_url: "https://www.dyneff-elec-gaz.fr/wp-content/uploads/2026/02/ContratElecVerte_BASE_260801.pdf",
    subscriptions: {
        3: 12.03,
        4: 12.03,
        5: 12.03,
        6: 15.65,
        7: 15.65,
        8: 15.65,
        9: 19.56,
        10: 19.56,
        11: 19.56,
        12: 23.32,
        13: 23.32,
        14: 23.32,
        15: 26.84,
        16: 26.84,
        17: 26.84,
        18: 30.49,
        19: 30.49,
        20: 30.49,
        21: 30.49,
        22: 30.49,
        23: 30.49,
        24: 38.24,
        25: 38.24,
        26: 38.24,
        27: 38.24,
        28: 38.24,
        29: 38.24,
        30: 45.37,
        31: 45.37,
        32: 45.37,
        33: 45.37,
        34: 45.37,
        35: 45.37,
        36: 52.54
    },
    dayTypes: {
        bleu: {
            price: 19.369
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    }
});

defineTarif({
    name: "Dyneff - Contrat+ Électricité Verte - HP/HC",
    offer_type: "Marché",
    lastUpdate: "2026-08-01",
    isCommunity: true,
    subscription_url: "https://www.dyneff-elec-gaz.fr/particulier/offres-electricite-gaz-particuliers/",
    price_url: "https://www.dyneff-elec-gaz.fr/wp-content/uploads/2026/02/ContratElecVerte_HPHC_260801.pdf",
    subscriptions: {
        6: 15.65,
        7: 15.65,
        8: 15.65,
        9: 19.56,
        10: 19.56,
        11: 19.56,
        12: 23.32,
        13: 23.32,
        14: 23.32,
        15: 26.84,
        16: 26.84,
        17: 26.84,
        18: 30.49,
        19: 30.49,
        20: 30.49,
        21: 30.49,
        22: 30.49,
        23: 30.49,
        24: 38.24,
        25: 38.24,
        26: 38.24,
        27: 38.24,
        28: 38.24,
        29: 38.24,
        30: 45.37,
        31: 45.37,
        32: 45.37,
        33: 45.37,
        34: 45.37,
        35: 45.37,
        36: 52.54
    },
    dayTypes: {
        bleu: {
            HP: 19.949,
            HC: 16.334
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    hcRanges: "custom"
});
