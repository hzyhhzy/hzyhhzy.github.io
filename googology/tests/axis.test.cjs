// Run with node --test googology/tests/axis.test.cjs. No network or browser needed.
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const scope = vm.createContext({ katex: require('../lib/katex/katex.min.js') });
scope.window = scope;
for (const file of ['markup', 'data-axis', 'entries-classic', 'entries-frontier', 'guide', 'data-code']) {
    const filename = path.join(root, 'js', file + '.js');
    vm.runInContext(fs.readFileSync(filename, 'utf8'), scope, { filename });
}
const { axis, entries, markup, guide, code } = scope.GOOG;
const byId = new Map(entries.map(e => [e.id, e]));

test('one axis with ordered landmarks, unique anchors and valid intervals', () => {
    assert.equal(byId.size, entries.length);
    assert.equal(axis.lanes, undefined);
    let last = -Infinity;
    const legacy = new Map();
    for (const [id] of axis.marks) {
        const e = byId.get(id);
        assert.ok(e.x > last && e.tier === 0, id);
        last = e.x;
    }
    for (const e of entries) {
        assert.equal(e.lane, undefined, e.id);
        assert.ok(e.x >= axis.min && e.x <= axis.max && axis.kinds[e.kind], e.id);
        for (const id of e.old || []) {
            assert.equal(legacy.has(id), false, 'duplicate item-' + id);
            legacy.set(id, e.id);
        }
        if (e.band) {
            const [a, b] = e.band.map(id => byId.get(id).x);
            assert.ok(a < e.x && e.x < b, e.id);
        }
    }
    assert.equal(legacy.get(132), 'pi21-ca0');
    assert.equal(legacy.get(133), 'blbms');
    assert.deepEqual([...byId.get('btbms').band], ['e0mn', 'pi22-ca0']);
    assert.deepEqual(byId.get('btbms').band, byId.get('blbms').band);
});

test('PTO is primary and iBLP addresses identify strict initial segments', () => {
    for (const id of ['epsilon0', 'bo', 'tsso', 'bms-limit', 'pi21-ca0', 'pi22-ca0', 'z3',
        'z-omega', 'zermelo', 'zfc', 'huge', 'zfc-i3', 'zfc-i0']) {
        assert.match(byId.get(id).label, /\\PTO\(/, id);
        assert.equal(byId.get(id).side, 'up');
    }
    const addresses = entries.filter(e => e.address).sort((a, b) => a.x - b.x);
    assert.deepEqual(Array.from(addresses, e => e.address), ['01', '022', '023', '02', '0302', '0303', '030']);
    assert.equal(byId.get('iblp').x, byId.get('z3').x);
    assert.equal(byId.get('iblp').address, '030');
    assert.equal(byId.get('tsso').sub, 'TSSO');
    assert.equal(byId.get('bms-limit').sub, 'BMS 极限');
    assert.equal(code['free-return'].source.split('\n').length, 11);
    assert.ok(byId.get('free-return').facts.some(([status]) => status === 'paper'));
});

test('every label, table, fact, program and guide link renders', () => {
    for (const e of [...entries, { id: 'guide', ...guide }]) {
        const parts = [e.label, e.title, e.sub, ...(e.reps || []).map(r => r[1])];
        for (const [status, line] of e.facts || []) {
            assert.ok(axis.status[status], e.id);
            parts.push(line);
        }
        const html = parts.filter(Boolean).map(markup.inline).join('') + markup.block(e.body);
        assert.doesNotMatch(html, /katex-error|\u0001|\u0003|\]\(#/, e.id);
        for (const [, id] of html.matchAll(/data-goto="([^"]+)"/g)) {
            assert.ok(byId.has(id), e.id + ' → ' + id);
        }
        for (const key of e.code || []) { assert.ok(code[key]?.source, e.id + ' → ' + key); }
        for (const [, url] of e.links || []) {
            if (!url.startsWith('https://')) { assert.ok(fs.existsSync(path.resolve(root, url)), url); }
        }
    }
});
