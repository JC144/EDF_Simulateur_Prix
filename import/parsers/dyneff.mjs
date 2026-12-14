import { buildLines } from '../lib/pdf-text.mjs';
import { gridRow } from '../lib/residential-grid.mjs';
import { buildOffer } from '../lib/table.mjs';
import { findNumericDate } from '../lib/dates.mjs';
import { discoverPdf } from '../lib/catalog-link.mjs';

// Le millésime du fichier (JAN27, par exemple) peut différer de la date imprimée.
export const deferUntilGridDate = true;

function gridPattern(name, option) {
    return new RegExp(String.raw`/(${name})(?:_[a-z]{3,4}\d{2})?_(${option})_\d{6}(?:-\d+)?\.pdf$`, 'i');
}

function family(url) {
    const match = gridPattern('ContratElec(?:Verte)?', 'HPHC|BASE').exec(new URL(url).pathname);
    if (!match) throw new Error('Contrat Dyneff inconnu');
    return match;
}

export function discoverUrl(url) {
    const [, name, option] = family(url);
    const slug = /verte/i.test(name) ? 'contrat-electricite-verte' : 'contrat-electricite';
    return discoverPdf(`https://www.dyneff-elec-gaz.fr/offres/${slug}/`, gridPattern(name, option));
}

export function parse(doc, url) {
    const [, name, option] = family(url);
    const hc = option.toUpperCase() === 'HPHC';
    const lines = buildLines(doc.pages[0].items);
    const text = lines.map(line => line.text).join('\n');
    const dateLine = lines.find(line => /Date émission de l['’]offre/i.test(line.text));
    const gridDate = findNumericDate(dateLine?.text ?? '');
    // Les anciennes grilles intercalaient les prix du TRV avant ceux de Dyneff.
    const withTrv = /\b(?:EDF TRVE|TRV EDF)\b/.test(text);
    const header = withTrv ? 'HTT\tTTC\tHTT\tTTC\tHTT\tTTC' : 'HTT\tTTC\tHTT\tTTC';
    if (!gridDate || !/TARIFS DYNEFF ELECTRICITE/.test(text) || !/\tDYNEFF\*?$/m.test(text) || !lines.some(line => line.text === header)
        || hc !== /Heures pleines\s*\/\s*Heures creuses/i.test(text)) throw new Error('Grille résidentielle Dyneff inattendue');
    const bands = [];
    const rates = [];
    for (const { cells } of lines) {
        const band = /^(Entre \d+ et \d+|36)$/.test(cells[0]);
        if (band) {
            if (cells.length < 3) throw new Error('Abonnement Dyneff incomplet');
            bands.push(cells);
            if (cells.length === 3) continue;
        } else if (!hc || !/^(HP|HC)\s*:/.test(cells[0])) {
            continue;
        }
        // Les cellules fusionnées HP et HC peuvent tomber entre deux tranches.
        const prices = band ? cells.slice(3) : cells;
        if (prices.length !== (withTrv ? 4 : 2)) throw new Error('Colonnes de prix Dyneff incomplètes');
        const period = rates.length === 0 ? 'HP' : 'HC';
        if (hc && !prices.every(c => c.startsWith(period))) throw new Error('Ordre des prix HP/HC inattendu');
        rates.push(prices.at(-1).replace(/^(HP|HC)\s*:\s*/, ''));
    }
    if (rates.length !== (hc ? 2 : 1)) throw new Error('Prix Dyneff TTC incomplets');
    const rows = [];
    for (const [interval,, monthly] of bands) {
        const [min, max = min] = interval.match(/\d+/g).map(Number);
        for (let kva = Math.max(3, min); kva <= max; kva++) {
            if (kva !== (rows.at(-1)?.kva ?? (hc ? 5 : 2)) + 1) throw new Error('Tranches Dyneff discontinues');
            rows.push(gridRow(kva, monthly, ...rates));
        }
    }
    if (rows.at(-1)?.kva !== 36) throw new Error('Dernière puissance Dyneff manquante');
    const label = 'Dyneff - Contrat+ Électricité' + (/verte/i.test(name) ? ' Verte' : '') + (hc ? ' - HP/HC' : ' - Base');
    return { gridDate, offers: { [label]: buildOffer(rows, hc ? [['bleu.HP'], ['bleu.HC']] : [['bleu.price']]) } };
}
