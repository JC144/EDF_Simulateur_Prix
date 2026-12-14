import test from 'node:test';
import assert from 'node:assert/strict';
import { parse, subscriptionCheck } from '../parsers/plenitude.mjs';
import { row } from './helpers/pdf-row.mjs';

test('Plenifix 1 an accepte la Base seule à 3 kVA et exige les deux options dès 6 kVA', () => {
    const base = ['134,64', '174,36', '0,14154', '0,20659'];
    const hc = ['167,28', '219,15', '0,15382', '0,22133', '0,10587', '0,16379'];
    function doc(withHc3, withHc6 = true) {
        const lines = [
            ["Offre de fourniture d'électricité Plenifix 1 an"], ['€/an'],
            ['3 kVA', ...base, ...(withHc3 ? hc : [])],
            ['6 kVA', ...base, ...(withHc6 ? hc : [])],
            ...[9, 12, 15, 18, 24, 30, 36].map(kva => [kva + ' kVA', ...base, ...hc]),
        ];
        return { pages: [{ items: lines.flatMap((cells, i) => row(700 - 20 * i, 10, cells)) }] };
    }
    const { offers } = parse(doc(false));
    assert.equal(offers['Plenitude - Plenifix 1 an - Base'].subscriptions[3], 14.53);
    const offer = offers['Plenitude - Plenifix 1 an - HP/HC'];
    assert.equal(offer.subscriptions[3], undefined);
    assert.equal(offer.subscriptions[6], 18.2625);
    assert.deepEqual(offer.dayTypes.bleu, { HP: 22.133, HC: 16.379 });
    assert.equal(parse(doc(true)).offers['Plenitude - Plenifix 1 an - HP/HC'].subscriptions[3], 18.2625);
    assert.throws(() => parse(doc(false, false)), /illisible : 6/);
});

test('la période publiée inclut ou exclut son dernier jour pour les deux options de la grille', () => {
    const check = subscriptionCheck();
    const doc = end => ({ pages: [{ items: [
        { x: 0, y: 40, w: 30, str: "Offre de fourniture d'électricité Pleniweb 1 an" },
        { x: 0, y: 20, w: 30, str: 'Grille tarifaire de référence pour toute souscription du 01/10/2026 au 17/11/2026 ' + end },
    ] }] });
    const expected = ['Plenitude - Pleniweb 1 an - Base', 'Plenitude - Pleniweb 1 an - HP/HC'];
    assert.deepEqual(check(doc('non inclus'), '2026-11-16'), []);
    assert.deepEqual(check(doc('non inclus'), '2026-11-17')[0].names, expected);
    assert.deepEqual(check(doc('inclus'), '2026-11-17'), []);
    assert.deepEqual(check(doc('inclus'), '2026-11-18')[0].names, expected);
});
