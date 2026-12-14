defineTarif({
    name: "Sélia - Mon Contrat Élec Vert Fixe (Deux-Sèvres) - Base",
    eligibility: "La fourniture dépend de la commune de résidence dans les Deux-Sèvres.",
    offer_type: "Marché",
    lastUpdate: "2026-11-30",
    isCommunity: true,
    subscription_url: "https://www.selia-energies.fr/offre-elec-vert-fixe/",
    price_url: "https://www.selia-energies.fr/wp-content/uploads/2026/12/D-R14-SELIA-SU-25-D-Grille-tarifaire-MCE-vert-fixe-30112026.pdf",
    subscriptions: {
        3: 12.13,
        6: 15.86,
        9: 19.88,
        12: 23.76,
        15: 27.4,
        18: 31.14,
        24: 39.14,
        30: 46.47,
        36: 53.88
    },
    dayTypes: {
        bleu: {
            price: 29.88
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    priceOverrides: {
        3: {
            bleu: {
                price: 30.13
            }
        },
        6: {
            bleu: {
                price: 30.13
            }
        }
    }
});

defineTarif({
    name: "Sélia - Mon Contrat Élec Vert Fixe (Deux-Sèvres) - HP/HC",
    eligibility: "La fourniture dépend de la commune de résidence dans les Deux-Sèvres.",
    offer_type: "Marché",
    lastUpdate: "2026-11-30",
    isCommunity: true,
    subscription_url: "https://www.selia-energies.fr/offre-elec-vert-fixe/",
    price_url: "https://www.selia-energies.fr/wp-content/uploads/2026/12/D-R14-SELIA-SU-25-D-Grille-tarifaire-MCE-vert-fixe-30112026.pdf",
    subscriptions: {
        6: 16.05,
        9: 20.16,
        12: 24.13,
        15: 27.86,
        18: 31.7,
        24: 39.88,
        30: 47.4,
        36: 54.99
    },
    dayTypes: {
        bleu: {
            HP: 32.43,
            HC: 23.46
        }
    },
    dayRule: {
        type: "constant",
        dayType: "bleu"
    },
    hcRanges: "custom"
});
