import test from 'node:test';
import assert from 'node:assert/strict';
import { discoverUrl, parse } from '../parsers/dyneff.mjs';
import { row } from './helpers/pdf-row.mjs';

const site = 'https://www.dyneff-elec-gaz.fr';
const base = site + '/ContratElec_JAN27_BASE_270101-1.pdf';
const hc = site + '/ContratElec_JAN27_HPHC_270101-1.pdf';
const green = site + '/ContratElecVerte_JAN27_HPHC_270101.pdf';

test('Dyneff retrouve la même offre et la même option sur la fiche des particuliers', async t => {
    const pages = [];
    t.mock.method(globalThis, 'fetch', async page => {
        pages.push(page);
        const links = [base, hc, green, '/ContratElec-pro_JAN27_BASE_270101-1.pdf'];
        return new Response(links.map(url => `<a href="${url}">`).join(''));
    });
    assert.equal(await discoverUrl(site + '/ContratElec_BASE_260801.pdf'), base);
    assert.equal(await discoverUrl(hc), hc);
    assert.equal(await discoverUrl(site + '/ContratElecVerte_HPHC_260801.pdf'), green);
    assert.deepEqual(pages, [
        site + '/offres/contrat-electricite/', site + '/offres/contrat-electricite/',
        site + '/offres/contrat-electricite-verte/',
    ]);
    await assert.rejects(discoverUrl(site + '/ContratElecVerte_BASE_260801.pdf'), { code: 'GRID_NOT_LISTED' });
});

function grid(lines, date = '25/11/2026') {
    const header = [
        ['Date émission de l’offre : ' + date], ['TARIFS DYNEFF ELECTRICITE'],
        ['Mensuel (€)', 'DYNEFF'], ['HTT', 'TTC', 'HTT', 'TTC'],
    ];
    const items = [...header, ...lines].flatMap((cells, i) => row(700 - 20 * i, 10, cells));
    return { pages: [{ items }] };
}

test('Dyneff lit la date imprimée et le prix TTC sans colonne TRV', () => {
    const lines = [['Entre 0 et 35', '9,22', '12,13', '0,14548', '0,21132'], ['36', '39,71', '53,88']];
    const { gridDate, offers } = parse(grid(lines), base);
    assert.equal(gridDate, '2026-11-25');
    const offer = offers['Dyneff - Contrat+ Électricité - Base'];
    assert.equal(offer.dayTypes.bleu.price, 21.132);
    assert.equal(offer.subscriptions[3], 12.13);
    assert.equal(offer.subscriptions[36], 53.88);
    lines[0].pop();
    assert.throws(() => parse(grid(lines), base), /incomplètes/);
});

test('Dyneff lit les cellules HP et HC alignées sur une tranche ou entre deux tranches', () => {
    const lines = [
        ['Heures pleines / Heures creuses'], ['Entre 6 et 35', '11,89', '15,80'],
        ['HP : 0,15530', 'HP : 0,22310'], ['HC : 0,10521', 'HC : 0,16300'], ['36', '39,61', '53,76'],
    ];
    const offer = parse(grid(lines), hc).offers['Dyneff - Contrat+ Électricité - HP/HC'];
    assert.deepEqual(offer.dayTypes.bleu, { HP: 22.31, HC: 16.3 });
    assert.equal(offer.subscriptions[6], 15.8);
    const aligned = [lines[0], [...lines[1], ...lines[2]], [...lines[4], ...lines[3]]];
    const parsed = parse(grid(aligned, '01/01/2027'), green);
    assert.equal(parsed.gridDate, '2027-01-01');
    assert.deepEqual(parsed.offers['Dyneff - Contrat+ Électricité Verte - HP/HC'], offer);
    assert.throws(() => parse(grid(lines.toSpliced(2, 1)), hc), /Ordre/);
});
