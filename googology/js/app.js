// 大数阶梯：横竖两种主轴、标签自动排布、导航条、详情抽屉与搜索。
(function () {
    'use strict';

    const G = window.GOOG, AX = G.axis, M = G.markup;
    const entries = G.entries.slice().sort((a, b) => a.x - b.x);
    const byId = new Map(entries.map(e => [e.id, e]));
    const legacy = new Map([['srpd', 'srd']]);

    const $ = (sel, root) => (root || document).querySelector(sel);
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    const node = (tag, cls, html) => {
        const n = document.createElement(tag);
        if (cls) { n.className = cls; }
        if (html != null) { n.innerHTML = html; }
        return n;
    };

    const stage = $('#stage'), gfx = $('#gfx'), labelsEl = $('#labels');
    const drawer = $('#drawer'), dBody = $('#d-body'), minimap = $('#minimap');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ROW = 38, ROW0 = 14, LH = 30, GAP = 8, K_MAX = 24000;
    // 各档词条开始显示所需的缩放（像素／格）。0 是主轴地标，1 是特别有名的几个，
    // 较宽的视图会提前显示第二档的 PTO 标签。
    const TIER_K = [0, 0, 260, 620, 1400];
    const modeKey = 'googology-axis-mode';
    const narrow = () => window.innerWidth <= 760;
    let preference;
    try { preference = localStorage.getItem(modeKey); } catch { /* 仍可在本页切换 */ }
    const autoVertical = () => preference ? preference === 'vertical' : narrow() && innerHeight > innerWidth;
    const view = { k: 100, ox: 0, length: 0, width: 0, height: 0, mainY: 200, sel: null, open: false, vertical: autoVertical() };

    // ---------- 数据准备 ----------
    entries.forEach(e => {
        e.plain = M.plain(e.label);
        const names = [e.id, e.plain, M.plain(e.sub), ...(e.aliases || [])];
        e.names = names.filter(Boolean);
        e.keys = e.names.map(searchKey);
        e.key = searchKey([...names, M.plain(e.title), e.search || '',
            ...(e.reps || []).map(r => M.plain(r[1]))].join(' '));
        (e.old || []).forEach(n => legacy.set('item-' + String(n).padStart(3, '0'), e.id));
    });

    function labelPart(e, text, sub, tag) {
        const cls = 'lb off t' + e.tier + ' type-' + G.labelType(e, sub) +
            (sub ? ' sub' : '') + (e.emphasis ? ' emphasis' : '');
        const el = node(tag, cls, M.inline(text));
        if (tag === 'button') { el.type = 'button'; }
        if (e.pos === 'guess') {
            el.classList.add('estimate');
            el.title = '位置示意，查看词条中的比较依据';
        }
        el.dataset.id = e.id;
        el.dataset.at = e.x;
        return el;
    }

    const items = G.axisLabels(entries);
    for (const it of items) {
        const { e, sub, name } = it, shared = name === e;
        const tag = shared ? 'span' : 'button';
        const main = labelPart(e, sub ? e.sub : e.label, sub, tag);
        let el = main;
        if (name) {
            // 同一词条只有一个键盘焦点。独立词条保留两个按钮，共用一个外框和引线。
            el = node(shared ? 'button' : 'div', 'pair');
            if (shared) { el.type = 'button'; el.dataset.id = e.id; }
            const right = labelPart(name, shared ? e.sub : name.label, true, tag);
            el.append(main, right);
            name.item = it;
        }
        labelsEl.appendChild(el);
        Object.assign(it, { el, parts: name ? [...el.children] : [main], tier: e.tier, row: 0, hidden: true });
        if (sub) { e.subItem = it; } else { e.item = it; }
    }
    // 同一档里，prio 高的先占位置。
    items.sort((a, b) => a.tier - b.tier || (b.e.prio || 0) - (a.e.prio || 0) || (a.sub - b.sub) || a.e.x - b.e.x);
    // 全轴压到窄屏时，优先给隔格的主刻度留位。
    const compactItems = items.slice().sort((a, b) => a.tier - b.tier ||
        (a.tier === 0 ? a.e.x % 2 - b.e.x % 2 : 0));

    function measureLabels() {
        for (const it of items) {
            if (it.name) { it.el.classList.remove('stacked'); }
        }
        for (const it of items) { it.natural = it.el.offsetWidth; }
        if (view.vertical) {
            for (const it of items) {
                if (it.name && it.natural > view.mainY - ROW0 - GAP) { it.el.classList.add('stacked'); }
            }
        }
        for (const it of items) {
            it.w = it.el.offsetWidth;
            it.h = it.el.offsetHeight;
        }
    }

    (function checkData() {
        const seen = new Set();
        entries.forEach(e => {
            if (seen.has(e.id)) { console.warn('重复的词条 id', e.id); }
            seen.add(e.id);
            (e.code || []).forEach(key => { if (!G.code[key]) { console.warn('缺少程序', e.id, key); } });
            [e.definition, e.body].join('\n').replace(/\]\(#([^)]+)\)/g, (m, id) => { if (!byId.has(id)) { console.warn('内部链接无效', e.id, id); } });
        });
    }());

    // ---------- 坐标。X 沿主轴，mainY 是垂直于主轴的偏移。 ----------
    const X = u => view.ox + u * view.k;
    const U = px => (px - view.ox) / view.k;
    const padding = () => view.vertical ? 18 : 30;
    const fitK = () => Math.max(1, (view.length - 2 * padding()) / (AX.max - AX.min));
    const density = () => view.vertical ? 2 : 1;
    function measureStage() {
        const sheet = narrow() && view.open;
        const width = stage.clientWidth - (view.open && !sheet ? drawer.offsetWidth : 0);
        const remeasure = width !== view.width || stage.classList.contains('vertical') !== view.vertical;
        view.width = width;
        view.height = stage.clientHeight - (sheet ? drawer.offsetHeight + 6 : 64);
        view.length = view.vertical ? view.height : width;
        gfx.style.height = view.vertical ? view.length + 'px' : '';
        view.mainY = Math.round(view.vertical ? width * (width < 540 ? 0.54 : 0.5) : (view.height + 4) / 2);
        stage.classList.toggle('vertical', view.vertical);
        document.querySelectorAll('[data-mode]').forEach(b => {
            b.setAttribute('aria-pressed', String((b.dataset.mode === 'vertical') === view.vertical));
        });
        if (remeasure) { measureLabels(); }
    }

    function clampView() {
        view.k = clamp(view.k, fitK(), K_MAX);
        const w = view.length, lo = w - padding() - AX.max * view.k, hi = padding() - AX.min * view.k;
        view.ox = lo > hi ? (lo + hi) / 2 : clamp(view.ox, lo, hi);
    }

    // ---------- 标签排布 ----------
    // left、span 沿轴，top、depth 垂直于主轴。竖排时文字始终正读。
    function placeVertical(it, px, column) {
        const leftSide = it.side === 'up';
        const space = (leftSide ? view.mainY : view.width - view.mainY) - GAP;
        const scale = Math.min(1, (space - ROW0) / it.w);
        const depth = it.w * scale, span = it.h * scale;
        const start = clamp(px - span / 2, 4, view.length - 4 - span);
        // 优先贴近中轴，允许小幅上下错位。宽屏还可向外排。
        const spacing = view.dense ? 2 : 5;
        const gaps = view.k < 50 && it.tier ? [] : column.map(b => b.gap + b.depth + GAP).sort((a, b) => a - b);
        for (const gap of [ROW0, ...gaps]) {
            if (gap + depth > space + 0.1) { break; }
            for (const shift of [0, -9, 9, -18, 18]) {
                const left = start + shift;
                if (left < 3 || left + span > view.length - 3) { continue; }
                if (column.some(b => left < b.left + b.span + spacing && left + span + spacing > b.left &&
                    gap < b.gap + b.depth + GAP && gap + depth + GAP > b.gap)) { continue; }
                const top = leftSide ? view.mainY - gap - depth : view.mainY + gap;
                Object.assign(it, { left, span, top, depth, scale, gap, row: 1 });
                column.push(it);
                return;
            }
        }
    }

    function layout() {
        const dense = view.vertical && view.k < 35;
        if (view.dense !== dense) {
            view.dense = dense;
            stage.classList.toggle('dense', dense);
            measureLabels();
        }
        const width = view.length, bottom = view.height;
        const rows = { up: [], down: [] };
        const zoom = view.k * density();
        const maxRows = zoom < 100 ? 3 : zoom < TIER_K[2] ? 4 : Infinity;
        const placed = [];
        // 窄屏优先保留选中标签和同刻度的对照项，包括双色标签的任一半。
        const selected = byId.get(view.sel);
        const base = zoom < 60 ? compactItems : items;
        const order = selected ? [
            selected.item,
            ...base.filter(it => it !== selected.item && it.e.x === selected.x),
            ...base.filter(it => it.e.x !== selected.x)
        ] : base;
        for (const it of order) {
            it.row = 0;
            const showTheory = it.tier === 2 && !it.e.focus && it.e.label.includes('\\PTO') && zoom >= 100 && bottom > 440;
            if (!showTheory && it !== selected?.item && it.e !== selected && zoom < TIER_K[it.tier]) { continue; }
            const px = X(it.e.x);
            if (px < 0 || px > width) { continue; }
            // 同刻度可以上下对照。异侧的引线互不遮挡，可以排得更近。
            const across = view.vertical ? 3 : 8;
            if (it.tier && placed.some(p => p.x !== px && Math.abs(px - p.x) < (p.side === it.side ? 14 : across))) { continue; }
            if (view.vertical) {
                placeVertical(it, px, rows[it.side]);
                if (it.row) { placed.push({ x: px, side: it.side }); }
                continue;
            }
            const left = clamp(px - it.w / 2, GAP, width - it.w - GAP);
            const right = left + it.w;
            for (let row = 0; row < maxRows; row++) {
                const gap = ROW0 + row * ROW;
                const top = view.mainY + (it.side === 'up' ? -gap - LH : gap);
                if (top < 4 || top + LH > bottom) { break; }
                const occupied = rows[it.side][row] || (rows[it.side][row] = []);
                if (occupied.some(b => left < b.right + GAP && right > b.left - GAP)) { continue; }
                occupied.push({ left, right });
                placed.push({ x: px, side: it.side });
                it.row = row + 1; it.left = left; it.top = top;
                it.span = it.w; it.depth = LH; it.scale = 1;
                break;
            }
        }
    }

    function placeLabels() {
        items.forEach(it => {
            if (!it.row) {
                if (!it.hidden) { it.parts.forEach(p => p.classList.add('off')); it.hidden = true; }
                return;
            }
            const x = view.vertical ? it.top : it.left, y = view.vertical ? it.left : it.top;
            it.el.style.transform = 'translate(' + Math.round(x) + 'px,' + Math.round(y) + 'px) scale(' + it.scale + ')';
            for (const p of it.parts) {
                if (it.hidden) { p.classList.remove('off'); }
                p.classList.toggle('sel', p.dataset.id === view.sel);
            }
            it.hidden = false;
        });
    }

    // ---------- 绘制 ----------
    const f1 = v => Math.round(v * 10) / 10;

    function draw() {
        const W = view.length, y0 = view.mainY, fx = X(AX.theoryStart), s = [];
        const x0 = X(0), gapA = X(AX.gap[0]), gapB = X(AX.gap[1]), xEnd = X(AX.end);

        s.push('<defs><linearGradient id="axg" gradientUnits="userSpaceOnUse" x1="' + f1(x0) + '" x2="' + f1(fx) +
            '" y1="0" y2="0"><stop offset="0" class="ga"/><stop offset="1" class="gb"/></linearGradient></defs>');

        // 同一组界只画一次，端点跟随词条。刻度之间不作线性插值。
        const bands = new Set();
        entries.forEach(e => {
            if (!e.band || !e.item.row || bands.has(e.band.join())) { return; }
            bands.add(e.band.join());
            const [a, b] = e.band.map(id => f1(X(byId.get(id).x)));
            s.push('<line class="bound" x1="' + a + '" x2="' + b + '" y1="' + y0 + '" y2="' + y0 + '"/>');
            for (const x of [a, b]) {
                s.push('<line class="cap" x1="' + x + '" x2="' + x + '" y1="' + (y0 - 10) + '" y2="' + (y0 + 10) + '"/>');
            }
        });

        s.push('<line class="axis" stroke="url(#axg)" x1="' + f1(x0) + '" x2="' + f1(fx) + '" y1="' + y0 + '" y2="' + y0 + '"/>');
        s.push('<line class="axis theory" x1="' + f1(fx) + '" x2="' + f1(gapA) + '" y1="' + y0 + '" y2="' + y0 + '"/>');
        for (let i = 1; i <= 3; i++) {
            s.push('<circle class="axis-dot" r="2.6" cx="' + f1(gapA + (gapB - gapA) * i / 4) + '" cy="' + y0 + '"/>');
        }
        s.push('<line class="axis beyond" x1="' + f1(gapB) + '" x2="' + f1(xEnd) + '" y1="' + y0 + '" y2="' + y0 + '"/>');
        s.push('<path class="axis-head" d="M' + f1(xEnd + 16) + ' ' + y0 + 'l-14 -8v16z"/>');

        // 标记：显示了标签的词条画成圆点，收起的词条画成刻度。
        const stems = [], marks = [], points = new Map();
        const selectedX = byId.get(view.sel)?.x;
        entries.forEach(e => {
            const px = X(e.x);
            if (px < -40 || px > W + 40) { return; }
            if (e.nameFor) { return; }
            const y = y0, sel = e.id === view.sel || e.item.name?.id === view.sel;
            [e.item, e.subItem].forEach(it => {
                if (!it || !it.row) { return; }
                const up = it.side === 'up', lx = view.vertical ? it.left + it.span / 2 : clamp(px, it.left + 10, it.left + it.span - 10);
                stems.push('<line data-at="' + e.x + '" class="stem type-' + G.labelType(e, it.sub) + (sel ? ' sel' : '') + (e.tier === 0 ? ' lm' : '') + '" x1="' + f1(px) + '" y1="' + f1(y + (up ? -4 : 4)) +
                    '" x2="' + f1(lx) + '" y2="' + f1(up ? it.top + it.depth : it.top) + '"/>');
            });
            // 同坐标只画一个刻度。点归上方可见的 PTO，选中下方对照时也保留理论刻度。
            const primary = (e.item.row || e.tier === 0) && e.label.includes('\\PTO');
            const rank = (primary ? 200 : 0) + (sel ? 100 : 0) + (e.item.row ? 10 : 0) - e.tier;
            if (!points.has(e.x) || rank > points.get(e.x).rank) { points.set(e.x, { e, rank }); }
        });
        const pins = [];
        for (const { e } of points.values()) {
            const px = X(e.x), y = y0, sel = e.x === selectedX;
            // 副刻度太靠近整数格时保留引线，避免两个圆点叠在一起。
            if (e.tier && !sel && Math.abs(e.x - Math.round(e.x)) * view.k < 11) { continue; }
            const title = '<title>' + M.esc(e.plain) + '</title>';
            if (e.item.row || (e.subItem && e.subItem.row) || e.tier === 0) {
                pins.push({ priority: sel ? -1 : e.tier, html: '<circle class="mk hit t' + e.tier + ' type-' + G.labelType(e) + (e.pos === 'guess' ? ' guess' : '') + (sel ? ' sel' : '') + '" data-id="' + e.id +
                    '" data-at="' + e.x + '" r="' + (e.tier === 0 ? Math.min(8.5, view.k * 0.33) : (e.tier === 1 ? 5.5 : 4.5)) + '" cx="' + f1(px) + '" cy="' + f1(y) + '">' + title + '</circle>' });
            } else if (view.k * density() >= 100 && TIER_K[e.tier] <= view.k * density() * 3) {
                // 只提示再放大一两步就会出现的词条，更深的层级先不画。
                marks.push('<rect class="hit" data-id="' + e.id + '" x="' + f1(px - 3.5) + '" y="' + f1(y - 10) + '" width="7" height="20">' + title + '</rect>' +
                    '<line class="tick" x1="' + f1(px) + '" x2="' + f1(px) + '" y1="' + f1(y - 5) + '" y2="' + f1(y + 5) + '"/>');
            }
        }
        pins.sort((a, b) => b.priority - a.priority);
        const drawing = s.join('') + stems.join('') + marks.join('') + pins.map(p => p.html).join('');
        gfx.innerHTML = view.vertical ? '<g transform="matrix(0 1 1 0 0 0)">' + drawing + '</g>' : drawing;
        highlight();
    }

    // ---------- 导航条 ----------
    const mm = { win: null, w: 0 };
    const mmX = u => 10 + (u - AX.min) / (AX.max - AX.min) * (mm.w - 20);
    const mmU = px => AX.min + (px - 10) / (mm.w - 20) * (AX.max - AX.min);

    function buildMinimap() {
        mm.w = minimap.clientWidth;
        const parts = [];
        const seg = (cls, a, b) => parts.push('<div class="mm-seg ' + cls + '" style="left:' + f1(mmX(a)) + 'px;width:' + f1(mmX(b) - mmX(a)) + 'px"></div>');
        AX.stages.forEach(st => parts.push('<div class="mm-stage" style="left:' + f1(mmX(st.from) + 3) + 'px;width:' +
            f1(mmX(st.to) - mmX(st.from) - 6) + 'px">' + st.name + '</div>'));
        seg('a', 0, AX.theoryStart); seg('b', AX.theoryStart, AX.gap[0]); seg('c', AX.gap[1], AX.end);
        const compact = mm.w < 430 ? { 'kp-omega1': 'KP', 'kp-power': 'KPᴾ', zfc: 'ZF', rayo: mm.w < 350 ? 'R' : 'Rayo' } :
            mm.w < 780 ? { 'kp-omega1': 'KP+ω₁' } :
            mm.w >= 920 ? { woodin: 'Woodin', berkeley: 'Berkeley' } : {};
        AX.marks.forEach(([id, short]) => {
            const e = byId.get(id), x = f1(mmX(e.x));
            const text = mm.w >= 2200 ? M.inline(e.label) : M.esc(compact[id] || short);
            parts.push('<div class="mm-mark" style="left:' + x + 'px"></div><div class="mm-label type-' + G.labelType(e) + '" style="left:' +
                x + 'px">' + text + '</div>');
        });
        parts.push('<div class="mm-win"></div>');
        minimap.innerHTML = parts.join('');
        mm.win = $('.mm-win', minimap);
    }

    function updateMinimap() {
        const a = clamp(mmX(U(0)), 2, mm.w - 12), b = clamp(mmX(U(view.length)), a + 10, mm.w - 2);
        mm.win.style.left = f1(a) + 'px';
        mm.win.style.width = f1(b - a) + 'px';
    }

    function minimapGo(ev) {
        const u = mmU(ev.clientX - minimap.getBoundingClientRect().left);
        view.ox = view.length / 2 - u * view.k;
        clampView();
        schedule();
    }
    minimap.addEventListener('pointerdown', ev => { minimap.setPointerCapture(ev.pointerId); stopFly(); minimapGo(ev); });
    minimap.addEventListener('pointermove', ev => { if (ev.buttons || ev.pointerType === 'touch') { minimapGo(ev); } });

    // ---------- 视图更新 ----------
    let pending = false, anim = 0;
    function render() {
        pending = false;
        layout();
        placeLabels();
        draw();
        updateMinimap();
    }
    function schedule() {
        if (!pending) { pending = true; requestAnimationFrame(render); }
    }
    function stopFly() { cancelAnimationFrame(anim); }

    function zoomAt(px, factor) {
        stopFly();
        const u = U(px);
        view.k = clamp(view.k * factor, fitK(), K_MAX);
        view.ox = px - u * view.k;
        clampView();
        schedule();
    }

    // 把格坐标 u 移到屏幕位置 px（默认是可见区域中央），同时缩放到 k。
    function flyTo(u, k, px) {
        stopFly();
        k = clamp(k, fitK(), K_MAX);
        px = px == null ? view.length / 2 : px;
        const k0 = view.k, c0 = U(px), t0 = performance.now(), dur = reduced ? 0 : 460;
        const step = now => {
            const t = dur ? Math.min(1, (now - t0) / dur) : 1;
            const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            view.k = k0 * Math.pow(k / k0, e);
            view.ox = px - (c0 + (u - c0) * e) * view.k;
            clampView();
            render();
            if (t < 1) { anim = requestAnimationFrame(step); }
        };
        anim = requestAnimationFrame(step);
    }

    function overview() {
        flyTo((AX.min + AX.max) / 2, fitK(), view.length / 2);
    }

    // ---------- 详情抽屉 ----------
    function whereOf(e) {
        const st = AX.stages.find(sg => e.x >= sg.from && e.x < sg.to) || AX.stages[AX.stages.length - 1];
        return '主轴 · ' + st.name;
    }

    function neighbours(e) {
        const i = entries.indexOf(e);
        return [entries[i - 1], entries[i + 1]];
    }

    function entryHtml(e) {
        const chips = ['<span class="chip type-' + G.labelType(e) + '">' + AX.kinds[e.kind] + '</span>'];
        if (e.pos === 'guess') { chips.push('<span class="chip warn">位置示意</span>'); }
        if (e.band) { chips.push('<span class="chip">有上下界</span>'); }
        let html = '<div class="chips">' + chips.join('') + '</div><h2>' + M.inline(e.title || e.label) + '</h2>';
        if (e.definition) { html += M.block(e.definition); }
        if (e.reps) {
            html += '<dl class="reps">' + e.reps.map(r => '<dt>' + M.esc(r[0]) + '</dt><dd>' + M.inline(r[1]) + '</dd>').join('') + '</dl>';
        }
        if (e.facts) {
            html += '<ul class="facts">' + e.facts.map(f => '<li><span class="st ' + f[0] + '">' + AX.status[f[0]] +
                '</span><span>' + M.inline(f[1]) + '</span></li>').join('') + '</ul>';
        }
        if (e.body) { html += M.block(e.body); }
        (e.code || []).forEach(key => {
            const c = G.code[key];
            if (!c) { return; }
            html += '<details class="code"><summary>程序：' + M.esc(c.title) + '</summary><pre><code class="language-' +
                c.lang + '">' + M.esc(c.source) + '</code></pre></details>';
        });
        if (e.links) {
            html += '<p class="sources">来源与延伸：' + e.links.map(l => '<a href="' + l[1] +
                '" target="_blank" rel="noopener noreferrer">' + M.esc(l[0]) + '</a>').join('') + '</p>';
        }
        return html;
    }

    function showDrawer(where, html, prev, next) {
        $('#d-where').textContent = where;
        dBody.innerHTML = html;
        dBody.scrollTop = 0;
        const bp = $('#d-prev'), bn = $('#d-next');
        bp.disabled = !prev; bn.disabled = !next;
        bp.dataset.id = prev ? prev.id : ''; bn.dataset.id = next ? next.id : '';
        const wasOpen = view.open;
        view.open = true;
        drawer.hidden = false;
        measureStage();
        return wasOpen;
    }

    function openEntry(id, quiet) {
        const e = byId.get(id);
        if (!e) { return; }
        view.sel = id;
        const nb = neighbours(e);
        showDrawer(whereOf(e), entryHtml(e), nb[0], nb[1]);
        if (!quiet) { history.replaceState(null, '', '#' + id); }
        const px = X(e.x), k = Math.max(view.k, TIER_K[e.tier] * 1.25 / density(), (e.focus || 0) / density(), narrow() ? 155 / density() : 0);
        if (k > view.k * 1.01 || px < 90 || px > view.length - 90) { flyTo(e.x, k); } else { clampView(); schedule(); }
    }

    function openGuide() {
        view.sel = null;
        showDrawer('读图说明', '<h2>' + M.esc(G.guide.title) + '</h2>' + M.block(G.guide.body), null, null);
        history.replaceState(null, '', '#guide');
        clampView();
        schedule();
    }

    function closeDrawer() {
        view.open = false;
        view.sel = null;
        drawer.hidden = true;
        measureStage();
        history.replaceState(null, '', location.pathname + location.search);
        clampView();
        schedule();
    }

    function openHash() {
        let id = decodeURIComponent(location.hash.slice(1));
        if (!id) { return false; }
        if (id === 'guide') { openGuide(); return true; }
        id = legacy.get(id) || id;
        if (!byId.has(id)) { return false; }
        openEntry(id, true);
        return true;
    }

    $('#d-close').addEventListener('click', closeDrawer);
    $('#d-prev').addEventListener('click', ev => openEntry(ev.currentTarget.dataset.id));
    $('#d-next').addEventListener('click', ev => openEntry(ev.currentTarget.dataset.id));
    $('#btn-guide').addEventListener('click', openGuide);
    dBody.addEventListener('click', ev => {
        const a = ev.target.closest('a[data-goto]');
        if (a) { ev.preventDefault(); openEntry(a.dataset.goto); }
    });
    dBody.addEventListener('toggle', ev => {
        const code = ev.target.open && $('code', ev.target);
        if (code && !code.dataset.done && window.hljs) { window.hljs.highlightElement(code); code.dataset.done = '1'; }
    }, true);
    window.addEventListener('hashchange', openHash);

    // ---------- 搜索 ----------
    const q = $('#q'), results = $('#results');
    let cur = 0, found = [];

    function searchKey(text) {
        return text.normalize('NFKC').toLowerCase().replace(/varepsilon/g, 'epsilon').replace(/[ωεπγ]/g, c =>
            ({ 'ω': 'omega', 'ε': 'epsilon', 'π': 'pi', 'γ': 'gamma' })[c])
            .replace(/[\s_^\\()[\],.\-]/g, '');
    }

    function search() {
        const raw = q.value.trim(), key = searchKey(raw);
        const terms = raw.split(/\s+/).map(searchKey).filter(Boolean);
        // 精确名称优先，保留 tree(3) 与 TREE(3) 的大小写区别。
        const rank = e => e.names.includes(raw) ? 0 : e.keys.includes(key) ? 1 :
            e.keys.some(k => k.startsWith(key)) ? 2 : 3;
        found = terms.length
            ? entries.filter(e => terms.every(t => e.key.includes(t)))
                .sort((a, b) => rank(a) - rank(b) || a.tier - b.tier || a.x - b.x).slice(0, 14)
            : [];
        cur = 0;
        results.hidden = !terms.length;
        q.setAttribute('aria-expanded', String(!results.hidden));
        results.innerHTML = found.length
            ? found.map((e, i) => '<button type="button" role="option" data-id="' + e.id + '"' + (i ? '' : ' class="cur"') + '><span>' +
                '<span class="result-name type-' + G.labelType(e) + '">' + M.inline(e.label) + '</span>' +
                (e.sub ? ' · <span class="result-name type-' + G.labelType(e, true) + '">' + M.inline(e.sub) + '</span>' : '') + '</span><small>' + M.esc(whereOf(e)) + '</small></button>').join('')
            : '<p class="empty">没有找到匹配的词条。</p>';
    }

    function hideSearch() {
        results.hidden = true;
        q.setAttribute('aria-expanded', 'false');
    }

    function pick(id) {
        hideSearch();
        q.blur();
        openEntry(id);
    }

    q.addEventListener('input', search);
    q.addEventListener('focus', () => { if (q.value.trim()) { search(); } });
    q.addEventListener('keydown', ev => {
        if (ev.key === 'Escape') { hideSearch(); q.blur(); return; }
        if (!found.length) { return; }
        if (ev.key === 'Enter') { pick(found[cur].id); return; }
        if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') { return; }
        ev.preventDefault();
        cur = (cur + (ev.key === 'ArrowDown' ? 1 : found.length - 1)) % found.length;
        Array.from(results.children).forEach((b, i) => b.classList.toggle('cur', i === cur));
        results.children[cur].scrollIntoView({ block: 'nearest' });
    });
    results.addEventListener('click', ev => {
        const b = ev.target.closest('button[data-id]');
        if (b) { pick(b.dataset.id); }
    });
    document.addEventListener('pointerdown', ev => { if (!ev.target.closest('.search')) { hideSearch(); } });

    // ---------- 交互 ----------
    // 悬停、键盘聚焦和打开详情时，关联同刻度的标签、引线与圆点。
    let hovered = null, focused = null;
    function tickOf(node) {
        const id = node?.closest?.('[data-id]')?.dataset.id;
        return byId.get(id)?.x ?? null;
    }
    function highlight() {
        const at = hovered ?? focused ?? byId.get(view.sel)?.x;
        stage.querySelectorAll('.related').forEach(el => el.classList.remove('related'));
        if (at == null) { return; }
        stage.querySelectorAll('[data-at="' + at + '"]').forEach(el => el.classList.add('related'));
    }
    stage.addEventListener('pointerover', ev => {
        if (ev.pointerType === 'touch' || ev.buttons) { return; }
        hovered = tickOf(ev.target);
        highlight();
    });
    stage.addEventListener('pointerleave', () => { hovered = null; highlight(); });
    stage.addEventListener('focusin', ev => {
        if (ev.target.matches(':focus-visible')) { focused = tickOf(ev.target); highlight(); }
    });
    stage.addEventListener('focusout', () => { focused = null; highlight(); });

    const along = ev => view.vertical ? ev.clientY : ev.clientX;
    const origin = () => stage.getBoundingClientRect()[view.vertical ? 'top' : 'left'];
    const distance = (a, b) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;
    const ptrs = new Map();
    let dragging = false, suppressClick = false, pinch = 0, startX = 0;

    stage.addEventListener('pointerdown', ev => {
        if (ev.target.closest('.zoom') || (ev.pointerType === 'mouse' && ev.button !== 0)) { return; }
        stopFly();
        ptrs.set(ev.pointerId, ev);
        startX = along(ev);
        hovered = null;
        dragging = false;
        if (ptrs.size === 2) {
            const xs = Array.from(ptrs.values());
            pinch = distance(xs[0], xs[1]);
            ptrs.forEach((v, id) => stage.setPointerCapture(id));
        }
    });
    stage.addEventListener('pointermove', ev => {
        if (!ptrs.has(ev.pointerId)) { return; }
        const prev = ptrs.get(ev.pointerId);
        ptrs.set(ev.pointerId, ev);
        if (ptrs.size === 2) {
            const [a, b] = ptrs.values(), dist = distance(a, b), mid = (along(a) + along(b)) / 2 - origin();
            const u = U(mid);
            view.k = clamp(view.k * dist / pinch, fitK(), K_MAX);
            view.ox = mid - u * view.k;
            pinch = dist;
            dragging = true;
        } else {
            if (!dragging && Math.abs(along(ev) - startX) < 5) { return; }
            if (!dragging) { dragging = true; stage.setPointerCapture(ev.pointerId); stage.classList.add('drag'); }
            view.ox += along(ev) - along(prev);
        }
        clampView();
        schedule();
    });
    const endPointer = ev => {
        if (!ptrs.delete(ev.pointerId)) { return; }
        if (dragging && !ptrs.size) { suppressClick = true; setTimeout(() => { suppressClick = false; }, 0); }
        if (!ptrs.size) { dragging = false; stage.classList.remove('drag'); }
    };
    stage.addEventListener('pointerup', endPointer);
    stage.addEventListener('pointercancel', endPointer);

    stage.addEventListener('click', ev => {
        if (suppressClick) { ev.stopPropagation(); ev.preventDefault(); return; }
        const zoomBtn = ev.target.closest('[data-zoom]');
        if (zoomBtn) {
            const how = zoomBtn.dataset.zoom;
            if (how === 'fit') { overview(); } else { flyTo(U(view.length / 2), view.k * (how === 'in' ? 1.7 : 1 / 1.7)); }
            return;
        }
        const hit = ev.target.closest('[data-id]');
        if (hit) { openEntry(hit.dataset.id); }
    }, true);

    stage.addEventListener('dblclick', ev => {
        if (ev.target.closest('[data-id], .zoom')) { return; }
        const px = along(ev) - origin();
        flyTo(U(px), view.k * 2.2, px);
    });

    stage.addEventListener('wheel', ev => {
        ev.preventDefault();
        if (!ev.ctrlKey && Math.abs(ev.deltaX) > Math.abs(ev.deltaY)) {
            stopFly();
            view.ox -= ev.deltaX;
            clampView();
            schedule();
            return;
        }
        const unit = ev.deltaMode === 1 ? 32 : 1;
        zoomAt(along(ev) - origin(), Math.exp(-ev.deltaY * unit * (ev.ctrlKey ? 0.01 : 0.0017)));
    }, { passive: false });

    document.addEventListener('keydown', ev => {
        const typing = /^(INPUT|TEXTAREA)$/.test(ev.target.tagName);
        if (ev.key === '/' && !typing) { ev.preventDefault(); q.focus(); q.select(); return; }
        if (typing) { return; }
        if (ev.key === 'Escape' && view.open) { closeDrawer(); return; }
        const arrows = view.vertical ? ['ArrowUp', 'ArrowDown'] : ['ArrowLeft', 'ArrowRight'];
        if (arrows.includes(ev.key)) {
            ev.preventDefault();
            stopFly();
            view.ox += (ev.key === arrows[0] ? 1 : -1) * view.length * 0.18;
            clampView();
            schedule();
        } else if (ev.key === '+' || ev.key === '=') {
            zoomAt(view.length / 2, 1.5);
        } else if (ev.key === '-') {
            zoomAt(view.length / 2, 1 / 1.5);
        } else if (ev.key === '0') {
            overview();
        }
    });

    // ---------- 启动 ----------
    function resize() {
        stopFly();
        const wasFit = view.k <= fitK() + 0.01;
        const oldLength = view.length;
        const centre = byId.get(view.sel)?.x ?? U(oldLength / 2);
        const switchMode = view.vertical !== autoVertical();
        view.vertical = autoVertical();
        hovered = focused = null;
        measureStage();
        buildMinimap();
        if (wasFit && !view.sel) { view.k = fitK(); }
        else if (switchMode) { view.k = clamp(view.k * view.length / oldLength, fitK(), K_MAX); }
        view.ox = view.length / 2 - centre * view.k;
        clampView();
        render();
    }

    document.querySelectorAll('[data-mode]').forEach(button => {
        button.addEventListener('click', () => {
            preference = button.dataset.mode;
            try { localStorage.setItem(modeKey, preference); } catch { /* 本页仍保留选择 */ }
            resize();
        });
    });
    measureStage();
    buildMinimap();
    // 手机上留出足够的行距，点「总览」可随时查看整条轴。
    view.k = narrow() && (!view.vertical || fitK() < 35) ? (view.vertical ? 76 : 105) : fitK();
    view.ox = padding() - AX.min * view.k;
    clampView();
    if (!openHash()) { render(); }
    window.addEventListener('resize', resize);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => { measureLabels(); schedule(); });
    }
}());
