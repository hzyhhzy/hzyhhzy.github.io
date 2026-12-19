// 以整数格标出主地标。格内的距离只用于排版，精确等式和界见各词条。
window.GOOG = window.GOOG || {};

GOOG.axis = {
    min: -0.3,
    max: 10.45,
    theoryStart: 4.25,
    gap: [8.14, 8.86],
    end: 10.2,
    stages: [
        { from: 0, to: 1, name: '日常数与超运算' },
        { from: 1, to: 2, name: '快速增长层级' },
        { from: 2, to: 3, name: 'Veblen 与坍缩' },
        { from: 3, to: 4, name: '多行 BMS' },
        { from: 4, to: 5, name: 'Y 与三阶算术' },
        { from: 5, to: 7, name: '高阶算术与集合论' },
        { from: 7, to: 8.14, name: '大基数与 Laver 表' },
        { from: 8.86, to: 10.2, name: '不可计算' }
    ],
    // 缩略图和画布共用地标。窄屏只写 PTO 的理论名。
    marks: [
        ['one', '1'], ['omega', 'ω'], ['epsilon0', 'PA'], ['bo', 'Π¹₁'], ['bms-limit', 'Z₂'],
        ['z3', 'Z₃'], ['z-omega', 'Zω'], ['zfc', 'ZFC'], ['zfc-i0', 'I₀'], ['bb', 'BB'], ['rayo', 'Rayo']
    ],
    kinds: {
        number: '数', func: '函数', ordinal: '序数', notation: '记号', theory: '理论', topic: '专题'
    },
    status: {
        lean: 'Lean 形式化', proved: '已证明', paper: '研究稿', cond: '条件成立', conj: '猜测', est: '估计', open: '未知'
    }
};

GOOG.entries = [];
// tier 控制开始显示的缩放级别。sub 是同一词条在轴另一侧的别名。
GOOG.add = function (id, x, side, tier, kind, label, more) {
    GOOG.entries.push(Object.assign({ id, x, side, tier, kind, label }, more));
};
