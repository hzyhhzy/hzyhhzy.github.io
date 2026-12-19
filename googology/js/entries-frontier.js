// 词条：从完全二阶算术到不可计算函数。
(function () {
    'use strict';
    var A = GOOG.add, R = String.raw;
    var COL = 'https://github.com/hzyhhzy/column-ordinal-notations-hzy';
    var COLB = COL + '/blob/main/';
    var PTO = 'https://github.com/hzyhhzy/proof-theoretic-ordinal-results';
    var LAVER = 'https://github.com/hzyhhzy/laver-table-results';
    var YLEAN = 'https://github.com/Phyrion1343/1Y-Well-Ordering-Lean';
    var NER = 'https://smilelee-lyx.github.io/ne-rewritten/';
    var IBLP = 'https://github.com/zball-bz/IBLP-PTO-Lean/blob/22a16f5008816ea8c52de9e37b3748202c3b0102/';
    var YPTO = 'https://github.com/Phyrion1343/WO-PTO-Lean/blob/b4dc2463930f30eea58652e6055ad94e9380e1be/';
    var LT = 'https://github.com/Rogerhu12/laver-reflection/blob/90b46bfe40481994ea73a3d79de9dd3b9ff8423b/LTF/Transfer/';

    // ---------- BMS 极限 ----------
    A('bms-limit', 4, 'up', 0, 'ordinal', R`$\PTO(Z_2)$`, {
        old: [103, 105, 130], sub: 'BMS 极限', subSide: 'down', aliases: ['BMS', 'BM4'], search: 'lim(BMS) Z₂',
        title: R`$\PTO(Z_2)$ 与 BMS 极限`,
        reps: [
            ['普通 Y 与 iBLP', R`$|Y(1,3)|=R(01)=\lim(\mathrm{BMS})$`],
            ['证明论序数', R`$\lim(\mathrm{BMS})=\PTO(Z_2)$`]
        ],
        facts: [
            ['lean', R`Adam P. Goucher 在 Rachel Hunter 的 BMS 良序证明基础上形式化了 BMS 极限等于完全二阶算术 $Z_2$ 的证明论序数。`]
        ],
        body: R`Bashicu 矩阵系统（BMS）用自然数矩阵表示序数。展开时按各行的父关系找出需要复制的列，复制后再按规则抬高。所有有限高度合起来的极限，在普通 Y 中恰好是严格小于 $(1,3)$ 的标准式的序型。社区里也称这个极限为 [SHO](#sho)。

Goucher 的等号分两个方向。给定 $Z_2$ 中一个递归线序的良序证明，可将该线序嵌入一个有限高度的 BMS 种子以下。反方向上，每个固定高度的种子初段都有 $Z_2$ 可证良序的递归表示。这些种子在 BMS 中共尾。

## 固定行数的极限

采用 BM4 规则，一行标准矩阵的序型是 $\PTO(\mathrm{ACA}_0)=\varepsilon_0$。对每个 $n\ge1$，至多 $n+1$ 行的标准矩阵按原序排列，序型恰好等于 $\PTO(\Pi^1_n\CA)$。

| 行数上限 | 序型 | 表示截点的两列 |
| 1 | [$\varepsilon_0$](#epsilon0) | $(00)(11)$ |
| 2 | [BO](#bo) | $(000)(111)$ |
| 3 | [TSSO](#tsso) | $(0000)(1111)$ |
| $n+1$（$n\ge1$） | $\PTO(\Pi^1_n\CA)$ | $(0^{n+2})(1^{n+2})$ |

表中幂表示重复次数。每个截点的行数都比相应的行数上限多一。把所有有限行合起来，就到达 $Z_2$。在原版 [iBLP](#iblp) 中，依次操作 $[0][1]$ 后的图也截出同一序型。`,
        links: [['Goucher 的等号定理', 'https://github.com/apgoucher/z2_eq_bm4/blob/master/Z2BM4/Equality.lean'],
            ['有限行及截点等号', PTO + '/blob/main/bms-bounds/Forest.lean'], ['本原递归版本', PTO + '/blob/main/bms-bounds/Primitive.lean'],
            ['iBLP 01 初段', IBLP + 'lean/JointNext/First.lean'], ['BMS 良序形式化', 'https://github.com/EgoFakeFantasy/BMS-Well-Ordering-Lean'], ['在 NER 里展开', NER]]
    });

    A('sho', 4, 'up', 1, 'ordinal', 'SHO', {
        title: 'SHO（Small Hydra Ordinal）', nameFor: 'bms-limit',
        aliases: ['Small Hydra Ordinal'],
        definition: 'SHO 是 [BMS 的极限](#bms-limit)，即允许任意有限行时，所有标准矩阵所表示的序数的上确界。',
        links: [['Googology Wiki 的 SHO 词条', 'https://wiki.googology.top/index.php/SHO']]
    });

    // ---------- 4 → 5：山脉记号 ----------
    A('tbms', 4.1, 'down', 3, 'notation', 'TBMS', {
        old: [123], pos: 'guess', title: 'TBMS：行高也用记号表示的 BMS', search: '134258a 13425810 134258 TBMS Limit',
        reps: [
            ['普通 Y 中的截点（有条件）', R`$\lim(\mathrm{TBMS})=|Y(1,3,4,2,5,8,10)|$`],
            ['整个极限在 BTBMS 中的位置', R`$\lim(\mathrm{TBMS})=\left|()(1^{(2,1)})\right|_{\mathrm{BTBMS}}$`]
        ],
        facts: [
            ['lean', R`$\lim(\mathrm{BMS})<\lim(\mathrm{TBMS})<|Y(1,4)|<\lim(Y)$。这里的 $Y$ 是普通 1-Y。`],
            ['proved', R`$\lim(\mathrm{TBMS})<|\mathrm{SRD}(1,2,4,8,4,2)|<\lim(\mathrm{SRD})$。`]
        ],
        body: R`普通 TBMS 的每个条目记录自然数和行高，行高本身可以是 TBMS 式。顶端种子从空列 $()$ 出发，每升一层就把上一层的整个种子放到右列 1 的上标里。所有有限层的种子在 TBMS 中共尾。

Phyrion 证明 TBMS 的极限严格低于普通 Y 的极限。zball 给出了更紧的界。[弱递归理论](#weak-tr)的证明论序数严格高于 TBMS 的极限，又严格低于 [$Y(1,4)$](#y-14) 的秩。

公开比较稿把 $Y(1,3,4,2,5,8,10)$ 以下的标准域嵌入 TBMS。这给出了下界方向。11 月 19 日的反向稿在这个端点以下承载各有限层种子及全部后代。上表的等号沿用该稿引用的历史引理，整条论证仍待独立复核。

SRD 中还有更紧的上界。计数列 $(1,2,4,8,4,1,2,9,38,4,12,42,44)$ 所在的标准项足以承载全体 TBMS，而且严格小于 $\mathrm{SRD}(1,2,4,8,4,2)$。

较低处的一个精确对应是 $|Y(1,3,4,2,5,8)|=|\mathrm{SRD}(1,2,4,8,4)|=\left|()(1^{\omega^2})\right|_{\mathrm{TBMS}}$。右列的行高是 $\omega^2$。

## 固定指标的下降

以 $\mathcal T$ 表示普通 TBMS 顶元，$S_{\mathcal T}(n)$ 计从顶元开始始终取同一个 $[n]$ 到空为止的全部步数，首步也计入。采用默认基本列及后继步迭代 $x+1$ 次的快速增长层级，12 月 11 日的研究稿给出

$S_{\mathcal T}(100n+100)<F_{\mathcal T}(n)\qquad(n\ge6).$

与 [SRD](#srd) 的固定 $[1]$ 下降比较时，要同时核对展开指标和首步的计数方式。`,
        links: [['全域比较', YPTO + 'OrdinalPTO.lean'], ['TBMS 与可数良序递归，tbms_weak', IBLP + 'lean/GapNext/DynamicClosure.lean'],
            ['可数良序递归的严格界，scale', IBLP + 'lean/JointNext/Clocks.lean'], ['Y 到 TBMS 的嵌入与 SRD 中的上界', COLB + 'research/srpd-tbms/continuation/README.zh-CN.md'],
            ['递归 TBMS 的种子、行高与截行', COLB + 'research/srpd-tbms/archive/output/tbms-e0mn-bridge-20260925/RECURSIVE-ENDPOINT-CLOSURE.zh-CN.md'],
            ['NER 里的普通 TBMS 定义', 'https://github.com/SmileLee-lyx/ne-rewritten/blob/master/src/notations/BM-like/TBM.ts']]
    });
    // 共用一份候选对照。两个词条的已证结论分别列出。
    var srdComparisons = [
        ['记号别称', 'S🎄O（圣诞树）'],
        ['候选序数名', 'LRPO（Large Right Projection Ordinal）'],
        ['Y 候选', R`$Y(1,3,4,2,5,8,10,4,9,14,17,10)$`],
        ['BTBMS 候选', R`$()(1^{(2,1)})(2)$`]
    ];
    var lrpoSource = ['Googology Wiki 的 LRPO 词条', 'https://wiki.googology.top/index.php/LRPO'];
    A('srd', 4.2, 'down', 2, 'notation', 'SRD', {
        old: [124], pos: 'guess', title: 'SRD 父列表记号',
        search: '1,2,4,2 1,1,2,4,2 1,2,4,8,4,2 1,3,4,2,5,8,10,4,9,14,17,9',
        reps: srdComparisons,
        facts: [
            ['conj', R`SRD 的极限可能等于[弱 $\Pi^2_0\text{-}\mathrm{TR}_0$ 的证明论序数](#weak-tr)。上表两个候选式的等号也都待证。`],
            ['proved', R`$\lim(\mathrm{SRD})$ 等于普通 $\varepsilon_0\mathrm{MN}(1,3)$、$\mathrm{RPD}(1,2)$、$\mathrm{ARD}(1,1,3)$、$\mathrm{ARD2}(1,1,3)$、$\mathrm{IPD}(1,2)$ 各自严格以下的序型。`],
            ['proved', R`$\lim(\mathrm{TBMS})<\lim(\mathrm{SRD})\le\left|()(1^{(2,1)})(2)\right|_{\mathrm{BTBMS}}$。`],
            ['cond', R`沿用比较档案列明的历史引理，$|Y(1,3,4,2,5,8,10,4,9,14,16,6,9)|\le\lim(\mathrm{SRD})$。`]
        ],
        body: R`每一列只记一个非增的父地址列表。展开时反射复制、搬运父地址并补层。展开图像一棵越长越高的圣诞树，所以也叫 [S🎄O](#lrpo)。LRPO 是中文 Googology Wiki 给上表两个候选式所用的序数名。

在 [BTBMS](#btbms) 中，目前最紧的已证上界写作 **()(1^(2,1))(2)**。末尾的 (2) 单独成列。每个 SRD 种子及其所有后续展开，都能在这个端点的某个严格后代中模拟。对所有种子取上确界，便得到上面的非严格上界。若要证明等号，还须反向控制该端点的每个基本列项及其全部后代。旧候选 $()(1^{(2,1)},1)$ 更大，从它依次取 $[2][0]$ 就到达新端点。

## 普通 Y 中的上界

12 月 14 日的研究稿通过单层反射对得到更直接的上界

$\lim(\mathrm{SRD})<|Y(1,5)[17]|<|Y(1,5)|=R(023).$

这里用隐含首根的 SRD，起点本身不计入序型。中间的 Y 式有 18 列，依次是 $1,4,4^2,\ldots,4^{17}$。它高于 [$Y(1,4)$](#y-14)，因而单靠这个界还不能确定 SRD 在 $Y(1,4)$ 的哪一侧。专门用于 SRD 的比较稿待公开复核。

## 以 17、10 结尾的十二项候选

@最菜萌新 提出用上表的十二项 Y 式表示整个 SRD 的极限。若能证明这个式子的秩等于[弱递归理论的证明论序数](#weak-tr)，还需要单独比较该理论和 SRD。

十二项式的基本列已有精确公式。保留前八项 $(1,3,4,2,5,8,10,4)$，在后面重复拼接 $(9,14,17)$ 共 $m+1$ 次，就得到第 $m$ 项，$m$ 从零开始。这些项的秩严格递增，上确界就是十二项式的秩。要直接证明 SRD 的极限等于它，可以尝试证明这列秩和 SRD 顶元的基本列秩互相共尾。

## SRD 内的两个分界点

$\left|\mathrm{SRD}(1,2,4,2)\right|=\lim(\mathrm{BMS})$。计数列 $(1,2,4,2)$ 省略了首根，显式写出首根便是 $(1,1,2,4,2)$。从 $n=0$ 起，这个端点的第 $n$ 个基本列项恰好对应 $3n+2$ 行的 BMS 两列种子（首列全 0，次列全 1）。第零项的值是 $\varepsilon_0$。接着是五行、八行等种子，行数共尾。计数显示依次截在 $(1,2,4,1,2,7,1,2,10,\ldots)$ 的各个三列块末尾。

有限项的另一个猜测是 $|\mathrm{SRD}(1,2,4,8,4,2)|\overset{?}{=}|Y(1,3,4,2,5,8,10,4,9,14,17,9)|$。这里的 Y 候选以 9 结尾，全域极限的 Y 候选以 10 结尾。已证 $\lim(\mathrm{TBMS})<|\mathrm{SRD}(1,2,4,8,4,2)|<\lim(\mathrm{SRD})$。两个 Y 候选的等号仍待证明。

## 每一步都取 1 会怎样

记 $S$ 为 SRD 起点。从 $S[n]$ 开始一直取 $[1]$，到空图为止的总步数记作 $D(n)$，不计最初取 $[n]$ 的那一步。快速增长函数从 $F_0(x)=x+1$ 开始，后继步迭代 $x+1$ 次，极限步取 $[x]$。12 月 10 日的研究稿给出

$D(n)<F_S(n)<D(n+3)\qquad(n\ge2).$

这里固定的是首步以后的展开指标。下面的短程序使用另一条规则，每次展开后都会增加指标。

## 大数高尔夫

下面的 226 字符 JavaScript 程序从顶端项和指标 9 出发。每一步按当前指标展开，再把指标加 1，最后输出指标。这里按整数、数组和时间均无上限的理想化机器解释。可读的参考版可用来核对小规模的展开。`,
        code: ['srd-golf', 'srd-ref'],
        links: [lrpoSource, ['十二项式的基本列与共尾性', IBLP + 'lean/dependencies/GapBridge/YStar.lean#L88'],
            ['单层反射对的界', YPTO + 'OneYTruth/PairPTO/Canonical.lean'],
            ['SRD 定义', COLB + 'notations/SRPD/definition.zh-CN.md'], ['公共初段的对应', COLB + 'notations/SRPD/correspondence.zh-CN.md'],
            ['SRD 到 BTBMS 星形根的嵌入证明', 'sources/srd-btbms.html'], ['两个 Y 候选与现有界', COLB + 'research/srpd-tbms/continuation/README.zh-CN.md'], ['末段 16,6,9 的条件性下界', COLB + 'research/srpd-tbms/continuation/papers/output/srpd-limit-y-lower-20261001/FINITE-STRUCTURAL-GRADE-CARRIER.zh-CN.md']]
    });
    A('weak-tr', 4.2, 'up', 2, 'theory', R`$\PTO(\text{weak }\Pi^2_0\text{-}\mathrm{TR}_0)$`, {
        title: R`弱 $\Pi^2_0\text{-}\mathrm{TR}_0$ 与可数良序上的递归`,
        prio: 1, aliases: ['weak Π²₀-TR₀', '弱递归'], search: '两块开放 截断 SRD transfinite recursion',
        reps: srdComparisons,
        facts: [
            ['lean', R`这个理论的证明论序数严格高于 [TBMS 极限](#tbms)，严格低于 [$Y(1,4)$ 的秩](#y-14)。`],
            ['conj', R`[SRD](#srd) 的极限、上表两个候选式的秩与这个证明论序数是否相等，仍待证明。`]
        ],
        body: R`先在自然数的一个子集上给出一个良序，再沿这个次序逐步构造实数集。每一步都能读取更早各步的结果。递归规则允许量化自然数和实数，也允许把已有的实数集当作参数，但不能量化实数集。

这里**每次选定一个良序**。换一个良序，可以另给一份结果表。[普通 Y 极限](#y-limit)所对应的理论要求一份表同时覆盖全部可数良序编码。

## 两块的开放截断

弱版和两块的开放截断能证明相同的递归良序断言。Bare Gap 取两块时，局部版和整体版的证明论序数都恰好达到 $|Y(1,4)|$，严格高于开放截断。

## 与 SRD 和 LRPO 的比较

《普通 TBMS 与 SRD 的证明论位置》提出，对每个事先固定的 $m$，弱版都能证明 [SRD](#srd) 顶元第 $m$ 个基本列项以下的标准序良序。若这一步成立，对所有 $m$ 取上确界便得到

$$\lim(\mathrm{SRD})\le\PTO(\text{weak }\Pi^2_0\text{-}\mathrm{TR}_0)<|Y(1,4)|.$$

左侧是待复核的纸面论证，右侧是已形式化的严格上界。图上把 SRD 和这个理论放在同一刻度，方便比较。

中文 Googology Wiki 在 [LRPO](#lrpo) 条目中列出了十二项 Y 式、BTBMS 三列式和弱递归理论。zball 的形式化在用到十二项式与弱递归的等号时，将它列为假设。`,
        links: [['可数良序递归的定义与开放截断', IBLP + 'gap-next/weak.md'],
            ['TBMS 的严格下界比较', IBLP + 'lean/GapNext/DynamicClosure.lean'],
            ['两种递归的严格界，scale', IBLP + 'lean/JointNext/Clocks.lean'], ['普通 Y 的整数点', IBLP + 'lean/JointNext/Integer.lean'],
            ['Bare Gap 的局部和整体截断', YPTO + 'OneYTruth/BareGap/Exact.lean#L31'],
            ['弱递归的已证下界', IBLP + 'gap-next/five.md'], ['等号作为前提的用法', IBLP + 'lean/dependencies/Weak/Anchor.lean#L43'], lrpoSource]
    });
    A('lrpo', 4.2, 'up', 2, 'ordinal', 'LRPO / S🎄O', {
        nameFor: 'weak-tr', pos: 'guess',
        aliases: ['LRPO', 'S🎄O', '圣诞树', 'Large Right Projection Ordinal'],
        definition: R`**LRPO**（Large Right Projection Ordinal）在中文 Googology Wiki 中对应[弱 $\Pi^2_0\text{-}\mathrm{TR}_0$ 的证明论序数](#weak-tr)。

**S🎄O**（圣诞树）指 [SRD 的极限](#srd)。两者是否相等仍待证明。`,
        links: [lrpoSource]
    });
    A('y-1343', 4.26, 'down', 4, 'ordinal', R`$Y(1,3,4,3)$`, {
        old: [125],
        facts: [['proved', R`$|Y(1,3,4,2,5,8,10)|<|Y(1,3,4,3)|<|Y(1,4)|$`]],
        body: R`普通 Y 的标准式按数字字典序排列。比较前两个 Y 式时，前三列 $(1,3,4)$ 相同，第四列分别是 2 和 3，足以决定严格次序。第一个式子与 [TBMS 极限](#tbms) 的对应还用到了另外的比较引理。`,
        links: [['普通 Y 的字典序定理', YLEAN], ['七项种子的嵌入', COLB + 'research/srpd-tbms/continuation/README.zh-CN.md']]
    });
    A('y-14', 4.32, 'down', 3, 'ordinal', R`$Y(1,4)$`, {
        old: [107], search: '普通 1-Y Bare Gap 两块', title: R`普通 Y 的种子 $Y(1,4)$`,
        facts: [
            ['lean', R`$|Y(1,4)|=R(022)<|Y(1,5)|=R(023)<\lim(Y)$。`],
            ['lean', R`Bare Gap 取两块时，局部版和整体版的证明论序数都恰好等于 $|Y(1,4)|$。`]
        ],
        body: R`任一以 $(1,3)$ 开头的普通 Y 标准式都在 $(1,4)$ 之前。这里的竖线只数严格在这个种子之前的标准式。

一般地，对 $n\ge2$，有 $|Y(1,n+2)|=R(02[n])$。依次令 $n=2,3,\ldots$ 就得到一串在 [普通 Y 极限](#y-limit) 以下共尾的点。换成[弱 $\omega$-Y](#omega-y)，同样写成 $(1,4)$ 的种子已经达到整个普通 Y 的极限。`,
        links: [['Bare Gap 整数点定理', YPTO + 'OneYTruth/BareGap/Exact.lean#L31'], ['iBLP 整数点对应', IBLP + 'lean/JointNext/Integer.lean'], ['普通 Y 的字典序', YLEAN]]
    });
    A('y-15', 4.4, 'down', 4, 'ordinal', R`$Y(1,5)$`, {
        search: '普通 1-Y Bare Gap 三块',
        facts: [
            ['lean', R`$|Y(1,5)|=R(023)$。`],
            ['lean', R`Bare Gap 取三块时，局部版和整体版的证明论序数都恰好等于 $|Y(1,5)|$。`]
        ],
        body: R`从原版 [iBLP](#iblp) 的起始图依次取 $[0][2][3]$，严格在所得图之前的标准图，与普通 Y 中严格在 $(1,5)$ 之前的标准式有相同的序型。前一个整数点是 [$Y(1,4)$](#y-14)，后面还有 $(1,6),(1,7),\ldots$。`,
        links: [['Bare Gap 整数点定理', YPTO + 'OneYTruth/BareGap/Exact.lean#L31'], ['iBLP 整数点对应', IBLP + 'lean/JointNext/Integer.lean']]
    });
    A('y-limit', 4.52, 'up', 2, 'notation', R`$\PTO(\Pi^2_0\text{-}\mathrm{TR}_0\text{ on }(\mathrm{WO},<_{\mathrm{ot}}))$`, {
        old: [108], sub: 'Y 序列', subSide: 'down', search: 'lim(Y) 1-Y Yukito Y极限 RPD 固定时钟 Bare Gap Thin Gap 全体可数序数递归 可数良序编码 simultaneous recursion on well-order codes Π²₀-TR₀',
        title: '普通 Y 序列与全部可数良序编码上的同时递归',
        reps: [
            ['整个标准域', R`$\displaystyle\lim(Y)=\sup_{m\ge2}|Y(1,m)|=R(02)$`]
        ],
        facts: [
            ['lean', R`普通 Y 的极限恰好是沿 $(\mathrm{WO},<_{\mathrm{ot}})$ 同时递归的理论的证明论序数。`],
            ['lean', R`从种子 $(1,m)$（$m\ge2$）生成的标准域按数字字典序良序。从任意首项为 1 的有限正整数序列出发，每条实际展开链都终止。`]
        ],
        body: R`Yukito 的普通 Y 序列把有限数列展开成带祖先边的差分山脉。每个种子给出一个初段。第二项取遍所有大于等于 2 的自然数，才得到上面的全域极限。

种子 $(1,3)$ 的严格前段恰好对应全体普通 BMS，因而 $\lim(\mathrm{BMS})=|Y(1,3)|<|Y(1,4)|<\lim(Y)$。

## 递归按什么顺序进行

图中的 $\Pi^2_0\text{-}\mathrm{TR}_0\text{ on }(\mathrm{WO},<_{\mathrm{ot}})$ 是描述性写法。$\mathrm{WO}$ 包含模型承认的全部可数良序编码。$x<_{\mathrm{ot}}y$ 表示 $x$ 编码的良序与 $y$ 编码的良序的一个真初段同构。

把序数看作递归的阶段编号。第 $0$ 步没有历史可读，第 $1$ 步能读第 $0$ 步的结果。到了第 $\omega$ 步，就能读取所有有限步的结果。再往后的 $\omega+1$ 步还能读到第 $\omega$ 步的结果。这个过程还可以继续到 $\omega\cdot 2$、$\omega^2$ 等阶段。

每个编码给出自然数的一个子集和其上的良序。对每条允许的递归规则，公理要求**一份结果表同时覆盖所有编码**。每个编码都能读取序型严格较小的编码的结果。例如，自然数和非负偶数按通常次序排列，序型都是 $\omega$。规则能区分这两个编码，但它们处在同一阶段，不能互相读取。

每一步给出一个实数集。规则可以量化自然数和实数，也可以使用已有的实数集作参数，但不能量化实数集。如果[每次只沿一个给定的可数良序递归](#weak-tr)，得到的理论就弱得多。

## 与 Gap 理论的关系

Phyrion 证明，对每个正整数 $n$，Bare Gap 截在 $n$ 块时，局部版和整体版的证明论序数都等于普通 Y 中种子 $(1,n+2)$ 的秩。取一、二、三块，依次得到 [BMS 极限](#bms-limit)、[$Y(1,4)$ 的秩](#y-14)和 [$Y(1,5)$ 的秩](#y-15)。取遍所有正整数 $n$，这些秩的上确界就是普通 Y 的极限。

zball 还给出了逐程序的比较。给定一个用程序描述的次序，同时递归理论能证明它良序，当且仅当某个有限块的 Bare Gap 整体版能证明同一件事。

Thin Gap 的第一层已经严格超过普通 Y 的极限，仍低于[弱 $\omega$-Y](#omega-y) 的极限。

## 与 RPD 的比较

记 $\kappa_r$ 为 $r$ 层有限反射对的最小承载序型。Phyrion 的上确界定理给出 $\sup_r\kappa_r=\lim(Y)$。12 月 15 日的研究稿把 RPD 的两列种子夹在相邻层之间

$\kappa_r<|\mathrm{RPD}(1,r+2)|<\kappa_{r+1}.$

这些种子在 RPD 中共尾。若采用该稿的夹界，就得到 $\lim(\mathrm{RPD})=\lim(Y)$。下方链接可核对上确界定理，RPD 夹界仍待公开复核。名称相近的 [SRD](#srd) 只对应 RPD 中的一个初段。`,
        links: [['全域与 02 的等号', IBLP + 'lean/YNext/OneYExact.lean'], ['编码及真初段关系', IBLP + 'lean/Strong/Clock.lean'],
            ['固定时钟与有限截断', IBLP + 'z3-next/strong.md'],
            ['逐程序等价，exact_blocks', IBLP + 'lean/Strong/Exact.lean'], ['固定时钟与 Thin Gap，strong_y', IBLP + 'lean/JointNext/Clocks.lean'],
            ['Bare Gap 的整数点', YPTO + 'OneYTruth/BareGap/Exact.lean'],
            ['有限反射对的上确界', YPTO + 'OneYTruth/PairPTO/Canonical.lean'],
            ['实际展开与标准域的 Lean 定理', YLEAN + '/blob/main/formalization/Concrete/OneYTruth/ActualWellOrdering.lean'],
            ['BMS 与 Y(1,3) 的参照约定', COLB + 'research/ordinal-comparisons-20260914/README.zh-CN.md'],
            ['弱集合论内的良序证明', COLB + 'proofs/paper/well-ordering.zh-CN.md']]
    });
    A('omega-y', 4.68, 'down', 2, 'notation', R`$\omega$-Y`, {
        old: [109], title: R`$\omega$-Y（weak magma）的极限`, search: 'wY omega_Y_weak CWY2 弱 ω-Y',
        facts: [
            ['lean', R`记 $W$ 为弱版的极限。$R(030111)\le W\le \PTO(\Pi^2_1\CA)$，同时 $W\le\PTO(KP_\omega+\exists\omega_1)$。`],
            ['proved', R`在 $KP_\omega+$“存在不可数序数”中，首项为 1 的非空式不能无限展开，标准生成域按字典序良序`],
            ['proved', R`$\lim(\omega\text{-}Y)=\lim(\mathrm{CWY2})\le|\varepsilon_0\mathrm{MN}(1,3,14,2)|<|\varepsilon_0\mathrm{MN}(1,4)|$`]
        ],
        body: R`这里取 NER 的 ω-Y 菜单下的 weak magma。山脉点的高度用低于 $\omega^\omega$ 的有限 Cantor 系数列表示。顶元的基本列是种子 $(1,n+1)$。其中 $(1,4)$ 的秩等于 $R(02)$，即整个[普通 Y](#y-limit) 的极限。

Phyrion 的比较定理给出了一列有限维的 Thin Gap 理论。一维理论的证明论序数已经严格超过普通 Y 的极限。取所有正有限维的上确界，恰好得到弱 $\omega$-Y 的极限 $W$。

$\lim(Y)<\PTO(\text{Thin Gap}_1)<W=\sup_{k\ge1}\PTO(\text{Thin Gap}_k).$

无特殊列版 CWY2 用每个父列的最高轮廓编码该山脉。编码与默认基本列逐项交换，并在标准域上给出序同构。转入普通 $\varepsilon_0\mathrm{MN}$ 时用的是另一种保序嵌入：每个源式的像都严格低于 $(1,3,14,2)$，对整个源域取上确界只得到 $\le$。`,
        links: [['有限维理论与上确界', YPTO + 'OrdinalPTO.lean'], ['两个上界和 iBLP 下界', IBLP + 'lean/KPLevels/Location.lean'],
            ['CWY2 逐项等价及所用的 ω-Y 引理', COLB + 'proofs/paper/cwy2-equivalence.zh-CN.md'],
            ['普通 ε₀MN 中的目标及严格后代证明', COLB + 'research/order-comparisons/proofs/cwy2-e0mn-cover-20260917/CWY2-wY-le-e0MN.zh-CN.md']]
    });
    A('e0mn', 4.84, 'down', 2, 'notation', R`$\varepsilon_0\mathrm{MN}$`, {
        old: [126], search: 'e0MN mountain notation M13 RPD ARD ARD2 IPD', title: R`普通 $\varepsilon_0$ 山脉记号`,
        facts: [
            ['proved', R`普通版和搬运隐含系数 1 的 strong 版可以双向保序嵌入，$\lim(\mathrm{strong}\text{-}\varepsilon_0\mathrm{MN})=\lim(\varepsilon_0\mathrm{MN})$。`],
            ['proved', R`普通版按默认基本列生成的标准域在 $KP_\omega+$“存在不可数序数”中可证良序。`]
        ],
        body: R`普通版和 strong 版均由 @test_alpha0 提出。普通版的列记录父地址和低于 $\varepsilon_0$ 的行标。行标的上界约束每一条记录，整套记号的极限还取决于各列怎样相互作用。

《strong e0MN 与普通 e0MN 的极限比较》使用两列种子，右列的行标是一座有限的 $\omega$ 塔，从 1 开始，每次取 $\omega$ 的幂增加一层。每个版本在任一这样种子处的闭初段，都能严格保序嵌入另一版本中塔高多两层的种子以下。对塔高取上确界就得到两版极限相等。相同输入在两版中仍可能展开得不同。

## 其他记号在普通版中的位置

整个 [SRD](#srd) 的序型恰好等于普通版计数列 $(1,3)$ 以下的序型。strong 版中同一个初段的端点是 $(1,2)$。

| 源域 | 普通版的上界（计数列） |
| 整个 RPD | $(1,3,13,2)$ |
| 整个 ARD | $(1,3,14,1,6,54)$ |
| 整个 ARD2 | $(1,3,14,1,6,185)$ |
| 整个 ω-Y（weak magma） | $(1,3,14,2)$ |
| IPD 的 $(1,3)$ 以下 | $(1,3,11)$ |

这些嵌入把每个源项送到端点的严格后代。取整个源域的序型时得到非严格上界。例如 $\lim(\omega\text{-}Y)\le|\varepsilon_0\mathrm{MN}(1,3,14,2)|<|\varepsilon_0\mathrm{MN}(1,4)|$。`,
        links: [['各嵌入的源域、目标与证明', COLB + 'research/order-comparisons/README.zh-CN.md'],
            ['SRD 公共初段的双向对应', COLB + 'notations/SRPD/correspondence.zh-CN.md'], ['两种 e0MN 的作者与实现', COLB + 'external/README.zh-CN.md']]
    });
    A('kp-omega1', 5, 'up', 0, 'theory', R`$\PTO(\mathrm{KP}_\omega+\exists\omega_1)$`, {
        old: [127], aliases: ['KP+w1', 'KPw1', 'PTO(KPω+ω₁)', 'KPω+∃ω₁'], search: 'KP Kripke Platek KP+ω₁', title: R`$\mathrm{KP}_\omega$ 加上不可数序数的存在性`,
        facts: [
            ['lean', R`弱 $\omega$-Y 的极限 $W$ 满足 $R(02)<W\le\PTO(\mathrm{KP}_\omega+\exists\omega_1)$。`],
            ['open', '能证明各系统良序的最弱理论仍待确定。']
        ],
        body: R`$KP_\omega$ 是带无穷公理和完整集合归纳的 Kripke–Platek 集合论。“$\omega_1$ 存在”指存在不可数序数：有一个序数 $\nu>\omega$，不存在从 $\omega$ 到 $\nu$ 的满射。这里没有加入幂集或选择公理。

普通 Y、$\omega$-Y（weak magma）及普通 $\varepsilon_0\mathrm{MN}$ 的纸面良序论证都可用这一体系。它给出可证性的上界，最弱的充分理论仍待确定。

一些记号还能直接与其他记号的具体初段比较。例如普通 Y 可以嵌入 RPD，弱 $\omega$-Y 可以嵌入普通 $\varepsilon_0\mathrm{MN}$。

还有一条独立的上界。允许沿任意已有实数子域上的良序作低型递归，所得理论的证明论序数也至少为 $W$，且不超过 $\PTO(\Pi^2_1\CA)$。它和 $\mathrm{KP}_\omega+\exists\omega_1$ 的相对位置仍未确定。`,
        links: [['KP 和实数域递归的界', IBLP + 'lean/KPLevels/Location.lean'], ['公理约定', IBLP + 'z3-next/kp.md'], ['弱集合论里的良序证明', COLB + 'proofs/paper/well-ordering.zh-CN.md']]
    });
    A('pi21-ca0', 5.34, 'up', 2, 'theory', R`$\PTO(\Pi^2_1\CA)$`, {
        old: [132], prio: 1, search: 'Π²₁-CA₀ Pi21 三阶概括',
        title: R`$\PTO(\Pi^2_1\CA)$ 与三阶全称概括`,
        body: R`$\Pi^2_1$ 公式以一个全称的第三阶量词块开头，随后只量化数与实数。$\Pi^2_1\CA$ 对这类公式给出概括。作为对照，$\Pi^1_2$ 的交替量词量化的是实数，属于二阶算术。

这个理论的证明论序数给出了[弱 $\omega$-Y](#omega-y) 的上界。能否在这一理论中证明整个 [BLBMS](#blbms) 良序仍未解决。图中两种矩阵记号共用的色带横跨此处。`,
        links: [['三阶概括的等号', IBLP + 'lean/ZThree/Equality.lean'], ['弱 ω-Y 的上界', IBLP + 'lean/KPLevels/Location.lean']]
    });
    A('pi22-ca0', 5.68, 'up', 2, 'theory', R`$\PTO(\Pi^2_2\CA)$`, {
        search: 'Π²₂-CA₀ Pi22 三阶概括',
        title: R`$\PTO(\Pi^2_2\CA)$ 与三阶量词交替`,
        body: R`在第三阶全称量词块之后再允许一个第三阶存在量词块，就得到这里的概括片段。

[BLBMS v2](#blbms) 的全域良序证明用到了这一层。结合 [BTBMS](#btbms) 的截点定理，两个系统的极限都严格低于这个地标。这个上界仍可能改进。`,
        links: [['三阶概括的等号', IBLP + 'lean/ZThree/Equality.lean'], ['BLBMS 三阶上界', COLB + 'research/blbms/well-ordering.zh-CN.md']]
    });
    A('z3', 6, 'up', 0, 'theory', R`$\PTO(Z_3)$`, {
        old: [115], search: 'Z₃ 三阶算术', title: R`$\PTO(Z_3)$ 与三阶算术`,
        facts: [['lean', R`$\PTO(Z_3)=R(030)$，即 [iBLP (030)](#iblp) 的严格初段序型。`]],
        body: R`$Z_3$ 的三类对象是自然数、自然数集和自然数集的集合。三阶算术对其语言的所有公式采用概括公理。这里允许三类参数，基底中有归纳与外延性，无额外的选择公理。

每份证明只涉及有限层的概括，因此 $\PTO(Z_3)=\sup_{n\ge1}\PTO(\Pi^2_n\CA)$。`,
        links: [['三阶等号', IBLP + 'lean/ZThree/Equality.lean'], ['全部有限层', IBLP + 'lean/ZThree/AllLevels.lean']]
    });
    A('z-omega', 7, 'up', 0, 'theory', R`$\PTO(Z_\omega)$`, {
        old: [116], aliases: ['Zw', 'Zomega'], title: R`$\PTO(Z_\omega)$ 与全部有限阶算术`,
        body: R`$Z_\omega$ 是所有有限阶算术 $Z_n$ 的并。每份证明只用到有限多阶，因此 $\PTO(Z_\omega)=\sup_{1\le n<\omega}\PTO(Z_n)$。`
    });
    A('dqdn', 7, 'down', 4, 'notation', 'DQDN', {
        old: [129], pos: 'guess', title: 'DQDN：按需查询图列记号',
        facts: [
            ['proved', R`标准域按字典序良序，且 $\lim(\mathrm{DQDN})\ge\PTO(Z_\omega)$。`],
            ['open', R`DQDN 的极限是否恰好等于 $\PTO(Z_\omega)$？`]
        ],
        body: R`DQDN 用数列编码带自然数、递归和外部查询的 $F_\omega$ 类型程序。标准域由同一个顶元向下展开而成，按字典序比较。

每一层程序都对应一棵记录生成、计算和查询步骤的树。这一层的序型是 1 加上一个 $\omega$ 的幂，幂的指数就是这棵程序树的秩。从第零层起把这些贡献依次作序数加法，再对所有有限层数取上确界，就得到 DQDN 的极限。

从顶元取一次 $[2]$，所得项以下可以承载全部 BMS，因此该项严格以下的序型至少是 $\lim(\mathrm{BMS})=\PTO(Z_2)$。这个具体初段能否取等号也尚未确定。

一些熟悉的序数在这里需要很多列。已知 $\omega^\omega$ 的表示有 880 列，$\omega^{\omega\cdot2}$ 的表示有 1079 列。`,
        links: [['定义与字典序', COLB + 'notations/DQDN/definition.zh-CN.md'], ['标准域良序证明', COLB + 'proofs/paper/dqdn-well-ordering.zh-CN.md'],
            ['Z_ω 下界', COLB + 'research/dqdn/girard-oracle-bridge.zh-CN.md'], ['小序数的列数', COLB + 'research/dqdn/small-ordinals.zh-CN.md']]
    });
    A('loader', 7, 'down', 1, 'number', 'Loader 数', {
        old: [117], prio: 1, pos: 'guess', title: R`Loader 数 $D^5(99)$`,
        body: R`$D$ 是 Ralph Loader 在 2001 年 Bignum Bakeoff 获奖 C 程序中的函数。$D^5(99)$ 是比赛使用的记法，表示以 99 为初始参数嵌套调用五次。函数还会读取全局变量。

每次调用遍历二进制值不超过输入的候选编码，把合法的构造演算项正规化后打包。比赛要求整个 C 程序不超过 512 个非空白字符。

页面以有类型程序作参照，把它与 [$Z_\omega$](#z-omega) 和 [DQDN](#dqdn) 对齐。比赛给出的是一个确定的有限整数，没有由此算出 D 在快速增长层级中的精确下标。`,
        links: [['Bignum Bakeoff 结果与 loader.c', 'https://djm.cc/bignum-results.txt']]
    });
    A('zermelo', 7.08, 'up', 2, 'theory', R`$\PTO(Z)$`, {
        title: R`$\PTO(Z)$ 与 Zermelo 集合论`, search: 'Zermelo 策梅洛 Z集合论',
        body: R`这里的 $Z$ 指有完整分离和正则公理的 Zermelo 集合论，不加替换和选择公理。它和 $Z_2$、$Z_3$、$Z_\omega$ 的下标记法容易混淆，后面三者是不同阶的算术。

$Z$ 能为每个自然数 $n$ 构造自然数集的第 $n$ 次幂集。把这些有限层一次收成一个集合，则需要额外的存在性保证。右侧的 [$V_{\omega+\omega}$](#z-rank) 就提供了这样的保证。图上把 $Z$ 紧挨着 [$Z_\omega$](#z-omega) 画出。

[ω-Free Return](#free-return-omega) 给出一个具体的比较。研究稿证明，$Z$ 中每个可证全的一元程序都被它最终超过。加入替换得到 ZF 后，就能证明 ω-Free Return 对所有输入停机。`,
        links: [['McLarty，有限层幂集与收集', 'https://arxiv.org/pdf/1102.1773#page=1'], ['公理与可证全程序的约定', COLB + 'research/free-return/proof.zh-CN.md']]
    });
    var FR0 = COLB + 'research/zw-design/07-related/free-return/';
    var FR = COLB + 'research/free-return/';
    A('free-return', 7, 'down', 2, 'notation', 'Free Return', {
        title: R`Free Return 与 $Z_\omega$`, aliases: ['Free Return Zw', 'Free Return Zω', 'Free Return Zω版'],
        search: '自由返回 原版 物理高度 有限阶算术',
        facts: [
            ['paper', R`按初始高度依次排列各棵树的非空路径，所得序型为 [$\PTO(Z_\omega)$](#z-omega)。`],
            ['paper', R`原版数值程序取初始高度等于输入，所得函数最终严格超过每个 $Z_\omega$ 可证全的一元数值程序。`]
        ],
        body: R`Free Return 用一张表记录递归的历史。新行记住出生时的高度、当时的表和每个旧位置现在指向哪里。可以返回到旧表里任意一个仍然可用的原位。具体来说，该行出生前的表长恰好等于它的下标 $i$，并且当前的引用仍满足 $f(i)=i$。

一次返回会恢复那张旧表，在右边拼接当前表的副本，再决定哪些引用要接回旧表。原版只按物理高度比较，切口后的引用只能接回严格较低的行。

## 怎样得到序数

把每种允许的调用都保留为一个孩子，沿树走出的有限路径就是记号。比较两条路径时，真延伸排在前缀之前，否则看首次不同处的孩子编号。每棵树都去掉代表根的空路径。

研究稿对每个固定初始高度 $H\ge 3$ 给出的序型是 $\PTO(Z_{H-1})$。例如高度 3 对应 [BMS 极限](#bms-limit)，高度 4 对应 [iBLP (030)](#iblp)。按高度把这些路径顺次排列，就得到上面的有限阶算术地标。

## 两个版本怎样区分

下面是原版数值程序，取 $F(n,n)$ 就让高度随输入一起增长。[ω-Free Return](#free-return-omega) 也这样取高度，但给同一批出生的行增加了编号，允许更多接回。两套程序即使输入相同，动作树也可能不同。`,
        code: ['free-return-zw'],
        links: [['原版规则与各层对应', FR0 + 'README.zh-CN.md'], ['自由返回树的设计沿革', COLB + 'research/zw-design/history.zh-CN.md'], ['序数版程序', FR0 + 'children.py'],
            ['序型推导', FR0 + 'exact.zh-CN.md'], ['数值版的增长', FR0 + 'growth.zh-CN.md']]
    });
    A('free-return-omega', 7.55, 'down', 2, 'notation', 'ω-Free Return', {
        title: 'ω-Free Return 的对角线', pos: 'guess', aliases: ['Free Return 对角线版', 'Wω', 'W_omega', 'F(n,n)', 'diagonal', 'Free Return ω'],
        search: '自由返回 批内编号 对角线 Zermelo',
        facts: [
            ['proved', R`按极限高度规则，$W_\omega(n)=F(n,n)$。第一步把高度 $\omega$ 换成当前输入，表和计数器原样保留。`],
            ['paper', R`研究稿用 ZF 统一证明所有有限初始高度全停。这也覆盖初始高度恰为输入的情形。`],
            ['est', R`暂用 [Z 逐级加入 $V_{\omega\cdot n}$ 存在公理](#z-rank-union)的 PTO 作参照。路径序型和增长层级尚待核实。`]
        ],
        body: R`本图用 **ω-Free Return** 表示带批内编号的版本。这里的 $\omega$ 指每个物理高度内可用的编号 $0,1,2,\ldots$。一次生长只会用到其中有限多个。

沿用 [Free Return](#free-return) 的返回和生长规则，把每行的高度改成一对标记 $(k,j)$。$k$ 是物理高度，$j$ 是同批出生时的编号，复制时保留。按字典序比较，$(3,0)<(3,1)$，所以同一物理高度的两行现在也可以满足严格下降条件。

## 对角线怎么取

用 $F_H(n)$ 表示下面 11 行程序的空表调用 $F(n,H)$。把高度设成输入本身，就得到对角线 $D(n)=F_n(n)$。例如 $D(0)=1$，$D(1)=3$。

正输入时，每多一层，沿第一个生长孩子走就能回到原来的调用，退出时至少多加 1。因此对每个固定 $H$，只要 $n>H$ 就有 $D(n)>F_H(n)$。研究稿给出默认高度 4 的结果，它最终超过每个在 [Zermelo 集合论](#zermelo) 中可证全的一元程序。对角线继承这一增长下界。

## 为什么放在这里

初步推导把固定高度所需的赋值放进有限多个长度为 $\omega$ 的累积层级中。对角线上的高度没有固定上限，所以图中用[所有有限段的并理论](#z-rank-union) 作参照。用[一句话统一断言各段存在](#z-rank-uniform) 来证明全停的推导仍待复核。

初始高度随输入变化时，接回仍须严格降低标记。若允许任意接回，初始高度 2 就有无穷路径，不能沿用这里的良基性结论。`,
        code: ['free-return'],
        links: [['带批内编号的规则与程序', FR + 'README.zh-CN.md'], ['增长与全停证明稿', FR + 'proof.zh-CN.md'],
            ['11 行 Python 原程序', FR + 'F.py'], ['有限复核', FR + 'check.py'], ['任意接回版的动作定义', FR + 'arbitrary/step.py']]
    });

    // ---------- 不可计算段 ----------
    A('bb', 14, 'down', 0, 'func', R`$\BB(n)$`, {
        old: [121], title: R`忙碌海狸 $\BB(n)$`,
        body: R`从全空纸带开始，考虑所有恰有 $n$ 个非停机状态、使用两种符号的确定型图灵机。在最终停机的机器中，取停机前运行步数的最大值，就是 $\BB(n)$。每个值都是有限的，整个函数不可计算。`,
        links: [['Champions：各状态数的纪录机器与已知步数', 'https://wiki.bbchallenge.org/wiki/Champions']]
    });
    A('golf', 14, 'down', 3, 'topic', '大数高尔夫', {
        old: [131], title: '大数高尔夫：有限长度的程序最多能输出多大',
        body: R`用尽可能短的程序输出尽可能大的数。2001 年的 Bignum Bakeoff 把 C 程序限制在 512 个非空白字符内，[Loader 数](#loader)就出自那场比赛。

固定一种语言和程序长度上限。所有不读输入、最终停机的程序中，最大的输出就是按程序长度计的忙碌海狸。Python 与 JavaScript 可以用固定长度的解释器互相模拟。把一边的程序编码进另一边时，长度至多乘一个固定常数再加一个固定常数，仍可得到相同的输出。

现实里的高尔夫比的是在可计算的范围内能走多远。本页收了一个例子：[SRD](#srd) 词条里的 226 字符程序。`,
        links: [['Bignum Bakeoff 档案', 'https://www.djm.cc/dmoews.html'], ['Busy beavers and Kolmogorov complexity', 'https://arxiv.org/abs/1703.05170']]
    });
    A('rayo', 15, 'down', 0, 'func', R`$\mathrm{Rayo}(n)$`, {
        old: [122], title: R`拉约函数 $\mathrm{Rayo}(n)$`,
        body: R`固定一阶集合论的语言和符号计数。考虑使用少于 $n$ 个符号、只有一个自由变量、且在预定解释中恰好定义一个自然数的公式。比这些自然数都大的最小自然数，便是这个约定下的 $\mathrm{Rayo}(n)$。

Rayo 在 2007 年“大数对决”的最终定义取 $n=10^{100}$，用外部的满足关系解释“公式定义了这个数”。这里需要区分给某个有限数起名字和在同一种语言内定义全局真谓词。`,
        links: [['Rayo 本人记录的对决定稿与满足关系', 'https://web.mit.edu/arayo/www/bignums.html']]
    });

    // ---------- 矩阵记号 ----------
    A('btbms', 5.16, 'down', 2, 'notation', 'BTBMS', {
        old: [128], pos: 'guess', band: ['e0mn', 'pi22-ca0'], search: 'Bubby3 BTBM Asheep233 Mahlo TR0 TR₀ SRD ()(1^(2,1))(2)',
        title: 'BTBMS 的标准域与公理上界',
        reps: [
            ['整个极限在 BLBMS 中的位置', R`$\displaystyle\lim(\mathrm{BTBMS})=\left|()(1^{(2)})(2)\right|_{\mathrm{BLBMS}}$`]
        ],
        facts: [
            ['proved', R`$\lim(\varepsilon_0\mathrm{MN})<\lim(\mathrm{BTBMS})<\lim(\mathrm{BLBMS})$`],
            ['lean', R`若对每个自然数 $n$ 都存在弱 $n$-Mahlo 基数，则 BTBMS 的标准式按语法序良序。`]
        ],
        body: R`BTBMS 最初由 Bubby3 构想。每列记录父地址和高度，高度本身又是森林。这里取 NER 的默认基本列，从标准种子作有限次展开。上表的竖线表示 [BLBMS](#blbms) 中严格小于括号内端点的标准式的序型。

## BTBMS 内的几个分界点

- 普通 [TBMS](#tbms) 的极限恰好是 $()(1^{(2,1)})$ 以下的序型。
- [SRD](#srd) 的候选对应是 $\lim(\mathrm{SRD})\overset{?}{=}\left|()(1^{(2,1)})(2)\right|_{\mathrm{BTBMS}}$。已证明整个 SRD 能嵌入这个端点以下，反向界仍待证明。
- 整个普通 [$\varepsilon_0\mathrm{MN}$](#e0mn) 能嵌入有限标准项 $()(1^{(2,2)(3,3)})$ 以下，故其极限严格小于 BTBMS 极限。

## 良序证明的公理

《A Real-Indexed Transfinite Recursion Upper Bound for BTBMS》定理 1.1 在数、实数和实数集构成的三类体系中，使用预先给定的全体实数的良序，以及以实数为指标的强 $\Pi^2_0$ 超限递归。低阶公式可以带具名的第三类参数。对每个事先固定的标准种子，定理证明直到该种子（含）的初段良序。把所有种子放进同一条全称命题，还需要统一证明。

另一个上界来自 [BLBMS](#blbms) 的全域定理。BTBMS 等于其中一个严格初段的序型，因而 $\lim(\mathrm{BTBMS})<\PTO(\Pi^2_2\CA)$。`,
        links: [['BTBMS 标准域、定理与 Lean 依赖', 'https://github.com/zball-bz/btbms-formalization'], ['域内 SRD 候选的已证方向', 'sources/srd-btbms.html'], ['BTBMS 极限在 BLBMS 的位置', COLB + 'research/blbms/btbms-cut.zh-CN.md'],
            ['NER 默认展开规则', 'https://github.com/SmileLee-lyx/ne-rewritten/blob/master/src/notations/BM-like/BTBM.ts']]
    });
    A('blbms', 5.5, 'down', 2, 'notation', 'BLBMS', {
        old: [133], pos: 'guess', band: ['e0mn', 'pi22-ca0'],
        title: 'BLBMS v2 的极限与良序上界', search: '142857cs Asheep233 BTBMS ()(1^(2))(2)',
        facts: [
            ['proved', R`整个 BLBMS v2 的标准域在 $\Pi^2_2\CA$ 中可证良序，且 $\lim(\mathrm{BTBMS})<\lim(\mathrm{BLBMS})<\PTO(\Pi^2_2\CA)$。`],
            ['open', R`能否在 $\Pi^2_1\CA$ 中证明整个 BLBMS 良序？`]
        ],
        body: R`@142857cs 定义了 BLBMS v2。这里取默认基本列，从标准种子作有限次展开，并将各式归一化。纸面良序证明采用 @Asheep233 在 BTBMS 证明里使用的标记和反射方法。现有证明留下的有界性问题影响进一步降到 $\Pi^2_1\CA$。

图上 [BTBMS](#btbms) 和 BLBMS 共用从[普通 $\varepsilon_0\mathrm{MN}$](#e0mn) 到 [$\PTO(\Pi^2_2\CA)$](#pi22-ca0) 的色带。已知两个极限都严格位于带内，且 BTBMS 在前。它们各自和 [$\PTO(\Pi^2_1\CA)$](#pi21-ca0) 的大小关系仍需单独比较。

## BTBMS 极限在 BLBMS 中的位置

$\lim(\mathrm{BTBMS})=\left|()(1^{(2)})(2)\right|_{\mathrm{BLBMS}}$。右侧是严格小于这个端点的全部标准式的序型。NER 将首空列显示为 $(0)$。

对任意 $m\ge0$，这个端点的第 $m$ 个基本列项严格高于 BTBMS 顶元的第 $m+2$ 项，严格低于 BTBMS 顶元第 $m+4$ 项再取 $[4]$ 所得的项。左右两侧都共尾于 BTBMS 极限，对 $m$ 取上确界便得到等号。

例如，第零项是 $()(1^{(2)})$。第一项的末列在标记列标的显示中是 $(1^{(3)})$，在标记层级的显示中是 $(1^{(2)})$。`,
        links: [['BLBMS v2 良序证明', COLB + 'research/blbms/well-ordering.zh-CN.md'], ['分界点等号与逐项夹界', COLB + 'research/blbms/btbms-cut.zh-CN.md'],
            ['@142857cs 的 NER 展开器', COLB + 'external/BLBMS/BLBMS-v2.ne-rewritten.js']]
    });

    // ---------- iBLP 与 Laver 表 ----------
    A('iblp', 6, 'down', 1, 'notation', 'iBLP (030)', {
        old: [111], emphasis: true, prio: 3, search: 'BLP basic laver pattern DEN2',
        title: 'iBLP (030) 与三阶算术',
        facts: [
            ['lean', R`原版 iBLP 的 $030$ 开初段和闭初段都已证明良序，无需假设 $I_3$。开初段的序型恰为 $\PTO(Z_3)$，计入端点后是 $\PTO(Z_3)+1$。`],
            ['open', '整个 iBLP 的良序性和它与 BLP 全域的关系仍需研究。']
        ],
        body: R`Renrui Qi（@test_alpha0）用基本 Laver 模式（BLP）记录临界点的组合关系。HypCos 把其中的 modify 改成可选基本列指标的无穷展开，得到 iBLP。

## 怎样读地址

从原版五行图 $I$ 出发，按原程序的操作编号依次做 $[0][3][0]$，得到六行图 $030$。记 $R(s)$ 为严格小于地址 $s$ 所指图案的标准图的序型。表中每一行都给出一个等号。

| 地址 $s$ | $R(s)$ |
| $01$ | [BMS 极限](#bms-limit)，即 $\PTO(Z_2)$ |
| $022$ | [普通 $Y(1,4)$ 的秩](#y-14) |
| $023$ | [普通 $Y(1,5)$ 的秩](#y-15) |
| $02$ | [普通 Y 极限](#y-limit)，也即弱 $\omega$-Y 的 $(1,4)$ 的秩 |
| $030$ | [$\PTO(Z_3)$](#z3) |

对所有 $n\ge1$，从 $030$ 取第 $n+1$ 号操作，就到达[三阶算术](#z3)中相应概括层的截点。按原版编号，$R(030[n+1])=\PTO(\Pi^2_n\CA)$。其他展开器的基本列编号可能有偏移。

## 超出这个初段会怎样

一份研究稿找到了含 65 行的标准图案，在补全时缺失所需的像。文稿论证它按图案次序最小，最小性尚待独立复核。“最小”按图案顺序比较，行数更少的坏例也可能排在它后面。这个障碍本身没有给出无限下降链。

针对指定初值和短 modify 规则，另有一个计数结果。在 $I_3$ 下，modify 与 cut 的总次数小于 $2^{q(5)}$，其中 cut 次数小于 [$q(5)$](#q5)。`,
        links: [['030 良序证明', LAVER + '/blob/main/iblp/030/README.md'], ['初段对应表与理论定义', IBLP + 'README.md'],
            ['三阶等号的 Lean 定理', IBLP + 'lean/ZThree/Equality.lean'], ['65 行坏图案研究稿', LAVER + '/blob/main/iblp/minimum/README.zh-CN.md'],
            ['指定版本的 modify 与 cut 次数', LAVER + '/blob/main/laver_table_lower_bounds/03-iblp-modify.zh-CN.md'],
            ['Qi 的记号沿革与 Y 对照表', 'https://github.com/QiRenrui/basic-laver-pattern/blob/main/laver-tables-background.md'], ['在 NER 里展开', NER]]
    });
    // ---------- Laver 表中早于首行周期 32 的端点 ----------
    var endpoints = LAVER + '/blob/main/endpoints/README.zh-CN.md';
    var dj = 'https://arxiv.org/pdf/math/9209202#page=33';
    var comparison = R`固定一个 [$I_3$](#zfc-i3) 嵌入 $j$。把生成的临界点从 $\gamma_0$ 开始递增编号，记 $\kappa_i=j^i(\gamma_0)$，$J_1=j$，$J_{a+1}=J_a(j)$。嵌入之间的括号表示作用运算。

若 $J_a(\gamma_t)=\gamma_s$，则第 $a$ 行周期首次达到 $2^{t+1}$ 的表阶为 $s+1$。图中比较的是这些有限下标和表阶。它们在 2-huge 与 3-huge 之间的位置是估计。`;
    A('blp-25', 10.725, 'down', 4, 'number', R`$(J_{11}(J_3))(J_7)(\kappa_2)$`, {
        pos: 'guess', focus: 12500, title: '25 行基本 Laver 模式的端点', search: 'BLP 25 J11 J3 J7 κ2 γ2 kappa2',
        body: R`先把 $J_{11}$ 作用于 $J_3$，再把所得嵌入作用于 $J_7$，最后求 $\kappa_2=\gamma_2$ 的像。写 $(J_{11}(J_3))(J_7)(\kappa_2)=\gamma_r$。在这个端点能实现一份 25 行的基本 Laver 模式 $P_{25}$。用 Qi 的递归函数 $f$ 表示，就有

$$r\ge 2^{f(P_{25},8)}.$$

把最后的输入换成 $\gamma_3$，就得到 [$(J_{11}(J_3))(J_7)(\gamma_3)$](#blp-tower)。

` + comparison,
        links: [['25 行模式与下标', LAVER + '/blob/main/laver_table_lower_bounds/lower_endpoints/blp.zh-CN.md'], ['端点次序', endpoints]]
    });
    A('blp-tower', 10.731, 'down', 4, 'number', R`$(J_{11}(J_3))(J_7)(\gamma_3)$`, {
        pos: 'guess', focus: 12500, title: 'BMS 指数塔下界的端点', search: 'BLP BMS 塔 J11 J3 J7 γ3 gamma3',
        body: R`把 [$\kappa_2$ 处的端点](#blp-25) 的最后一个参数换成 $\gamma_3$。写 $(J_{11}(J_3))(J_7)(\gamma_3)=\gamma_s$，则按下界证明中的基本列有

$$s>F_{\varepsilon_{\lim(\mathrm{BMS})+1}}(6).$$

这条下界已经在这里取得。在 $I_3$ 下，[$(J_{11}(J_3))(J_7)(\kappa_2)$](#blp-25) 更小，而 [$J_{13}(\gamma_{16})$](#j13-gamma16) 更大。

` + comparison,
        links: [['塔下界证明', LAVER + '/blob/main/laver_table_lower_bounds/lower_endpoints/bms.zh-CN.md'], ['端点次序', endpoints]]
    });
    A('j13-gamma16', 10.737, 'down', 3, 'number', R`$J_{13}(\gamma_{16})$`, {
        pos: 'guess', focus: 11000, title: R`$J_{13}(\gamma_{16})$ 的临界点下标`, aliases: ['q(13,17)', 'j13y16'],
        facts: [
            ['cond', R`在 $I_3$ 下写 $J_{13}(\gamma_{16})=\gamma_h$，则 $h=q(13,17)-1$。这个下标大于 [$(J_{11}(J_3))(J_7)(\gamma_3)$](#blp-tower) 的下标，小于 [$J_{11}(\kappa_3)$](#j11-kappa3) 的下标。`]
        ],
        body: R`第 13 行的周期首次达到 $2^{17}$ 时，第 $65536$ 列首次非零。这一阶减一，就是标题所示临界点的编号。再往右，[$q(6,3)$](#q63) 和 [$q(5)$](#q5) 都更大。

` + comparison,
        links: [['端点次序', endpoints], ['共同入口，式 (4)', LAVER + '/blob/main/laver_table_lower_bounds/lower_endpoints/endpoints.zh-CN.md']]
    });
    A('j11-kappa3', 10.743, 'down', 4, 'number', R`$J_{11}(\kappa_3)$`, {
        pos: 'guess', focus: 12500, title: R`$J_{11}(\kappa_3)$ 与第 11 行第 16 列`, aliases: ['q(11,5)'],
        body: R`$\kappa_3=\gamma_4$，所以这个端点的下标为 $q(11,5)-1$。在 $I_3$ 下，它介于 [$J_{13}(\gamma_{16})$](#j13-gamma16) 和 $J_6(\kappa_2)$ 的下标之间。

把第 16 列换成第 8 列，会得到一个已算出的精确值。$J_{11}(\gamma_3)=\gamma_{2^{2048}}$，相应的表项首次非零在第 $2^{2048}+1$ 阶。

` + comparison,
        links: [['第 11 行第 8 列', LAVER + '/blob/main/exact-values/j11-gamma3/README.md'], ['Dougherty 的次序表', 'https://arxiv.org/pdf/math/9205202#page=24']]
    });
    A('q63', 10.749, 'down', 3, 'number', R`$q(6,3)$`, {
        pos: 'guess', focus: 10500, title: '第 6 行周期首次达到 8 的表阶', aliases: ['J6(k2)', 'J6(κ2)'],
        body: R`第 6 行第 4 列首次非零时，表阶正好是 $q(6,3)$。在 $I_3$ 下，写 $J_6(\kappa_2)=\gamma_f$，则 $q(6,3)=f+1$。

只要首行周期能达到 32，有限表本身就能给出

$$q(6,3)<q(6,4)=q(5,3)<q(5).$$

这是因为 $5\star1=6$，用左自分配律将第 5 行的作用传到第 6 行，得到 $J_6(\gamma_3)=J_5(\gamma_2)$ 所对应的有限表恒等式。因此 [4-huge](#huge-4) 也足以保证 $q(6,3)$ 存在。

` + comparison,
        links: [['第 6 行与第 13 行的下标比较', LAVER + '/blob/main/busy-beaver/row6-25x2/proof.zh-CN.md'], ['高段的端点比较', endpoints], ['逐级结论', dj]]
    });
    A('q53', 10.755, 'down', 4, 'number', R`$q(5,3)$`, {
        pos: 'guess', focus: 11000, title: '第 5 行周期首次达到 8 的表阶', aliases: ['J5(k2)', 'J5(κ2)'],
        body: R`第 5 行的周期首次达到 8 时，第 6 行的周期恰好首次达到 16。在 $I_3$ 下，$J_5(\kappa_2)$ 的下标就是 $q(5,3)-1$。第 5 行再翻倍到周期 16 时，就到了首行周期为 32 的 [$q(5)$](#q5)。

` + comparison,
        links: [['第 5 行与首行的关系', endpoints], ['临界点次序', 'https://arxiv.org/pdf/math/9205202#page=24']]
    });
    A('q5', 10.765, 'down', 2, 'number', R`$q(5)$`, {
        old: [112], focus: 8400, prio: 3, pos: 'guess', title: R`$q(5)$ 与首行周期 32`,
        facts: [
            ['cond', R`ZFC 加上存在 [4-huge 基数](#huge-4) 就能证明 $q(5)$ 存在。`],
            ['est', R`图上暂放在 [3-huge](#huge-3) 旁。这个位置不表示已经找到最弱的存在性假设。`],
            ['lean', R`若首行周期能达到 32，$q(5)$ 就严格超过下述符号预算内所有最小见证的最大值。`],
            ['lean', R`若 Laver 表首行周期能达到 32，则首次达到 32 的表阶 $q(5)>F_{\lim(\mathrm{BMS})+\omega+1}(3)$。这里 $F$ 沿用证明中的快速增长层级，后继步的迭代次数比输入大 1。`],
            ['cond', R`在 $\mathrm{ZFC}+I_3$ 下，$q(5)$ 严格大于 [$J_{13}(\gamma_{16})$](#j13-gamma16) 在递增临界点列中的下标，而这个下标又严格大于 $F_{\varepsilon_{\lim(\mathrm{BMS})+1}}(6)$。`],
            ['open', R`能否给出首行周期为 32 的一张表的具体阶数？`]
        ],
        body: R`在一系列规模依次为 $1,2,4,8,\ldots$ 的 [Laver 表](#laver-table)中，首行周期首次达到 $1,2,4,8,16$ 的表阶依次是 $0,2,3,5,9$。首次达到 32 的那一阶就是 $q(5)$，对应的表有 $2^{q(5)}$ 个元素。该阶的确切数值仍未知。

## 为什么 4-huge 就够了

在表中把最后一个元素记作 0。令 $u_0=1$，$u_{k+1}=1\star u_k$。Dougherty–Jech 的逐级结论说，存在一个 $k$-huge 基数，就有某一阶的 $u_k$ 非零。

$u_3$ 首次非零在第 5 阶，此时值为 16。以后各阶投影到这阶都等于 16，所以它的二进赋值一直是 4。于是 $u_4=1\star u_3$ 非零，恰好要求首行周期大于 16。取 $k=4$ 即得所需的存在性。要一次证明所有周期都能达到，则是 [LT 命题](#laver-table)。

## 用短证明给出下界

取 $T$ 为 ZFC 加上“存在真类多个 1-superhuge 基数”。采用 Goucher 形式化中固定的 Hilbert 证明编码，考虑所有能用至多 $f_{\varepsilon_0}(120)$ 个符号在 $T$ 中证明的句子 $\exists n\,\delta(n)$，其中 $\delta$ 只含有界算术量词。

只要 $q(5)$ 存在，每个这样的句子都有标准自然数见证。对每句只取最小见证，再取这些数的最大值，仍严格小于 $q(5)$。证明保留了符号数限制，无需另外假定 $T$ 一致。这里比较的是固定预算内的自然数见证，4-huge 给出的则是存在性证明。两者不能直接拼成 PTO 的双边不等式。

## 其他行的估计

沿用 $q(a,b)$ 表示第 $a$ 行的周期首次达到 $2^b$ 的表阶。第 6 行和第 5 行给出更小的阈值 [$q(6,3)$](#q63) 和 [$q(5,3)$](#q53)。在 $I_3$ 下有 $q(17,4)>q(q(q(5)))$。

对第 $m$ 阶表，把表项编号为模 $2^m$ 的余数。如果第 11 行第 16 列非零，它的二进赋值严格介于 $F_{\lim(\mathrm{BMS})+1}(120)$ 与 $m$ 之间。二进赋值指这个整数能被 2 连续整除多少次。这个界也已形式化。`,
        links: [['Dougherty–Jech，第 9 节', dj], ['证明编码与符号预算', 'https://github.com/apgoucher/q5_bounds'], ['见证下界定理', 'https://github.com/apgoucher/q5_bounds/blob/4997b0cf25f2ae8cf2633c07cab80b379aacd09c/Q5Bounds.lean'], ['有限表证明', LAVER + '/blob/main/q5/README.md']]
    });
    A('laver-table', 10.82, 'down', 1, 'func', 'Laver Table', {
        old: [113], focus: 3200, search: 'Laver表 有限表 LT 反射 q(n) WHOLENESS WA0', pos: 'guess', title: 'Laver Table 与首行周期',
        facts: [
            ['proved', R`首行周期第一次达到 $1,2,4,8,16$ 时，表阶依次为 $0,2,3,5,9$。`],
            ['cond', R`在 $I_3$ 下，首行周期无界，所以对每个自然数 $n$，都有一张表的首行周期达到 $2^n$（Laver）。`],
            ['lean', R`在 PA 中，首行周期无界（LT）等价于 [ZFC + $n$-huge](#huge) 的统一算术 $\Sigma^0_1$ 反射。`],
            ['lean', R`在 PA 加 LT 中，$q(k)$ 最终支配每一个在 ZFC + $n$-huge 中可证全的一元数值程序。`]
        ],
        body: R`第 $k$ 阶 Laver 表有 $2^k$ 个元素，编号从 1 到 $2^k$。记表中的运算为 $\star$，下列规则唯一确定全部表项。

$$2^k\star b=b,\qquad a\star1=a+1\quad(a<2^k),$$

$$a\star(b+1)=(a\star b)\star(a+1)\quad(a,b<2^k).$$

这个运算满足左自分配律 $a\star(b\star c)=(a\star b)\star(a\star c)$。每一行的周期都是 2 的幂。首行周期首次达到 $2^n$ 的表阶记作 $q(n)$。

程序把第 $k$ 阶表中的 $2^k$ 记作 $0$。首行恰好在列号为周期的倍数时取 $0$，而表阶每升一级，周期只会保持或翻倍。因此当 $n\ge 1$ 时，首行第 $2^{n-1}$ 列第一次非零的表阶就是 $q(n)$。例如，求 [$q(5)$](#q5) 只需逐阶检查第 1 行第 16 列。

## 统一周期命题有多强

Boyang Hu 证明了首行周期无界与 [ZFC + $n$-huge](#huge) 的算术反射等价。

$\mathrm{PA}\vdash \mathrm{LT}\ \longleftrightarrow\ \mathrm{RFN}^{\mathrm{arith}}_{\Sigma^0_1}(\mathrm{ZFC}+n\text{-}\mathrm{huge}).$

这里的反射原理说，若该理论证明了某个程序停机，就确实存在一次有限的停机计算。如果 ZFC + $n$-huge 一致，它就无法证明首行周期无界。

图上依据这个反射定理把 Laver 表和 [ZFC + $n$-huge](#huge) 对齐。定理没有给出 $q$ 的精确 FGH 下标，也不能直接推出固定输入 [$q(5)$](#q5) 的大小或 [LTY](#lty) 的序型。`,
        code: ['laver'],
        links: [['Hu 的论文', 'https://hexagonmath.org/2612.03816v1'], ['反射等价', LT + 'Equivalence.lean'], ['增长定理', LT + 'Growth.lean'],
            ['首行周期与第 16 列', LAVER + '/blob/main/q5/README.zh-CN.md'], ['Laver Table 结果总览', LAVER], ['Dougherty，Critical points…II', 'https://arxiv.org/abs/math/9503204'], ['Biane，Laver tables and combinatorics', 'https://arxiv.org/abs/1810.00548']]
    });
    A('lty-1', 10.98, 'down', 4, 'notation', R`$\mathrm{LTY}_1$`, {
        aliases: ['LTY1'], search: '洛天依 Laver Table yarn', pos: 'guess', focus: 4300,
        title: R`$\mathrm{LTY}_1$ 与嵌入序列`,
        facts: [
            ['cond', R`Qi 的命题 4.8 在 [$I_2$](#zfc-i2) 下给出所需的嵌入序列。`],
            ['est', R`按迭代直极限的比较推导，[$\mathrm{I3}_1$](#i3-iterable) 可能已经足以证明第一层良基。这一步仍待复核。`],
            ['open', R`能否把良基性直接降到 [$I_3$](#zfc-i3) 下证明？图上暂放在 $I_3$ 左侧。`]
        ],
        body: R`取一列递增的嵌入。整数对 $(i,r)$ 指向第 $i$ 个嵌入生成的第 $r$ 个临界点。同一个临界点可以有多个名字，按临界点大小比较得到良预序，把同值的名字合并就得到良序。

在第一层，Qi 对相邻的嵌入提出递推条件。给定 $(i,r)$ 且 $r>0$，先在下一行找到同一个点的名字 $(i+1,c)$，再退到 $(i+1,c-1)$。每次都严格下降，良基性就能保证论文定义 4.13 的程序停机。

尝试降低假设时，可以只看各行之间的过渡。令 $j^{(1)}=j$，$j^{(i+1)}=j(j^{(i)})$，括号表示嵌入间的作用运算。把第 $i$ 行的临界点搬到下一行，恰好是将 $j^{(i)}$ 限制在这些临界点上。如果第一次 $\omega$ 直极限良基，商序就可以嵌入该极限中的序数。这项附加假设比单独的 $I_3$ 强。

[一般的 LTY](#lty) 还要递归构造多层序列。`,
        links: [['Andretta–Dimonte，第一次直极限', 'https://arxiv.org/pdf/1712.03877#page=9'], ['Qi，命题 4.8 与定义 4.13', 'https://arxiv.org/html/2501.06733v5#S4']]
    });
    A('lty', 11.02, 'down', 4, 'notation', R`$\mathrm{LTY}_n$`, {
        old: [114], aliases: ['LTY', 'LTYn'], pos: 'guess', focus: 4300, search: '洛天依 Laver Table yarn', title: 'LTY 与多个 Laver 表的临界点',
        body: R`Renrui Qi 的 Laver Table Yarn 把不同嵌入产生的临界点放在一起。《Notes on Laver Tables》定理 4.3 证明，对于每条满足文中可计算性条件的递增嵌入序列，临界点并集的序型是可计算序数。

定义 4.14 的一般构造从一个 $\Sigma^1_{2n}$ 初等嵌入出发，逐层产生新的序列。[$n=1$](#lty-1) 用到 $I_2$，更高层的原始构造使用了更强的假设。

这里把高层标在 [$I_3$](#zfc-i3) 旁。构造嵌入、证明给定的递归关系良基、比较所得序型与 $\PTO(\mathrm{ZFC}+I_3)$，是三个需要分别论证的问题。图上左右位置不预设最后一个问题的答案。`,
        links: [['Qi，定理 4.3 与定义 4.14', 'https://arxiv.org/html/2501.06733v5#S4'], ['论文中的问题', 'https://arxiv.org/html/2501.06733v5#S5']]
    });
}());
