// Run with node --test googology/tests/axis.test.cjs. No network or browser needed.
const assert = require('node:assert/strict');
const test = require('node:test');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const scope = vm.createContext({ katex: require('../lib/katex/katex.min.js') });
scope.window = scope;
for (const file of ['markup', 'data-axis', 'entries-classic', 'entries-frontier', 'entries-theory', 'guide', 'data-code']) {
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

test('PTO is primary and iBLP is a regular notation entry', () => {
    for (const id of ['epsilon0', 'bo', 'tsso', 'bms-limit', 'pi21-ca0', 'pi22-ca0', 'z3',
        'z-omega', 'zermelo', 'zfc', 'huge', 'zfc-i3', 'zfc-i0']) {
        assert.match(byId.get(id).label, /\\PTO\(/, id);
        assert.equal(byId.get(id).side, 'up');
    }
    assert.ok(entries.every(e => e.address === undefined));
    assert.equal(byId.get('iblp').x, byId.get('z3').x);
    assert.equal(byId.get('iblp').label, 'iBLP (030)');
    assert.equal(byId.get('tsso').sub, 'TSSO');
    assert.equal(byId.get('bms-limit').sub, 'BMS 极限');
    for (const id of ['pi21-ca0', 'pi22-ca0']) {
        assert.equal(byId.get(id).sub, undefined);
    }
});

test('common notation labels stand out and share a position with their PTO', () => {
    const { labelType } = scope.GOOG;
    for (const id of ['epsilon0', 'bo', 'bms-limit']) {
        const e = byId.get(id);
        assert.equal(e.tier, 0);
        assert.equal(labelType(e), 'pto');
        assert.equal(labelType(e, true), 'ordinal');
    }
    assert.ok(byId.get('iblp').emphasis);
    assert.equal(labelType(byId.get('iblp')), 'ordinal');
    for (const id of ['tree3', 'laver-table', 'q5']) {
        assert.equal(labelType(byId.get(id)), 'number');
    }
    const free = entries.filter(e => e.id.startsWith('free-return'));
    assert.deepEqual(Array.from(free, e => e.label), ['Free Return', 'ω-Free Return']);
    for (const e of free) {
        assert.equal(e.side, 'down');
        assert.equal(labelType(e), 'ordinal');
        assert.equal(e.tier, byId.get('blbms').tier);
        assert.equal(e.focus, byId.get('blbms').focus);
    }
    assert.equal(byId.get('z-rank-union').tier, byId.get('free-return-omega').tier);
    for (const id of ['dqdn', 'lty', 'lty-1']) {
        assert.equal(byId.get(id).tier, 4, id);
    }
    assert.equal(byId.get('free-return').x, byId.get('z-omega').x);
    assert.deepEqual([...byId.get('free-return').code], ['free-return-zw']);
    assert.deepEqual([...byId.get('free-return-omega').code], ['free-return']);
    assert.match(code['free-return-zw'].source, /for k, B, f in A/);
    assert.match(code['free-return'].source, /for \(k, _\), B, f in A/);
    assert.equal(code['free-return'].source.split('\n').length, 11);
    assert.ok(byId.get('free-return').facts.some(([status]) => status === 'paper'));
});

test('upper labels pair PTO with names and keep concrete constructions below', () => {
    const { axisLabels, labelType } = scope.GOOG;
    const labels = axisLabels(entries);
    const pairs = labels.filter(it => it.name);
    assert.deepEqual(Array.from(pairs, it => it.e.id).sort(),
        ['bho', 'bms-limit', 'bo', 'epsilon0', 'gamma0', 'sso', 'tsso', 'weak-tr']);
    for (const { e, name, side } of pairs) {
        assert.equal(side, 'up');
        assert.equal(e.x, name.x);
        assert.equal(labelType(e), 'pto');
        assert.equal(labelType(name, true), 'ordinal');
        if (e !== name) { assert.equal(name.nameFor, e.id); }
    }
    for (const e of entries) {
        const main = labels.filter(it => !it.sub && (it.e === e || it.name === e));
        assert.equal(main.length, 1, e.id);
        assert.equal(main[0].side, e.side);
        if (e.label.includes('\\PTO') || e.kind === 'theory' || e.definition) {
            assert.equal(e.side, 'up', e.id);
        } else if (['func', 'notation', 'topic'].includes(e.kind) || e.label.startsWith('$Y(')) {
            assert.equal(e.side, 'down', e.id);
        }
        if (e.sub) {
            const subs = labels.filter(it => it.sub && it.e === e);
            const expected = ['bms-limit', 'y-limit'].includes(e.id) ? ['down'] : [];
            assert.deepEqual(Array.from(subs, it => it.side), expected, e.id);
        }
    }
});

test('KP to Z3 reveals both comprehension levels only when they have separate rows', () => {
    const { placeInColumn } = scope.GOOG;
    const ids = ['kp-omega1', 'pi21-ca0', 'pi22-ca0', 'z3'];
    const levels = ids.map(id => byId.get(id));
    assert.deepEqual(levels.map(e => e.tier), [0, 2, 2, 0]);
    for (const id of ['y-1343', 'y-14', 'y-15', 'omega-y', 'e0mn']) {
        assert.ok(byId.get(id).tier > levels[1].tier, id);
    }
    const step = axis.tierZoom[2] / 2;
    const column = [];
    for (const e of levels) {
        const anchor = 30 + (e.x - levels[0].x) * step;
        const item = { span: 30 };
        assert.ok(placeInColumn(column, item, anchor, step + 60, 6));
        assert.equal(item.left + item.span / 2, anchor);
    }
    // At a smaller zoom two distinct points can be just 22 px apart.
    const crowded = [];
    assert.equal(placeInColumn(crowded, { span: 30 }, 10, 200, 6), false);
    assert.ok(placeInColumn(crowded, { span: 30 }, 70, 200, 6));
    assert.equal(placeInColumn(crowded, { span: 30 }, 92, 200, 6), false);
    assert.equal(crowded[0].left, 55);
    assert.ok(placeInColumn(crowded, { span: 30 }, 70, 200, 6));
    assert.deepEqual(crowded.map(b => b.left), [37, 73]);
});

test('named landmarks give definitions and leave programs to their notation entries', () => {
    for (const id of ['googol', 'googolplex', 'epsilon0', 'zeta0', 'gamma0', 'svo', 'lvo', 'bho',
        'bo', 'tfb', 'ebo', 'sso', 'lro', 'tsso', 'sho', 'lrpo']) {
        const e = byId.get(id);
        assert.ok(e.definition, id);
        assert.ok(!e.body && !e.code && !e.facts, id);
    }
    assert.ok(byId.get('prss').code.includes('prss-hh'));
});

test('SHO and LRPO / S🎄O have their own entries above their respective marks', () => {
    for (const [id, anchor] of [['sho', 'bms-limit'], ['lrpo', 'weak-tr']]) {
        const e = byId.get(id);
        assert.equal(e.kind, 'ordinal');
        assert.equal(e.side, 'up');
        assert.equal(e.x, byId.get(anchor).x);
        assert.ok(byId.get(anchor).body.includes('](#' + id + ')'));
        assert.ok(e.definition.includes('](#' + anchor + ')'));
        assert.ok(!e.reps);
    }
    assert.equal(byId.get('sho').label, 'SHO');
    assert.equal(byId.get('lrpo').label, 'LRPO / S🎄O');
    assert.equal(byId.get('lrpo').pos, 'guess');
    for (const alias of ['SHO', 'LRPO', 'S🎄O', '圣诞树']) {
        const owners = entries.filter(e => e.label === alias || e.aliases?.includes(alias));
        assert.deepEqual(Array.from(owners, e => e.id), [alias === 'SHO' ? 'sho' : 'lrpo']);
    }
});

test('SRD shares its comparison table and mark with weak recursion', () => {
    const srd = byId.get('srd'), theory = byId.get('weak-tr');
    assert.equal(srd.side, 'down');
    assert.equal(srd.tier, byId.get('btbms').tier);
    assert.equal(srd.pos, 'guess');
    assert.equal(theory.side, 'up');
    assert.equal(theory.x, srd.x);
    assert.equal(markup.plain(theory.label), 'PTO(weak Pi^2_0-TR_0)');
    assert.deepEqual(srd.reps, theory.reps);
    assert.equal(srd.reps.length, 4);
    for (const term of ['S🎄O', 'LRPO', 'Y(1,3,4,2,5,8,10,4,9,14,17,10)', '()(1^(2,1))(2)']) {
        const matches = entries.filter(e => e.reps?.some(([, val]) => markup.plain(val).includes(term)));
        assert.deepEqual(Array.from(matches, e => e.id).sort(), ['srd', 'weak-tr']);
    }
    for (const [a, b] of [[srd, theory], [theory, srd]]) {
        assert.ok(a.facts.some(([status, s]) => status === 'conj' && s.includes('](#' + b.id + ')')));
    }
});

test('PTO labels name the theories without paper-specific shorthand', () => {
    const label = id => markup.plain(byId.get(id).label);
    assert.equal(label('y-limit'), 'PTO(Pi^2_0-TR_0 on (WO,<_ot))');
    assert.equal(byId.get('y-limit').sub, 'Y 序列');
    assert.match(label('z-rank-union'), /bigcup.*Z\+V/);
    assert.match(label('z-rank-uniform'), /Z\+forall.*exists V/);
    for (let n = 1; n <= 4; n++) {
        assert.equal(label('collection-' + n), 'PTO(Z+Pi_' + n + '-Collection)');
    }
    for (const [id, name] of [
        ['sso', 'Reflection'], ['kp-omega1', 'exists'], ['subtle', 'k-subtle'],
        ['inaccessible', 'Inaccessible'], ['weakly-compact', 'Weakly Compact'],
        ['measurable', 'Measurable'], ['supercompact', 'Supercompact'],
        ['extendible', 'Extendible'], ['wa', 'Wholeness Axiom'], ['i3-iterable', 'Iterable'],
        ['sigma13-embedding', 'elementary'], ['i0-class', 'proper class of'],
        ['ue-sharp', 'Ultraexacting'], ['reinhardt', 'NBG-AC+Reinhardt']
    ]) {
        assert.ok(label(id).includes(name), id);
    }
});

test('huge landmarks distinguish the scheme and both quantifier orders', () => {
    for (const [id, prefix, alias] of [
        ['huge', '', 'T_H'],
        ['huge-u1', 'forallnexistskappa', 'U_1'],
        ['huge-u2', 'existskappaforalln', 'U_2']
    ]) {
        const e = byId.get(id);
        const label = markup.plain(e.label).replace(/[\s,;]/g, '');
        assert.equal(label, 'PTO(ZFC+' + prefix + 'n-huge' + (prefix ? '(kappa)' : '') + ')');
        assert.ok(e.aliases.includes(alias), id);
    }
});

test('high theory landmarks, aligned applications and ordered finite endpoints', () => {
    const x = id => byId.get(id).x;
    const high = ['bms-limit', 'kp-omega1', 'z3', 'z-omega', 'kp-power', 'zfc', 'woodin', 'zfc-i3', 'zfc-i0', 'berkeley'];
    assert.deepEqual(high.map(x), [4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
    assert.equal(axis.theoryStart, x('kp-omega1'));
    assert.deepEqual(Array.from(axis.marks, ([id]) => x(id)), Array.from({length: 16}, (_, i) => i));
    for (const id of high) {
        assert.match(byId.get(id).label, /\\PTO\(/, id);
        assert.equal(byId.get(id).tier, 0);
    }
    for (const [id, theory] of [['loader', 'z-omega'], ['dqdn', 'z-omega'], ['laver-table', 'huge'],
        ['free-return-omega', 'z-rank-union']]) {
        assert.equal(x(id), x(theory), id);
        assert.equal(byId.get(id).pos, 'guess', id);
    }
    function checkOrder(ids) {
        ids.slice(1).forEach((id, i) => assert.ok(x(ids[i]) < x(id), id));
    }
    checkOrder(['bms-limit', 'tbms', 'srd', 'y-1343', 'y-14', 'y-15', 'y-limit', 'omega-y', 'e0mn',
        'kp-omega1', 'btbms', 'pi21-ca0', 'blbms', 'pi22-ca0', 'z3']);
    checkOrder(['z-omega', 'zermelo', 'z-rank', 'z-rank-3',
        'z-rank-4', 'z-rank-union', 'z-rank-uniform', 'z-omega-square', 'z-omega-power',
        'kp-power', 'collection-1', 'collection-2', 'collection-3', 'collection-4', 'zfc']);
    checkOrder(['huge-1', 'superhuge', 'huge-2', 'blp-25', 'blp-tower', 'j13-gamma16',
        'j11-kappa3', 'q63', 'q53', 'huge-3', 'q5', 'huge-4', 'huge', 'huge-u1', 'huge-u2',
        'wa', 'zfc-i3', 'i3-iterable', 'zfc-i2', 'sigma13-embedding', 'zfc-i1', 'zfc-i0',
        'i0-class', 'ue-sharp', 'reinhardt', 'berkeley', 'bb', 'rayo']);
    assert.ok(x('berkeley') < axis.gap[0] && axis.gap[1] < x('bb'));
    for (const id of ['blp-25', 'blp-tower']) {
        assert.ok(byId.get(id).label.includes('(J_{11}(J_3))(J_7)'), id);
    }
    assert.ok(x('q5') - x('huge-3') < 0.01);
    for (const id of ['blp-25', 'blp-tower', 'j13-gamma16', 'j11-kappa3', 'q63', 'q53', 'q5',
        'lty-1', 'lty', 'free-return-omega']) {
        const e = byId.get(id);
        assert.equal(e.pos, 'guess', id);
        assert.equal(e.side, 'down', id);
        assert.ok(e.tier >= 2 && !e.band, id);
    }
    for (const key of ['free-return', 'free-return-zw']) {
        assert.match(code[key].source, /if B\[j\]\[0\] < r/);
    }
});

test('every label, table, fact, program and guide link renders', () => {
    for (const e of [...entries, { id: 'guide', ...guide }]) {
        const parts = [e.label, e.title, e.sub, ...(e.reps || []).map(r => r[1])];
        for (const [status, line] of e.facts || []) {
            assert.ok(axis.status[status], e.id);
            parts.push(line);
        }
        const html = parts.filter(Boolean).map(markup.inline).join('') + markup.block(e.definition) + markup.block(e.body);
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
