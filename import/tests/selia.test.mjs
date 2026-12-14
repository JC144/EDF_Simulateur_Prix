import test from 'node:test';
import assert from 'node:assert/strict';
import { discoverUrl } from '../parsers/selia.mjs';

test('Sélia retrouve la grille avec ou sans date et ignore la fiche descriptive', async t => {
    const prefix = '/wp-content/uploads/2026/12/D-R14-SELIA-SU-25-D-Grille-tarifaire-MCE-vert-fixe';
    const dated = prefix + '-30112026.pdf';
    const previous = prefix + '.pdf';
    let links = [dated];
    t.mock.method(globalThis, 'fetch', async () => new Response(
        '<a href="/Fiche-descriptive-MCE-vert-fixe-30112026.pdf">' +
        links.map(link => `<a href="${link}">`).join('')
    ));
    assert.equal(await discoverUrl(), 'https://www.selia-energies.fr' + dated);
    links = [previous];
    assert.equal(await discoverUrl(), 'https://www.selia-energies.fr' + previous);
    links = [previous, dated];
    await assert.rejects(discoverUrl(), /ambiguë/);
});
