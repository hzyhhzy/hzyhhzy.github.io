// 以整数格标出主地标。格内的距离只用于排版，精确等式和界见各词条。
window.GOOG = window.GOOG || {};

GOOG.axis = {
    // 各档的显示阈值，单位为横排每格的像素数。竖排用一半。
    tierZoom: [0, 0, 400, 800, 1600],
    min: -0.3,
    max: 15.45,
    theoryStart: 5,
    gap: [13.14, 13.82],
    end: 15.2,
    stages: [
        { from: 0, to: 1, name: '日常数与超运算' },
        { from: 1, to: 2, name: '快速增长层级' },
        { from: 2, to: 3, name: 'Veblen 与坍缩' },
        { from: 3, to: 4, name: '多行 BMS' },
        { from: 4, to: 5, name: '山脉记号' },
        { from: 5, to: 6, name: '三阶算术' },
        { from: 6, to: 7, name: '高阶算术' },
        { from: 7, to: 9, name: '集合论' },
        { from: 9, to: 11, name: '大基数与 Laver 表' },
        { from: 11, to: 13.14, name: '秩嵌入与更强公理' },
        { from: 13.82, to: 15.2, name: '不可计算' }
    ],
    // 缩略图和画布共用地标。窄屏只写 PTO 的理论名。
    marks: [
        ['one', '1'], ['omega', 'ω'], ['epsilon0', 'PA'], ['bo', 'Π¹₁'], ['bms-limit', 'Z₂'],
        ['kp-omega1', 'KPω+∃ω₁'], ['z3', 'Z₃'], ['z-omega', 'Zω'], ['kp-power', 'KP𝒫'], ['zfc', 'ZFC'], ['woodin', 'W'],
        ['zfc-i3', 'I₃'], ['zfc-i0', 'I₀'], ['berkeley', 'B'], ['bb', 'BB'], ['rayo', 'Rayo']
    ],
    kinds: {
        number: '数', func: '函数', ordinal: '序数', notation: '记号', theory: '理论', topic: '专题'
    },
    status: {
        lean: 'Lean 形式化', proved: '已证明', paper: '研究稿', cond: '条件成立', conj: '猜测', est: '估计', open: '未知'
    }
};

// 同一刻度可同时显示理论和通用记号，分别着色。
GOOG.labelType = function (e, sub) {
    if (e.kind === 'theory' || (!sub && e.label.includes('\\PTO'))) { return 'pto'; }
    if (e.kind === 'ordinal' || e.kind === 'notation') { return 'ordinal'; }
    return 'number';
};

GOOG.entries = [];
// tier 控制开始显示的缩放级别。sub 默认是上方的序数名，具体记号用 subSide 指定放在下方。
GOOG.add = function (id, x, side, tier, kind, label, more) {
    GOOG.entries.push(Object.assign({ id, x, side, tier, kind, label }, more));
};

// 每一项占一个排版位置。nameFor 允许名称和 PTO 各自打开独立词条。
GOOG.axisLabels = function (entries) {
    const names = new Map(entries.filter(e => e.nameFor).map(e => [e.nameFor, e]));
    const labels = [];
    for (const e of entries) {
        if (e.nameFor) { continue; }
        const name = names.get(e.id) || (e.sub && !e.subSide ? e : null);
        labels.push({ e, side: e.side, sub: false, name });
        if (e.subSide) { labels.push({ e, side: e.subSide, sub: true, name: null }); }
    }
    return labels;
};

// 竖排每侧只有一列。不同刻度不借用彼此的行，同刻度的多个标签围绕一个点排列。
GOOG.placeInColumn = function (column, item, anchor, length, spacing) {
    const group = column.filter(b => b.anchor === anchor);
    const height = group.reduce((h, b) => h + b.span + spacing, item.span);
    let start = anchor - height / 2;
    if (start < 3 || start + height > length - 3) { return false; }
    if (column.some(b => b.anchor !== anchor && start < b.left + b.span + spacing &&
        start + height + spacing > b.left)) { return false; }
    item.anchor = anchor;
    group.push(item);
    for (const b of group) {
        b.left = start;
        start += b.span + spacing;
    }
    column.push(item);
    return true;
};
