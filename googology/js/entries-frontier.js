// 词条：BMS 极限之后的主轴、三条支线，以及不可计算段。
(function () {
    'use strict';
    var A = GOOG.add, R = String.raw;
    var COL = 'https://github.com/hzyhhzy/column-ordinal-notations-hzy';
    var COLB = COL + '/blob/main/';
    var PTO = 'https://github.com/hzyhhzy/proof-theoretic-ordinal-results';
    var LAVER = 'https://github.com/hzyhhzy/laver-table-results';
    var YLEAN = 'https://github.com/Phyrion1343/1Y-Well-Ordering-Lean';
    var NER = 'https://smilelee-lyx.github.io/ne-rewritten/';
    var NOTES = 'https://arxiv.org/abs/2501.06733';

    // ---------- BMS 极限 ----------
    A('bms-limit', 4, 'up', 0, 'ordinal', 'BMS 极限', {
        old: [103, 105, 130], sub: R`$\PTO(Z_2)$`, search: 'SHO lim(BMS)',
        title: 'BMS 极限',
        reps: [
            ['在普通 Y 中的位置', R`$\lim(\mathrm{BMS})=|Y(1,3)|$`],
            ['证明论序数', R`$\lim(\mathrm{BMS})=\PTO(Z_2)$`]
        ],
        facts: [
            ['lean', R`Adam P. Goucher 在 Rachel Hunter 的 BMS 良序证明基础上形式化了 BMS 极限等于完全二阶算术 $Z_2$ 的证明论序数。`]
        ],
        body: R`Bashicu 矩阵系统（BMS）用自然数矩阵表示序数。展开时按各行的父关系找出需要复制的列，复制后再按规则抬高。所有有限高度合起来的极限，在普通 Y 中恰好是严格小于 $(1,3)$ 的标准式的序型。社区里也称这个极限为 SHO。

Goucher 的等号分两个方向。给定 $Z_2$ 中一个递归线序的良序证明，可将该线序嵌入一个有限高度的 BMS 种子以下。反方向上，每个固定高度的种子初段都有 $Z_2$ 可证良序的递归表示。这些种子在 BMS 中共尾。

## 固定行数的极限

| 标准矩阵的行数上限 | 极限的确定值或候选 | 已证关系 |
| 1 | $\varepsilon_0$ | $\varepsilon_0=\PTO(\mathrm{PA})$ |
| 2 | BO | $\mathrm{BO}=\PTO(\Pi^1_1\CA)$ |
| 3 | [TSSO](#tsso) $\overset{?}{=}\PTO(\Pi^1_2\CA)$ | $\PTO(\Pi^1_2\CA)\le\mathrm{TSSO}\le\PTO(\Pi^1_4\CA)$ |
| $n+1$（$n\ge2$） | $(n+1)$ 行的极限 $\overset{?}{=}\PTO(\Pi^1_n\CA)$ | 下界 $\PTO(\Pi^1_n\CA)$，上界 $\PTO(\Pi^1_{n+2}\CA)$ |

有限行的下界有 Lean 证明。对于 $n\ge2$，至多 $n-1$ 行的标准矩阵的序型不超过 $\PTO(\Pi^1_n\CA)$。这一方向在 $n=2$ 时有 Lean 证明，在 $n\ge3$ 时有纸面证明。`,
        links: [['Goucher 的等号定理', 'https://github.com/apgoucher/z2_eq_bm4/blob/master/Z2BM4/Equality.lean'], ['有限行的上下界', PTO],
            ['BMS 良序形式化', 'https://github.com/EgoFakeFantasy/BMS-Well-Ordering-Lean'], ['在 NER 里展开', NER]]
    });

    // ---------- 4 → 5：山脉记号 ----------
    A('tbms', 4.025, 'up', 3, 'notation', 'TBMS', {
        old: [123], pos: 'guess', title: 'TBMS：行高也用记号表示的 BMS', search: '134258a 13425810 134258 TBMS Limit',
        reps: [
            ['整个极限在普通 Y 中的位置', R`$\lim(\mathrm{TBMS})=|Y(1,3,4,2,5,8,10)|$`],
            ['整个极限在 BTBMS 中的位置', R`$\lim(\mathrm{TBMS})=\left|()(1^{(2,1)})\right|_{\mathrm{BTBMS}}$`]
        ],
        facts: [
            ['proved', R`$\lim(\mathrm{TBMS})<|\mathrm{SRD}(1,2,4,8,4,2)|<\lim(\mathrm{SRD})$。`]
        ],
        body: R`普通 TBMS 的每个条目记录自然数和行高，行高本身可以是 TBMS 式。顶端种子从空列 $()$ 出发，每升一层就把上一层的整个种子放到右列 1 的上标里。所有有限层的种子在 TBMS 中共尾。

九月的比较稿用递归行端口把 $Y(1,3,4,2,5,8,10)$ 以下的标准域嵌入 TBMS。后续纸面证明反向在这个 Y 端点的严格后代中承载每个固定层数的 TBMS 种子及其全部后代。取上确界便得到等号。

SRD 中还有更紧的上界。计数列 $(1,2,4,8,4,1,2,9,38,4,12,42,44)$ 所在的标准项足以承载全体 TBMS，而且严格小于 $\mathrm{SRD}(1,2,4,8,4,2)$。

较低处的一个精确对应是 $|Y(1,3,4,2,5,8)|=|\mathrm{SRD}(1,2,4,8,4)|=\left|()(1^{\omega^2})\right|_{\mathrm{TBMS}}$。右列的行高是 $\omega^2$。`,
        links: [['Y 到 TBMS 的嵌入与 SRD 中的上界', COLB + 'research/srpd-tbms/continuation/README.zh-CN.md'],
            ['递归 TBMS 的种子、行高与截行', COLB + 'research/srpd-tbms/archive/output/tbms-e0mn-bridge-20260925/RECURSIVE-ENDPOINT-CLOSURE.zh-CN.md'],
            ['NER 里的普通 TBMS 定义', 'https://github.com/SmileLee-lyx/ne-rewritten/blob/master/src/notations/BM-like/TBM.ts']]
    });
    A('srd', 4.04, 'up', 3, 'notation', 'SRD', {
        old: [124], pos: 'guess', search: 'RPD0 圣诞树 S🎄O 1,2,4,2 1,1,2,4,2 1,2,4,8,4,2 1,3,4,2,5,8,10,4,9,14,17,9', title: 'SRD：父列表记号（S🎄O）',
        reps: [
            ['整个极限的 Y 候选', R`$\lim(\mathrm{SRD})\overset{?}{=}|Y(1,3,4,2,5,8,10,4,9,14,17,10)|$（@最菜萌新）`],
            ['整个极限的 BTBMS 候选', R`$\lim(\mathrm{SRD})\overset{?}{=}\left|()(1^{(2,1)})(2)\right|_{\mathrm{BTBMS}}$`]
        ],
        facts: [
            ['proved', R`$\lim(\mathrm{SRD})$ 等于普通 $\varepsilon_0\mathrm{MN}(1,3)$、$\mathrm{RPD}(1,2)$、$\mathrm{ARD}(1,1,3)$、$\mathrm{ARD2}(1,1,3)$、$\mathrm{IPD}(1,2)$ 各自严格以下的序型。`],
            ['proved', R`$\lim(\mathrm{TBMS})<\lim(\mathrm{SRD})\le\left|()(1^{(2,1)})(2)\right|_{\mathrm{BTBMS}}$。`],
            ['cond', R`沿用比较档案列明的历史引理，$|Y(1,3,4,2,5,8,10,4,9,14,16,6,9)|\le\lim(\mathrm{SRD})$。`]
        ],
        body: R`每一列只记一个非增的父地址列表。展开时反射复制、搬运父地址并补层。展开图像一棵越长越高的圣诞树，所以也叫 S🎄O。旧名 RPD0。

在 [BTBMS](#btbms) 中，目前最紧的已证上界写作 **()(1^(2,1))(2)**。末尾的 (2) 单独成列。每个 SRD 种子及其所有后续展开，都能在这个端点的某个严格后代中模拟。对所有种子取上确界，便得到上面的非严格上界。若要证明等号，还须反向控制该端点的每个基本列项及其全部后代。旧候选 $()(1^{(2,1)},1)$ 更大，从它依次取 $[2][0]$ 就到达新端点。

## SRD 内的两个分界点

$\left|\mathrm{SRD}(1,2,4,2)\right|=\lim(\mathrm{BMS})$。计数列 $(1,2,4,2)$ 省略了首根，显式写出首根便是 $(1,1,2,4,2)$。从 $n=0$ 起，这个端点的第 $n$ 个基本列项恰好对应 $3n+2$ 行的 BMS 两列种子（首列全 0，次列全 1）。第零项的值是 $\varepsilon_0$。接着是五行、八行等种子，行数共尾。计数显示依次截在 $(1,2,4,1,2,7,1,2,10,\ldots)$ 的各个三列块末尾。

有限项的另一个猜测是 $|\mathrm{SRD}(1,2,4,8,4,2)|\overset{?}{=}|Y(1,3,4,2,5,8,10,4,9,14,17,9)|$。这里的 Y 候选以 9 结尾，全域极限的 Y 候选以 10 结尾。已证 $\lim(\mathrm{TBMS})<|\mathrm{SRD}(1,2,4,8,4,2)|<\lim(\mathrm{SRD})$。两个 Y 候选的等号仍待证明。

## 大数高尔夫

下面的 226 字符 JavaScript 程序从顶端项和指标 9 出发。每一步按当前指标展开，再把指标加 1，最后输出指标。这里按整数、数组和时间均无上限的理想化机器解释。可读的参考版可用来核对小规模的展开。`,
        code: ['srd-golf', 'srd-ref'],
        links: [['SRD 定义', COLB + 'notations/SRPD/definition.zh-CN.md'], ['公共初段的对应', COLB + 'notations/SRPD/correspondence.zh-CN.md'],
            ['SRD 到 BTBMS 星形根的嵌入证明', 'sources/srd-btbms.html'], ['两个 Y 候选与现有界', COLB + 'research/srpd-tbms/continuation/README.zh-CN.md'], ['末段 16,6,9 的条件性下界', COLB + 'research/srpd-tbms/continuation/papers/output/srpd-limit-y-lower-20261001/FINITE-STRUCTURAL-GRADE-CARRIER.zh-CN.md']]
    });
    A('y-1343', 4.055, 'up', 4, 'ordinal', R`$Y(1,3,4,3)$`, {
        old: [125],
        facts: [['proved', R`$\lim(\mathrm{TBMS})=|Y(1,3,4,2,5,8,10)|<|Y(1,3,4,3)|<|Y(1,4)|$`]],
        body: R`普通 Y 的标准式按数字字典序排列。比较前两个 Y 式时，前三列 $(1,3,4)$ 相同，第四列分别是 2 和 3，足以决定严格次序。`,
        links: [['普通 Y 的字典序定理', YLEAN]]
    });
    A('y-14', 4.07, 'up', 3, 'ordinal', R`$Y(1,4)$`, {
        old: [107], title: R`普通 Y 的种子 $Y(1,4)$`,
        facts: [['proved', R`$|Y(1,3,4,3)|<|Y(1,4)|<\lim(Y)$`]],
        body: R`任一以 $(1,3)$ 开头的标准式都在 $(1,4)$ 之前，因为第二列已决定大小。$(1,4)$ 仍只是一个种子；下一个种子 $(1,5)$ 就严格大于它。这里的符号 $Y$ 指普通 Y 序列。`,
        links: [['普通 Y 的标准种子和字典序', YLEAN]]
    });
    A('y-limit', 4.09, 'up', 2, 'notation', 'Y 序列', {
        old: [108], search: 'lim(Y) 1-Y Yukito Y极限', title: '普通 Y 序列的极限',
        reps: [
            ['整个标准域的极限', R`$\displaystyle\lim(Y)=\sup_{m\ge2}|Y(1,m)|$`]
        ],
        facts: [
            ['lean', R`从种子 $(1,m)$（$m\ge2$）生成的标准域按数字字典序良序。从任意首项为 1 的有限正整数序列出发，每条实际展开链都终止。`],
            ['proved', R`标准域良序的弱集合论纸面证明使用 $KP_\omega+$“存在不可数序数”。`]
        ],
        body: R`Yukito 的普通 Y 序列把有限数列展开成带祖先边的差分山脉。每个种子给出一个初段。第二项取遍所有大于等于 2 的自然数，才得到上面的全域极限。

种子 $(1,3)$ 的严格前段恰好对应全体普通 BMS，因而 $\lim(\mathrm{BMS})=|Y(1,3)|<|Y(1,4)|<\lim(Y)$。`,
        links: [['实际展开与标准域的 Lean 定理', YLEAN + '/blob/main/formalization/Concrete/OneYTruth/ActualWellOrdering.lean'],
            ['BMS 与 Y(1,3) 的参照约定', COLB + 'research/ordinal-comparisons-20260914/README.zh-CN.md'],
            ['弱集合论内的良序证明', COLB + 'proofs/paper/well-ordering.zh-CN.md']]
    });
    A('omega-y', 4.12, 'up', 2, 'notation', R`$\omega$-Y`, {
        old: [109], title: R`$\omega$-Y（weak magma）的极限`, search: 'wY omega_Y_weak CWY2',
        facts: [
            ['proved', R`在 $KP_\omega+$“存在不可数序数”中，首项为 1 的非空式不能无限展开，标准生成域按字典序良序`],
            ['proved', R`$\lim(\omega\text{-}Y)=\lim(\mathrm{CWY2})\le|\varepsilon_0\mathrm{MN}(1,3,14,2)|<|\varepsilon_0\mathrm{MN}(1,4)|$`]
        ],
        body: R`这里取 NER 的 ω-Y 菜单下的 weak magma。山脉点的高度用低于 $\omega^\omega$ 的有限 Cantor 系数列表示。顶元的基本列是种子 $(1,n+1)$。

无特殊列版 CWY2 用每个父列的最高轮廓编码该山脉。编码与默认基本列逐项交换，并在标准域上给出序同构。转入普通 $\varepsilon_0\mathrm{MN}$ 时用的是另一种保序嵌入：每个源式的像都严格低于 $(1,3,14,2)$，对整个源域取上确界只得到 $\le$。`,
        links: [['CWY2 逐项等价及所用的 ω-Y 引理', COLB + 'proofs/paper/cwy2-equivalence.zh-CN.md'],
            ['普通 ε₀MN 中的目标及严格后代证明', COLB + 'research/order-comparisons/proofs/cwy2-e0mn-cover-20260917/CWY2-wY-le-e0MN.zh-CN.md']]
    });
    A('e0mn', 4.17, 'up', 2, 'notation', R`$\varepsilon_0\mathrm{MN}$`, {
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
    A('kp-omega1', 4.25, 'up', 2, 'theory', R`$\PTO(KP_\omega+\omega_1)$`, {
        old: [127], prio: 2, search: 'KP Kripke Platek', title: R`$\PTO(KP_\omega+$“$\omega_1$ 存在”$)$`,
        facts: [['open', '能证明普通 Y、ω-Y（weak magma）和普通 ε₀MN 良序的最弱理论仍待确定。']],
        body: R`$KP_\omega$ 是带无穷公理和完整集合归纳的 Kripke–Platek 集合论。“$\omega_1$ 存在”指存在不可数序数：有一个序数 $\nu>\omega$，不存在从 $\omega$ 到 $\nu$ 的满射。这里没有加入幂集或选择公理。

普通 Y、$\omega$-Y（weak magma）及普通 $\varepsilon_0\mathrm{MN}$ 的纸面良序论证都可用这一体系。它给出可证性的上界，最弱的充分理论仍待确定。

一些记号还能直接与其他记号的具体初段比较。例如普通 Y 可以嵌入 RPD，ω-Y 可以嵌入普通 ε₀MN。这样的比较比共用一个公理上界给出的信息更多。`,
        links: [['弱集合论里的良序证明', COLB + 'proofs/paper/well-ordering.zh-CN.md']]
    });
    A('pi21-ca0', 4.5, 'up', 2, 'theory', R`$\PTO(\Pi^2_1\CA)$`, {
        prio: 1, search: 'Π²₁-CA₀ Π²₂-CA₀ Pi21 Pi22 三阶概括',
        body: R`$\Pi^2_1$ 公式以一个全称的第三阶量词块开头，随后只量化数与实数。$\Pi^2_1\CA$ 对这一类公式给出概括。作为对照，$\Pi^1_2$ 的交替量词量化的是实数，属于二阶算术。

[BLBMS](#blbms) 的全域证明用到 $\Pi^2_2\CA$。这一层允许第三阶全称量词块后再接第三阶存在量词块。能否省去这一层仍待解决。两个体系都是 [$Z_3$](#z3) 的片段。`,
        links: [['三阶基底与进一步降阶的障碍', COLB + 'research/blbms/well-ordering.zh-CN.md']]
    });
    A('z3', 5, 'up', 0, 'theory', R`$\PTO(Z_3)$`, {
        old: [115], title: R`$\PTO(Z_3)$：三阶算术`,
        body: R`$Z_3$ 是三阶算术。它的三类对象是自然数、自然数集和自然数集的集合，并对三阶语言的所有公式采用概括公理。`
    });
    A('z-omega', 6, 'up', 0, 'theory', R`$\PTO(Z_\omega)$`, {
        old: [116], title: R`$\PTO(Z_\omega)$：全部有限阶算术`,
        body: R`$Z_\omega$ 把所有有限阶的算术合在一起：类型可以任意高，但每个公式只用到有限多阶。

[DQDN](#dqdn) 的比较证明把有限阶算术的可证良序转成类型程序的查询树，得到整个 DQDN 的序型下界。[Loader 数](#loader) 则是用构造演算写出的一个固定程序的数值。`,
        links: [['DQDN 的 Girard／查询桥', COLB + 'research/dqdn/girard-oracle-bridge.zh-CN.md']]
    });
    A('dqdn', 6, 'up', 2, 'notation', 'DQDN', {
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
    A('loader', 6, 'down', 1, 'number', 'Loader 数', {
        old: [117], pos: 'guess', title: R`Loader 数 $D^5(99)$`,
        body: R`$D$ 是 Ralph Loader 在 2001 年 Bignum Bakeoff 获奖 C 程序中的函数。$D^5(99)$ 是比赛使用的记法，表示以 99 为初始参数嵌套调用五次。函数还会读取全局变量。

每次调用遍历二进制值不超过输入的候选编码，把合法的构造演算项正规化后打包。比赛要求整个 C 程序不超过 512 个非空白字符。

页面以有类型程序作参照，把它放在 $Z_\omega$ 一带。比赛给出的是一个确定的有限整数，没有由此算出 D 在快速增长层级中的精确下标。`,
        links: [['Bignum Bakeoff 结果与 loader.c', 'https://djm.cc/bignum-results.txt']]
    });
    A('zfc', 7, 'up', 0, 'theory', R`$\PTO(\mathrm{ZFC})$`, {
        old: [118], title: R`$\PTO(\mathrm{ZFC})$`,
        body: R`ZFC 是带选择公理的 Zermelo–Fraenkel 集合论。`
    });
    A('zfc-i3', 7.5, 'up', 2, 'theory', R`$\PTO(\mathrm{ZFC}+I_3)$`, {
        title: R`$\PTO(\mathrm{ZFC}+I_3)$`,
        body: R`$I_3$ 假设存在非平凡的初等嵌入 $j:V_\lambda\to V_\lambda$，属于最强的一批大基数公理。

Laver 支线上的结论大多要靠它：在 $I_3$ 下，普通有限 Laver 表的首行周期无界，所以任意给定的 2 的幂都能成为某一张表的首行周期。反方向上，已有完全二阶算术 $Z_2$ 无法证明周期无界的结果。最小充分公理强度不能从这两条结论直接读出。`,
        links: [['Notes on Laver Tables', NOTES]]
    });
    A('zfc-i0', 8, 'up', 0, 'theory', R`$\PTO(\mathrm{ZFC}+I_0)$`, {
        old: [119], title: R`$\PTO(\mathrm{ZFC}+I_0)$`,
        body: R`$I_0$ 假设存在非平凡的初等嵌入 $j:L(V_{\lambda+1})\to L(V_{\lambda+1})$，临界点小于 $\lambda$。它比 $I_3$ 更强，是目前还没有被证明不相容的最强大基数公理之一。

可计算的增长到这里已经很难再找到有意义的路标。主轴经过省略号，转入不可计算的函数。`
    });

    // ---------- 不可计算段 ----------
    A('bb', 9.15, 'up', 0, 'func', R`$\BB(n)$`, {
        old: [121], title: R`忙碌海狸 $\BB(n)$`,
        body: R`从全空纸带开始，考虑所有恰有 $n$ 个非停机状态、使用两种符号的确定型图灵机。在最终停机的机器中，取停机前运行步数的最大值，就是 $\BB(n)$。每个值都是有限的，整个函数不可计算。`,
        links: [['Champions：各状态数的纪录机器与已知步数', 'https://wiki.bbchallenge.org/wiki/Champions']]
    });
    A('golf', 9.15, 'down', 3, 'topic', '大数高尔夫', {
        old: [131], title: '大数高尔夫：有限长度的程序最多能输出多大',
        body: R`用尽可能短的程序输出尽可能大的数。2001 年的 Bignum Bakeoff 把 C 程序限制在 512 个非空白字符内，[Loader 数](#loader)就出自那场比赛。

固定一种语言和程序长度上限。所有不读输入、最终停机的程序中，最大的输出就是按程序长度计的忙碌海狸。Python 与 JavaScript 可以用固定长度的解释器互相模拟。把一边的程序编码进另一边时，长度至多乘一个固定常数再加一个固定常数，仍可得到相同的输出。

现实里的高尔夫比的是在可计算的范围内能走多远。本页收了一个例子：[SRD](#srd) 词条里的 226 字符程序。`,
        links: [['Bignum Bakeoff 档案', 'https://www.djm.cc/dmoews.html'], ['Busy beavers and Kolmogorov complexity', 'https://arxiv.org/abs/1703.05170']]
    });
    A('rayo', 9.95, 'up', 0, 'func', R`$\mathrm{Rayo}(n)$`, {
        old: [122], title: R`拉约函数 $\mathrm{Rayo}(n)$`,
        body: R`固定一阶集合论的语言和符号计数。考虑使用少于 $n$ 个符号、只有一个自由变量、且在预定解释中恰好定义一个自然数的公式。比这些自然数都大的最小自然数，便是这个约定下的 $\mathrm{Rayo}(n)$。

Rayo 在 2007 年“大数对决”的最终定义取 $n=10^{100}$，用外部的满足关系解释“公式定义了这个数”。这里需要区分给某个有限数起名字和在同一种语言内定义全局真谓词。`,
        links: [['Rayo 本人记录的对决定稿与满足关系', 'https://web.mit.edu/arayo/www/bignums.html']]
    });

    // ---------- 支线：前沿记号 ----------
    A('btbms', 4.37, 'up', 2, 'notation', 'BTBMS', {
        old: [128], lane: 'frontier', pos: 'guess', band: [4.225, 4.5], search: 'Bubby3 BTBM Asheep233 Mahlo TR0 TR₀ SRD ()(1^(2,1))(2)',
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
    A('blbms', 4.58, 'up', 2, 'notation', 'BLBMS', {
        lane: 'frontier', pos: 'guess', band: [4.5, 5],
        title: 'BLBMS v2 的极限与良序上界', search: '142857cs Asheep233 BTBMS ()(1^(2))(2)',
        facts: [
            ['proved', R`整个 BLBMS v2 的标准域在 $\Pi^2_2\CA$ 中可证良序，且 $\lim(\mathrm{BTBMS})<\lim(\mathrm{BLBMS})<\PTO(\Pi^2_2\CA)$。`],
            ['open', R`能否在 $\Pi^2_1\CA$ 中证明整个 BLBMS 良序？`]
        ],
        body: R`@142857cs 定义了 BLBMS v2。这里取默认基本列，从标准种子作有限次展开，并将各式归一化。纸面良序证明采用 @Asheep233 在 BTBMS 证明里使用的标记和反射方法。现有证明留下的有界性问题影响进一步降到 $\Pi^2_1\CA$。

## BTBMS 极限在 BLBMS 中的位置

$\lim(\mathrm{BTBMS})=\left|()(1^{(2)})(2)\right|_{\mathrm{BLBMS}}$。右侧是严格小于这个端点的全部标准式的序型。NER 将首空列显示为 $(0)$。

对任意 $m\ge0$，这个端点的第 $m$ 个基本列项严格高于 BTBMS 顶元的第 $m+2$ 项，严格低于 BTBMS 顶元第 $m+4$ 项再取 $[4]$ 所得的项。左右两侧都共尾于 BTBMS 极限，对 $m$ 取上确界便得到等号。

例如，第零项是 $()(1^{(2)})$。第一项的末列在标记列标的显示中是 $(1^{(3)})$，在标记层级的显示中是 $(1^{(2)})$。`,
        links: [['BLBMS v2 良序证明', COLB + 'research/blbms/well-ordering.zh-CN.md'], ['分界点等号与逐项夹界', COLB + 'research/blbms/btbms-cut.zh-CN.md'],
            ['@142857cs 的 NER 展开器', COLB + 'external/BLBMS/BLBMS-v2.ne-rewritten.js']]
    });

    // ---------- 支线：Laver ----------
    A('iblp', 5, 'up', 2, 'notation', 'iBLP', {
        old: [111], lane: 'laver', pos: 'guess', search: 'BLP basic laver pattern DEN2 IBLP 01 initial[0][1]', title: 'iBLP：带无穷展开的基本 Laver 模式',
        reps: [
            ['整个极限的候选', R`$\lim(\mathrm{iBLP})\overset{?}{=}\lim(\mathrm{BLP})$`]
        ],
        body: R`Renrui Qi（@test_alpha0）用基本 Laver 模式（BLP）记录临界点的组合关系。HypCos 把其中的 modify 改成可选基本列指标的无穷展开，得到 iBLP。两个系统全域的双向比较仍待证明。

## 已定位的初段

从原版五行种子依次取 $[0][1]$，所得项严格以下的标准域与普通 BMS 标准域序同构。因此这个初段的序型恰好是 $\lim(\mathrm{BMS})=\PTO(Z_2)$。早期下界需要假设后继展开时不会补全。后续文稿证明了这个初段的闭包性质，并构造了反向嵌入。

从同一个五行种子依次取 $[0][3][0]$ 得到六行根。Astra 和 Qi 在 $\mathrm{ZFC}+I_3$ 下证明，按原规则从这个根出发的所有展开都良基。

另有针对指定初值和短 modify 规则的计数定理。沿用 $I_3$，modify 与 cut 的总次数小于 $2^{q(5)}$，其中单独的 cut 次数小于 [$q(5)$](#q5)，即 Laver 表首行周期首次达到 32 的表阶。原版 iBLP 与普通 Y 的更多逐式对应见下方资料。`,
        links: [['01 初段的反向嵌入与等号', LAVER + '/blob/main/laver_table_lower_bounds/proofs/output/iblp-01-equality-20260923/IBLP-01-BMS-upper-bound.zh-CN.md'],
            ['六行根的完整良基证明', 'https://github.com/QiRenrui/basic-laver-pattern/blob/main/IBLP_wellfoundedness_en.pdf'], ['指定版本的 modify 与 cut 次数', LAVER + '/blob/main/laver_table_lower_bounds/03-iblp-modify.zh-CN.md'],
            ['Qi 的记号沿革与 Y 对照表', 'https://github.com/QiRenrui/basic-laver-pattern/blob/main/laver-tables-background.md'], ['在 NER 里展开', NER]]
    });
    A('j13-gamma16', 7.24, 'up', 3, 'number', R`$j_{(13)}(\gamma_{16})$`, {
        lane: 'laver', pos: 'guess', title: R`$j_{(13)}(\gamma_{16})$ 的临界点下标`,
        facts: [
            ['cond', R`在 $\mathrm{ZFC}+I_3$ 下，$j_{(13)}(\gamma_{16})$ 在递增临界点列中的下标严格小于 [$q(5)$](#q5)，且严格大于 $F_{\varepsilon_{\lim(\mathrm{BMS})+1}}(6)$，其中 $F$ 采用下界证明中的快速增长层级。`]
        ],
        body: R`把一个 $I_3$ 初等嵌入生成的临界点从小到大编号，从 $\gamma_0$ 开始。$j_{(13)}(\gamma_{16})$ 是把这个嵌入的第 13 个左幂作用在编号 16 的临界点上。所得临界点的下标是一个自然数。上面的比较用这个自然数和 Laver 表首次出现首行周期 32 的表阶相比。

另一个下界用到一份具体的 25 行基本 Laver 模式。在 $I_3$ 下可在较低的临界点实现这份模式，于是 $q(5)$ 大于 2 的一个幂，指数是 Qi 的基本 Laver 模式递归函数在该模式和输入 8 处的值。

类似的较低位置有精确值。在 $I_3$ 下，$j_{(11)}(\gamma_3)=\gamma_{2^{2048}}$。对应的有限表中，第 11 行第 8 列第一次非零的阶数为 $2^{2048}+1$。这项结果有 Lean 形式化。`,
        links: [['临界点比较', LAVER + '/blob/main/endpoints/README.zh-CN.md'], ['第 11 行第 8 列的精确值', LAVER + '/blob/main/exact-values/j11-gamma3/README.md'], ['25 行 BLP 的证明', LAVER + '/blob/main/laver_table_lower_bounds/lower_endpoints/blp.md']]
    });
    A('q5', 7.32, 'up', 2, 'number', R`$q(5)$`, {
        old: [112], lane: 'laver', pos: 'guess', title: R`$q(5)$：Laver 表首行周期首次达到 32 的表阶`,
        facts: [
            ['lean', R`若 Laver 表首行周期能达到 32，则首次达到 32 的表阶 $q(5)>F_{\lim(\mathrm{BMS})+\omega+1}(3)$。这里 $F$ 沿用证明中的快速增长层级，后继步的迭代次数比输入大 1。`],
            ['cond', R`在 $\mathrm{ZFC}+I_3$ 下，$q(5)$ 严格大于 [$j_{(13)}(\gamma_{16})$](#j13-gamma16) 在递增临界点列中的下标，而这个下标又严格大于 $F_{\varepsilon_{\lim(\mathrm{BMS})+1}}(6)$。`],
            ['proved', R`只要 $q(5)$ 存在，一台 27 状态的两符号图灵机就给出上界 $q(5)<\BB(27)$。`],
            ['open', R`能否给出首行周期为 32 的一张表的具体阶数？`]
        ],
        body: R`在一系列规模依次为 $1,2,4,8,\ldots$ 的 [Laver 表](#laver-table)中，首行周期首次达到 $1,2,4,8,16$ 的表阶依次是 $0,2,3,5,9$。首次达到 32 的那一阶就是 $q(5)$，对应的表有 $2^{q(5)}$ 个元素。该阶的确切数值仍未知。

在 $I_3$ 下，首行周期无界，所以 $q(5)$ 存在。上面第一条 Lean 下界只用到有限表的性质和周期达到 32 这个假设。若找到一张这样的表，便能用有限算术核验它。

## 其他行的估计

沿用 $q(a,b)$ 表示第 $a$ 行的周期首次达到 $2^b$ 的表阶。在 $I_3$ 下有 $q(17,4)>q(q(q(5)))$。

对第 $m$ 阶表，把表项编号为模 $2^m$ 的余数。如果第 11 行第 16 列非零，它的二进赋值严格介于 $F_{\lim(\mathrm{BMS})+1}(120)$ 与 $m$ 之间。二进赋值指这个整数能被 2 连续整除多少次。这个界也已形式化。`,
        links: [['Laver Table 结果总览', LAVER], ['有限表证明', LAVER + '/blob/main/q5/README.md'], ['27 状态机器给出的上界', LAVER + '/blob/main/busy-beaver/q5-27/proof.zh-CN.md']]
    });
    A('laver-table', 7.40, 'up', 0, 'func', 'Laver Table', {
        old: [113], lane: 'laver', pos: 'guess', title: 'Laver Table 与首行周期',
        facts: [
            ['proved', R`首行周期第一次达到 $1,2,4,8,16$ 时，表阶依次为 $0,2,3,5,9$。`],
            ['cond', R`在 $I_3$ 下，首行周期无界，所以对每个自然数 $n$，都有一张表的首行周期达到 $2^n$（Laver）。`],
            ['lean', R`完全二阶算术 $Z_2$ 无法证明 Laver 表的首行周期无界。`]
        ],
        body: R`第 $k$ 阶 Laver 表有 $2^k$ 个元素，编号从 1 到 $2^k$。记表中的运算为 $\star$，下列规则唯一确定全部表项。

$$2^k\star b=b,\qquad a\star1=a+1\quad(a<2^k),$$

$$a\star(b+1)=(a\star b)\star(a+1)\quad(a,b<2^k).$$

这个运算满足左自分配律 $a\star(b\star c)=(a\star b)\star(a\star c)$。每一行的周期都是 2 的幂。首行周期首次达到 $2^n$ 的表阶记作 $q(n)$。

程序把第 $k$ 阶表中的 $2^k$ 记作 $0$。首行恰好在列号为周期的倍数时取 $0$，而表阶每升一级，周期只会保持或翻倍。因此当 $n\ge 1$ 时，首行第 $2^{n-1}$ 列第一次非零的表阶就是 $q(n)$。例如，求 [$q(5)$](#q5) 只需逐阶检查第 1 行第 16 列。`,
        code: ['laver'],
        links: [['首行周期与第 16 列', LAVER + '/blob/main/q5/README.zh-CN.md'], ['Laver Table 结果总览', LAVER], ['Dougherty，Critical points…II', 'https://arxiv.org/abs/math/9503204'], ['Biane，Laver tables and combinatorics', 'https://arxiv.org/abs/1810.00548']]
    });
    A('lty', 7.62, 'up', 2, 'notation', 'LTY', {
        old: [114], lane: 'laver', pos: 'guess', search: '洛天依 Laver Table yarn', title: 'LTY：Laver Table yarn',
        body: R`Renrui Qi 的 LTY 把一列初等嵌入所生成的临界点放在一起。整数对 $(i,r)$ 命名第 $i$ 个嵌入产生的第 $r$ 个临界点。按临界点的实际大小比较；不同整数对可能指向同一点，所以先得到良预序，识别同值的名字后得到良序。

《Notes on Laver Tables》定理 4.3 证明，每给定一条满足其可计算性条件的递增嵌入序列，其临界点并集的序型就是可计算序数。命题 4.8 在 $I_2$ 下构造满足特定递推关系的一条序列。这里用来构造嵌入序列的公理并不直接给出 LTY 与 $\PTO(\mathrm{ZFC}+I_3)$ 的严格序型比较。`,
        links: [['Qi，Notes on Laver Tables，第 4 节', 'https://arxiv.org/html/2501.06733v5#S4']]
    });

    // ---------- 支线：其他 ----------
    A('friedman-finite', 7.4, 'up', 2, 'topic', 'Friedman 的有限组合原理', {
        old: [120], lane: 'other', pos: 'guess',
        body: R`Harvey Friedman 一直在找这样的命题：说的是有限的、组合的东西，证明却必须用到大基数。除了树和图的坏序列，主要方向还有有限函数的回归性质、布尔关系理论，以及序不变图里的自由集和极大团。

“序不变”是说一个关系只取决于各坐标的相对大小。给这类看起来很朴素的关系加上有限选择、平移或极大性的要求，就能得到与强集合论公理等价的命题，相应的有限界又是新的大数来源。

这条支线目前只有这一个词条，以后再补。`,
        links: [['Finite functions and the necessary use of large cardinals', 'https://arxiv.org/abs/math/9811187'],
            ['Boolean Relation Theory and Incompleteness', 'https://u.osu.edu/friedman.8/foundational-adventures/boolean-relation-theory-book/'],
            ['Upper Shift Greedy Clique Sequences and Large Cardinals 1', 'https://fomarchive.ugent.be/2009-December/014276.html'],
            ['Finite Promise Games', 'https://fomarchive.ugent.be/2009-September/014007.html']]
    });
}());
