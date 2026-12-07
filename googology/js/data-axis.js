// 主轴与支线的几何。横坐标单位是“格”：1、ω、ε₀、BO、BMS、Z₃、Z_ω、ZFC、ZFC+I₀
// 依次落在 0…8，之后经省略号进入不可计算段。格内的小数位置只用于排版。
window.GOOG = window.GOOG || {};

GOOG.axis = {
    min: -0.3,
    max: 10.45,
    fork: 4.225,            // 唯一的分叉点，在 KP+ω₁ 稍左
    gap: [8.14, 8.86],      // 省略号所在的断口
    end: 10.2,
    stages: [
        { from: 0, to: 1, name: '日常数与超运算' },
        { from: 1, to: 2, name: 'FGH 与 ε₀ 以下' },
        { from: 2, to: 3, name: 'Veblen 与序数坍缩' },
        { from: 3, to: 4, name: '多行 BMS' },
        { from: 4, to: 5, name: '山脉记号与前沿' },
        { from: 5, to: 8.14, name: '只有理论到达的强度' },
        { from: 8.86, to: 10.2, name: '不可计算' }
    ],
    marks: [
        { x: 0, t: '1' }, { x: 1, t: 'ω' }, { x: 2, t: 'ε₀' }, { x: 3, t: 'BO' }, { x: 4, t: 'BMS' },
        { x: 5, t: 'Z₃' }, { x: 6, t: 'Z<sub>ω</sub>' }, { x: 7, t: 'ZFC' }, { x: 8, t: 'ZFC+I₀' },
        { x: 9.2, t: 'BB' }, { x: 9.9, t: 'Rayo' }
    ],
    // 主轴地标向支线投下的参考竖线。
    grid: [4.25, 4.5, 5, 6, 7, 7.5, 8],
    // 支线从分叉点依次向下排开；tie 表示用虚线系回主轴的位置。
    lanes: [
        { id: 'frontier', name: '前沿记号', n: 1, to: 5, tail: 0.3 },
        { id: 'laver', name: 'Laver 支线', n: 2, to: 7.8, tail: 0.25, tie: 7.5 },
        { id: 'other', name: '其他', n: 3, to: 7.8, tail: 0.25 }
    ],
    kinds: {
        number: '数', func: '函数', ordinal: '序数', notation: '记号', theory: '理论', topic: '专题'
    },
    status: {
        lean: 'Lean 形式化', proved: '已证明', cond: '条件成立', conj: '猜测', est: '估计', open: '未知'
    }
};

// 词条登记。side 是标签所在一侧（up / down），tier 是显示档位（0 最先显示，3 最后）。
GOOG.entries = [];
GOOG.add = function (id, x, side, tier, kind, label, more) {
    GOOG.entries.push(Object.assign({ id: id, x: x, side: side, tier: tier, kind: kind, label: label, lane: 'main' }, more));
};
