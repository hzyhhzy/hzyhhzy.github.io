// 大数阶梯：可横向缩放的主轴画布、标签自动排布、导航条、详情抽屉与搜索。
(function () {
    'use strict';

    const G = window.GOOG, AX = G.axis, M = G.markup;
    const entries = G.entries.slice().sort((a, b) => a.x - b.x);
    const byId = new Map(entries.map(e => [e.id, e]));
    const lanes = new Map(AX.lanes.map(l => [l.id, l]));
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

    const ROW = 38, ROW0 = 14, LH = 30, GAP = 8, PAD = 30, K_MAX = 9000;
    // 各档词条开始显示所需的缩放（像素／格）。0 是主轴地标，1 是特别有名的几个，
    // 其余按“整度”（有多标志性）分到 2–4 档。
    const TIER_K = [0, 0, 260, 620, 1400];
    const view = { k: 100, ox: 0, W: 0, H: 0, S: 120, mainY: 200, upRows: 4, lastRows: 2, sel: null, open: false, dy: 0 };

    // ---------- 数据准备 ----------
    const items = [];
    entries.forEach(e => {
        e.laneObj = lanes.get(e.lane) || null;
        e.plain = M.plain(e.label);
        e.text = [e.id, e.plain, M.plain(e.title || ''), e.search || '',
            (e.reps || []).map(r => M.plain(r[1])).join(' ')].join(' ').toLowerCase();
        (e.old || []).forEach(n => legacy.set('item-' + String(n).padStart(3, '0'), e.id));
        addItem(e, false);
        if (e.sub) { addItem(e, true); }
    });

    function addItem(e, sub) {
        const cls = 'lb off t' + e.tier + ' z-' + zoneClass(e) + (sub ? ' sub' : '') + (e.laneObj ? ' ln-' + e.lane : '');
        const el = node('button', cls, M.inline(sub ? e.sub : e.label));
        el.type = 'button';
        el.dataset.id = e.id;
        labelsEl.appendChild(el);
        const side = sub ? (e.side === 'up' ? 'down' : 'up') : e.side;
        const it = { e, sub, el, side, tier: e.tier, w: 0, row: 0, used: side, left: 0, top: 0, hidden: true };
        items.push(it);
        if (!sub) { e.item = it; } else { e.subItem = it; }
    }
    // 同一档里，prio 高的先占位置。
    items.sort((a, b) => a.tier - b.tier || (b.e.prio || 0) - (a.e.prio || 0) || (a.sub - b.sub) || a.e.x - b.e.x);

    const laneNames = AX.lanes.map(l => {
        const el = node('span', 'lane-name ' + l.id, M.esc(l.name));
        labelsEl.appendChild(el);
        return { lane: l, el };
    });

    function measureLabels() {
        items.forEach(it => { it.w = it.el.offsetWidth; });
        laneNames.forEach(o => { o.w = o.el.offsetWidth; });
    }

    (function checkData() {
        const seen = new Set();
        entries.forEach(e => {
            if (seen.has(e.id)) { console.warn('重复的词条 id', e.id); }
            seen.add(e.id);
            (e.code || []).forEach(key => { if (!G.code[key]) { console.warn('缺少程序', e.id, key); } });
            String(e.body || '').replace(/\]\(#([^)]+)\)/g, (m, id) => { if (!byId.has(id)) { console.warn('内部链接无效', e.id, id); } });
        });
    }());

    // ---------- 坐标 ----------
    const X = u => view.ox + u * view.k;
    const U = px => (px - view.ox) / view.k;
    const narrow = () => window.innerWidth <= 760;
    const effW = () => view.W - (view.open && !narrow() ? drawer.offsetWidth : 0);
    const fitK = () => (view.W - 2 * PAD) / (AX.max - AX.min);
    const forkW = lane => clamp(0.22 * view.k, 16, 52) * (1 + 0.25 * (lane.n - 1));
    const laneY = lane => lane ? view.mainY + lane.n * view.S : view.mainY;

    // 支线在分叉处沿一条平滑的 S 形曲线下降；标记点和色带都贴着这条曲线。
    function pathY(lane, px) {
        if (!lane) { return view.mainY; }
        const t = clamp((px - X(AX.fork)) / forkW(lane), 0, 1);
        return view.mainY + lane.n * view.S * t * t * (3 - 2 * t);
    }

    function measureStage() {
        view.W = stage.clientWidth;
        view.H = stage.clientHeight;
        const roomy = view.H >= 600;
        view.upRows = roomy ? 4 : 3;
        view.lastRows = roomy ? 2 : 1;
        const top = 22 + ROW0 + view.upRows * ROW, bottom = ROW0 + view.lastRows * ROW + 14;
        view.S = clamp((view.H - top - bottom) / 3, 88, 120);
        view.mainY = Math.round(top + Math.max(0, view.H - top - bottom - 3 * view.S) * 0.45);
    }

    function clampView() {
        view.k = clamp(view.k, fitK(), K_MAX);
        const w = effW(), lo = w - PAD - AX.max * view.k, hi = PAD - AX.min * view.k;
        view.ox = lo > hi ? (lo + hi) / 2 : clamp(view.ox, lo, hi);
    }

    // ---------- 标签排布 ----------
    // 曲线单调，因此只需比较标签左右两端处的高度，就能判断标签是否会遮住轴线。
    function coversLine(left, right, top, bottom) {
        const margin = 4, fx = X(AX.fork);
        if (right >= X(0) && left <= X(AX.end) &&
            top <= view.mainY + margin && bottom >= view.mainY - margin) { return true; }
        return AX.lanes.some(lane => {
            const start = Math.max(left, fx);
            const end = Math.min(right, Math.max(fx + forkW(lane), X(lane.to + lane.tail)));
            return start <= end && top <= pathY(lane, end) + margin && bottom >= pathY(lane, start) - margin;
        });
    }

    function layout() {
        const occupied = laneNames.map(o => {
            o.left = Math.max(X(o.lane.to + o.lane.tail), X(AX.fork) + forkW(o.lane)) + 8;
            o.top = laneY(o.lane) - 9;
            return { left: o.left, right: o.left + o.w, top: o.top, bottom: o.top + 18 };
        });
        const width = effW();
        const order = view.sel
            ? items.filter(it => it.e.id === view.sel).concat(items.filter(it => it.e.id !== view.sel))
            : items;

        for (const it of order) {
            it.row = 0;
            if (it.e.id !== view.sel && view.k < TIER_K[it.tier]) { continue; }
            const lane = it.e.laneObj, px = X(it.e.x);
            if (px < -it.w || px > width + it.w) { continue; }
            const y = pathY(lane, px), centered = px - it.w / 2;
            const sides = lane ? [it.side, it.side === 'up' ? 'down' : 'up'] : [it.side];
            // 先以标记点为中心，其次才尝试贴着标记的两边。连接线的水平跨度始终很短。
            const offsets = lane ? [0, it.w / 4, -it.w / 4, it.w / 2 + GAP, -it.w / 2 - GAP] : [0];
            const rows = lane ? 2 : view.upRows;
            findSpace:
            for (let row = 1; row <= rows; row++) {
                const gap = ROW0 + (row - 1) * ROW;
                for (const offset of offsets) {
                    let left = centered + offset;
                    if (px >= 0 && px <= width && it.w + 2 * GAP <= width) {
                        left = clamp(left, GAP, width - it.w - GAP);
                    }
                    const right = left + it.w;
                    for (const side of sides) {
                        const top = side === 'up' ? y - gap - LH : y + gap;
                        const bottom = top + LH;
                        if (top < 2 || bottom > view.H - 2 || coversLine(left, right, top, bottom)) { continue; }
                        if (occupied.some(b => left < b.right + GAP && right > b.left - GAP &&
                            top < b.bottom + 4 && bottom > b.top - 4)) { continue; }
                        occupied.push({ left, right, top, bottom });
                        it.row = row; it.used = side; it.left = left; it.top = top;
                        break findSpace;
                    }
                }
            }
        }
    }

    function placeLabels() {
        items.forEach(it => {
            if (!it.row) {
                if (!it.hidden) { it.el.classList.add('off'); it.hidden = true; }
                return;
            }
            it.el.style.transform = 'translate(' + Math.round(it.left) + 'px,' + Math.round(it.top) + 'px)';
            if (it.hidden) { it.el.classList.remove('off'); it.hidden = false; }
            it.el.classList.toggle('sel', it.e.id === view.sel);
        });
        laneNames.forEach(o => {
            o.el.style.transform = 'translate(' + Math.round(o.left) + 'px,' + Math.round(o.top) + 'px)';
        });
    }

    // ---------- 绘制 ----------
    const f1 = v => Math.round(v * 10) / 10;

    function zoneClass(e) {
        if (e.laneObj) { return e.lane; }
        return e.x < AX.fork ? 'main' : (e.x <= AX.gap[0] ? 'theory' : 'beyond');
    }

    function draw() {
        const W = view.W, y0 = view.mainY, fx = X(AX.fork), s = [];
        const x0 = X(0), gapA = X(AX.gap[0]), gapB = X(AX.gap[1]), xEnd = X(AX.end);

        s.push('<defs><linearGradient id="axg" gradientUnits="userSpaceOnUse" x1="' + f1(x0) + '" x2="' + f1(fx) +
            '" y1="0" y2="0"><stop offset="0" class="ga"/><stop offset="1" class="gb"/></linearGradient></defs>');

        // 支线：先画外侧，分叉处的三条曲线由同一点出发，依次展开。
        AX.lanes.slice().reverse().forEach(l => {
            const w = forkW(l), y1 = laneY(l), xc = fx + w, xe = Math.max(X(l.to), xc), xt = Math.max(X(l.to + l.tail), xc);
            s.push('<path class="lane ln-' + l.id + '" d="M' + f1(fx) + ' ' + y0 + 'C' + f1(fx + w / 3) + ' ' + y0 + ' ' +
                f1(fx + 2 * w / 3) + ' ' + f1(y1) + ' ' + f1(xc) + ' ' + f1(y1) + 'L' + f1(xe) + ' ' + f1(y1) + '"/>');
            s.push('<line class="lane tail ln-' + l.id + '" x1="' + f1(xe + 7) + '" x2="' + f1(xt) + '" y1="' + f1(y1) + '" y2="' + f1(y1) + '"/>');
        });

        // 色带：沿支线画出已证明的界，封口的一端是确定的界。
        entries.forEach(e => {
            if (!e.band) { return; }
            const a = Math.max(X(e.band[0]), -20), b = Math.min(X(e.band[1]), W + 20);
            if (b <= a) { return; }
            const pts = [];
            for (let px = a; px < b; px += 6) { pts.push(f1(px) + ',' + f1(pathY(e.laneObj, px))); }
            pts.push(f1(b) + ',' + f1(pathY(e.laneObj, b)));
            s.push('<polyline class="band ln-' + e.lane + '" points="' + pts.join(' ') + '"/>');
            const cx = X(e.band[1]), cy = pathY(e.laneObj, cx);
            s.push('<line class="cap ln-' + e.lane + '" x1="' + f1(cx) + '" x2="' + f1(cx) + '" y1="' + f1(cy - 10) + '" y2="' + f1(cy + 10) + '"/>');
        });

        // 主轴：分叉点之前有记号到达，之后只有理论强度，省略号之后是不可计算段。
        s.push('<line class="axis" stroke="url(#axg)" x1="' + f1(x0) + '" x2="' + f1(fx) + '" y1="' + y0 + '" y2="' + y0 + '"/>');
        s.push('<line class="axis theory" x1="' + f1(fx) + '" x2="' + f1(gapA) + '" y1="' + y0 + '" y2="' + y0 + '"/>');
        for (let i = 1; i <= 3; i++) {
            s.push('<circle class="axis-dot" r="2.6" cx="' + f1(gapA + (gapB - gapA) * i / 4) + '" cy="' + y0 + '"/>');
        }
        s.push('<line class="axis beyond" x1="' + f1(gapB) + '" x2="' + f1(xEnd) + '" y1="' + y0 + '" y2="' + y0 + '"/>');
        s.push('<path class="axis-head" d="M' + f1(xEnd + 16) + ' ' + y0 + 'l-14 -8v16z"/>');
        s.push('<circle class="forkdot" r="5.5" cx="' + f1(fx) + '" cy="' + y0 + '"/>');

        // 标记：显示了标签的词条画成圆点，收起的词条画成刻度。
        const stems = [], marks = [];
        entries.forEach(e => {
            const px = X(e.x);
            if (px < -40 || px > W + 40) { return; }
            const y = pathY(e.laneObj, px), sel = e.id === view.sel, zc = zoneClass(e);
            [e.item, e.subItem].forEach(it => {
                if (!it || !it.row) { return; }
                const up = it.used === 'up', lx = clamp(px, it.left + 10, it.left + it.w - 10);
                stems.push('<line class="stem' + (sel ? ' sel' : '') + (e.tier === 0 && !it.sub ? ' lm ' + zc : '') + '" x1="' + f1(px) + '" y1="' + f1(y + (up ? -4 : 4)) +
                    '" x2="' + f1(lx) + '" y2="' + f1(up ? it.top + LH : it.top) + '"/>');
            });
            const title = '<title>' + M.esc(e.plain) + '</title>';
            if (e.item.row || e.tier === 0) {
                marks.push('<circle class="mk hit t' + e.tier + ' ' + zc + (e.pos === 'guess' ? ' guess' : '') + (sel ? ' sel' : '') + '" data-id="' + e.id +
                    '" r="' + (e.tier === 0 ? 8.5 : (e.tier === 1 ? 5.5 : 4.5)) + '" cx="' + f1(px) + '" cy="' + f1(y) + '">' + title + '</circle>');
            } else if (TIER_K[e.tier] <= view.k * 3) {
                // 只提示再放大一两步就会出现的词条，更深的层级先不画。
                marks.push('<rect class="hit" data-id="' + e.id + '" x="' + f1(px - 3.5) + '" y="' + f1(y - 10) + '" width="7" height="20">' + title + '</rect>' +
                    '<line class="tick" x1="' + f1(px) + '" x2="' + f1(px) + '" y1="' + f1(y - 5) + '" y2="' + f1(y + 5) + '"/>');
            }
        });
        gfx.innerHTML = s.join('') + stems.join('') + marks.join('');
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
        seg('a', 0, AX.fork); seg('b', AX.fork, AX.gap[0]); seg('c', AX.gap[1], AX.end);
        AX.lanes.forEach(l => seg(l.id, AX.fork + 0.05, l.to + l.tail));
        AX.marks.forEach(m => parts.push('<div class="mm-mark" style="left:' + f1(mmX(m.x)) + 'px"></div><div class="mm-label" style="left:' +
            f1(mmX(m.x)) + 'px">' + m.t + '</div>'));
        entries.filter(e => e.laneObj && e.tier === 0).forEach(e => {
            const left = ' style="left:' + f1(mmX(e.x)) + 'px"';
            parts.push('<div class="mm-dot ' + e.lane + '"' + left + '></div><div class="mm-label branch ' + e.lane + '"' + left + '>' + M.esc(e.plain) + '</div>');
        });
        parts.push('<div class="mm-win"></div>');
        minimap.innerHTML = parts.join('');
        mm.win = $('.mm-win', minimap);
    }

    function updateMinimap() {
        const a = clamp(mmX(U(0)), 2, mm.w - 12), b = clamp(mmX(U(effW())), a + 10, mm.w - 2);
        mm.win.style.left = f1(a) + 'px';
        mm.win.style.width = f1(b - a) + 'px';
    }

    function minimapGo(ev) {
        const u = mmU(ev.clientX - minimap.getBoundingClientRect().left);
        view.ox = effW() / 2 - u * view.k;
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
        // 窄屏上抽屉从底部升起，把选中的词条所在的那条线抬到抽屉上方。
        let dy = 0;
        if (view.open && view.sel && narrow()) {
            const selected = byId.get(view.sel);
            dy = Math.min(0, (view.H - drawer.offsetHeight) * 0.6 - pathY(selected.laneObj, X(selected.x)));
        }
        if (dy !== view.dy) {
            view.dy = dy;
            gfx.style.transform = labelsEl.style.transform = dy ? 'translateY(' + Math.round(dy) + 'px)' : '';
        }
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
        px = px == null ? effW() / 2 : px;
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
        flyTo((AX.min + AX.max) / 2, fitK(), view.W / 2);
    }

    // ---------- 详情抽屉 ----------
    function whereOf(e) {
        if (e.laneObj) { return e.laneObj.name; }
        const st = AX.stages.find(sg => e.x >= sg.from && e.x < sg.to) || AX.stages[AX.stages.length - 1];
        return '主轴 · ' + st.name;
    }

    function neighbours(e) {
        const list = entries.filter(o => o.lane === e.lane);
        const i = list.indexOf(e);
        return [list[i - 1], list[i + 1]];
    }

    function entryHtml(e) {
        const chips = ['<span class="chip">' + AX.kinds[e.kind] + '</span>'];
        if (e.pos === 'guess') { chips.push('<span class="chip warn">横坐标是猜测</span>'); }
        let html = '<div class="chips">' + chips.join('') + '</div><h2>' + M.inline(e.title || e.label) + '</h2>';
        if (e.reps) {
            html += '<dl class="reps">' + e.reps.map(r => '<dt>' + M.esc(r[0]) + '</dt><dd>' + M.inline(r[1]) + '</dd>').join('') + '</dl>';
        }
        if (e.facts) {
            html += '<ul class="facts">' + e.facts.map(f => '<li><span class="st ' + f[0] + '">' + AX.status[f[0]] +
                '</span><span>' + M.inline(f[1]) + '</span></li>').join('') + '</ul>';
        }
        html += M.block(e.body);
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
        return wasOpen;
    }

    function openEntry(id, quiet) {
        const e = byId.get(id);
        if (!e) { return; }
        view.sel = id;
        const nb = neighbours(e);
        showDrawer(whereOf(e), entryHtml(e), nb[0], nb[1]);
        if (!quiet) { history.replaceState(null, '', '#' + id); }
        const px = X(e.x), k = Math.max(view.k, TIER_K[e.tier] * 1.25);
        if (k > view.k * 1.01 || px < 90 || px > effW() - 90) { flyTo(e.x, k); } else { clampView(); schedule(); }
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

    function search() {
        const terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        found = terms.length
            ? entries.filter(e => terms.every(t => e.text.includes(t))).sort((a, b) => a.tier - b.tier || a.x - b.x).slice(0, 14)
            : [];
        cur = 0;
        results.hidden = !terms.length;
        q.setAttribute('aria-expanded', String(!results.hidden));
        results.innerHTML = found.length
            ? found.map((e, i) => '<button type="button" role="option" data-id="' + e.id + '"' + (i ? '' : ' class="cur"') + '><span>' +
                M.inline(e.label) + '</span><small>' + M.esc(whereOf(e)) + '</small></button>').join('')
            : '<p class="empty">没有找到匹配的词条。</p>';
    }

    function pick(id) {
        results.hidden = true;
        q.blur();
        openEntry(id);
    }

    q.addEventListener('input', search);
    q.addEventListener('focus', () => { if (q.value.trim()) { search(); } });
    q.addEventListener('keydown', ev => {
        if (ev.key === 'Escape') { results.hidden = true; q.blur(); return; }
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
    document.addEventListener('pointerdown', ev => { if (!ev.target.closest('.search')) { results.hidden = true; } });

    // ---------- 交互 ----------
    const ptrs = new Map();
    let dragging = false, suppressClick = false, pinch = 0, startX = 0;

    stage.addEventListener('pointerdown', ev => {
        if (ev.target.closest('.zoom') || (ev.pointerType === 'mouse' && ev.button !== 0)) { return; }
        stopFly();
        ptrs.set(ev.pointerId, ev.clientX);
        startX = ev.clientX;
        dragging = false;
        if (ptrs.size === 2) {
            const xs = Array.from(ptrs.values());
            pinch = Math.abs(xs[0] - xs[1]) || 1;
            ptrs.forEach((v, id) => stage.setPointerCapture(id));
        }
    });
    stage.addEventListener('pointermove', ev => {
        if (!ptrs.has(ev.pointerId)) { return; }
        const prev = ptrs.get(ev.pointerId);
        ptrs.set(ev.pointerId, ev.clientX);
        const left = stage.getBoundingClientRect().left;
        if (ptrs.size === 2) {
            const xs = Array.from(ptrs.values()), dist = Math.abs(xs[0] - xs[1]) || 1, mid = (xs[0] + xs[1]) / 2 - left;
            const u = U(mid);
            view.k = clamp(view.k * dist / pinch, fitK(), K_MAX);
            view.ox = mid - u * view.k;
            pinch = dist;
            dragging = true;
        } else {
            if (!dragging && Math.abs(ev.clientX - startX) < 5) { return; }
            if (!dragging) { dragging = true; stage.setPointerCapture(ev.pointerId); stage.classList.add('drag'); }
            view.ox += ev.clientX - prev;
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
            if (how === 'fit') { overview(); } else { flyTo(U(effW() / 2), view.k * (how === 'in' ? 1.7 : 1 / 1.7)); }
            return;
        }
        const hit = ev.target.closest('[data-id]');
        if (hit) { openEntry(hit.dataset.id); }
    }, true);

    stage.addEventListener('dblclick', ev => {
        if (ev.target.closest('[data-id], .zoom')) { return; }
        const px = ev.clientX - stage.getBoundingClientRect().left;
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
        zoomAt(ev.clientX - stage.getBoundingClientRect().left, Math.exp(-ev.deltaY * unit * (ev.ctrlKey ? 0.01 : 0.0017)));
    }, { passive: false });

    document.addEventListener('keydown', ev => {
        const typing = /^(INPUT|TEXTAREA)$/.test(ev.target.tagName);
        if (ev.key === '/' && !typing) { ev.preventDefault(); q.focus(); q.select(); return; }
        if (typing) { return; }
        if (ev.key === 'Escape' && view.open) { closeDrawer(); return; }
        if (ev.key === 'ArrowLeft' || ev.key === 'ArrowRight') {
            stopFly();
            view.ox += (ev.key === 'ArrowLeft' ? 1 : -1) * effW() * 0.18;
            clampView();
            schedule();
        } else if (ev.key === '+' || ev.key === '=') {
            zoomAt(effW() / 2, 1.5);
        } else if (ev.key === '-') {
            zoomAt(effW() / 2, 1 / 1.5);
        } else if (ev.key === '0') {
            overview();
        }
    });

    // ---------- 启动 ----------
    function resize() {
        const centre = view.W ? U(effW() / 2) : null;
        measureStage();
        buildMinimap();
        if (centre != null) { view.ox = effW() / 2 - centre * view.k; }
        clampView();
        render();
    }

    measureStage();
    measureLabels();
    buildMinimap();
    // 宽屏从总览开始；窄屏放不下整条轴，从左端开始。
    view.k = Math.max(fitK(), 105);
    view.ox = PAD - AX.min * view.k;
    clampView();
    if (!openHash()) { render(); }
    window.addEventListener('resize', resize);
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => { measureLabels(); schedule(); });
    }
}());
