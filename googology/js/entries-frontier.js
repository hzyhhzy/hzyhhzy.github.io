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
            ['记号', R`$\lim(\mathrm{BMS})$，全部有限行数合起来的极限`],
            ['Y 序列', R`$Y(1,3)$`],
            ['SRPD', R`$(1,2,4,2)$`],
            ['证明论', R`$\PTO(Z_2)$`]
        ],
        facts: [
            ['lean', R`$\lim(\mathrm{BMS})=\PTO(Z_2)$。Adam P. Goucher 在 Rachel Hunter 的 BMS 良序证明基础上完成了形式化`],
            ['lean', R`$\PTO(\Pi^1_n\CA)\le$ $(n+1)$ 行 BMS 的极限，对所有 $n\ge1$（猜想等于）`],
            ['proved', R`$(n-1)$ 行 BMS 的极限 $\le\PTO(\Pi^1_n\CA)$，$n\ge2$。其中 $n=2$ 有 Lean 证明，$n\ge3$ 是论文证明`]
        ],
        body: R`Bashicu 矩阵系统（BMS）用自然数矩阵表示序数。展开时按每一行的父关系找出要复制的那一段列（坏部），复制 $n$ 份并按规则抬高。规则只有几行，却一路从 $\varepsilon_0$ 用到这里。

按矩阵的行数分层来看：

| 行数 | 极限 | 与理论的关系 |
| 1 | $\varepsilon_0$ | 等于 $\PTO(\mathrm{PA})$ |
| 2 | BO | 等于 $\PTO(\Pi^1_1\CA)$ |
| 3 | [TSSO](#tsso) | 不小于 $\PTO(\Pi^1_2\CA)$，猜想等于 |
| $n+1$ | | 不小于 $\PTO(\Pi^1_n\CA)$，猜想等于 |
| 任意有限 | $\lim(\mathrm{BMS})$ | 等于 $\PTO(Z_2)$ |

2026 年证明了全部行数合起来的极限正好等于完全二阶算术 $Z_2$ 的证明论序数：一个方向对固定的行数证明下界，另一个方向给 $Z_2$ 里的良序证明排名。这样，BMS 这个从大数社区里长出来的记号，就和证明论里的一个经典目标对上了。

对固定的行数，目前是两侧各差一行的界，猜想靠上的那一侧取等号。

社区里也有人把它叫作 SHO。`,
        links: [['Goucher 的 Lean 证明', 'https://github.com/apgoucher/z2_eq_bm4'], ['有限行的上下界', PTO],
            ['BMS 良序形式化', 'https://github.com/EgoFakeFantasy/BMS-Well-Ordering-Lean'], ['在 NER 里展开', NER]]
    });

    // ---------- 4 → 5：山脉记号 ----------
    A('tbms', 4.025, 'up', 3, 'notation', 'TBMS', {
        old: [123], pos: 'guess', title: 'TBMS：超限行数的 BMS',
        facts: [
            ['proved', R`$Y(1,3,4,2,5,8,10)\le\lim(\mathrm{TBMS})\le D_{44}<\lim(\mathrm{SRPD})$，其中 $D_{44}$ 是一个指定的有限 SRPD 项`],
            ['conj', R`$\lim(\mathrm{TBMS})=Y(1,3,4,2,5,8,10)$，比较可信`]
        ],
        body: R`BMS 的行数只能是有限的。TBMS 让“第几行”本身也用同一种记号来表示：每个条目同时带一个自然数和一个表示行高的 TBMS 表达式。

行标签是极限时先展开行标签，是后继时再按父关系复制坏部。

一个较小的校准点：$Y(1,3,4,2,5,8)=\mathrm{SRPD}(1,2,4,8,4)=\mathrm{TBMS}[()(1^{\omega^2})]$，上标是行高。`,
        links: [['TBMS、SRPD 与 Y 的比较', COLB + 'research/srpd-tbms/continuation/README.zh-CN.md'],
            ['NER 里的定义', 'https://github.com/SmileLee-lyx/ne-rewritten/blob/master/src/notations/BM-like/TBM.ts']]
    });
    A('srpd', 4.04, 'up', 3, 'notation', 'SRPD', {
        old: [124], pos: 'guess', search: 'RPD0 圣诞树 S🎄O', title: 'SRPD：父列表记号（S🎄O）',
        reps: [['BMS 极限', R`计数列 $(1,2,4,2)$，显式写出首根时是 $(1,1,2,4,2)$`]],
        facts: [
            ['proved', R`$\lim(\mathrm{SRPD})$ 等于 $\varepsilon_0\mathrm{MN}(1,3)$、$\mathrm{RPD}(1,2)$、$\mathrm{ARD}(1,1,3)$、$\mathrm{ARD2}(1,1,3)$、$\mathrm{IPD}(1,2)$ 各自以下的序型`],
            ['proved', R`$\lim(\mathrm{TBMS})<\lim(\mathrm{SRPD})$`],
            ['conj', R`$\lim(\mathrm{SRPD})=Y(1,3,4,2,5,8,10,4,9,14,17,10)$（@最菜萌新）`]
        ],
        body: R`每一列只记一个非增的父地址列表，展开时反射复制、搬运父地址并补层。规则很短，展开图却像一棵越长越高的圣诞树，所以也叫 S🎄O。旧名 RPD0。

它是 $\varepsilon_0\mathrm{MN}$、RPD、ARD 这一批记号共有的初段，所以上面那些等式说的是各个记号里某个指定项以下的部分，不是它们整体的极限。

BMS 极限在这里写成 $(1,2,4,2)$，展开后是 $(1,2,4,1,2,7,1,2,10,\ldots)$。

仓库里另有一个末尾为 $16,6,9$ 的下界方向，依赖其中列明的假设，和上面末尾为 $17,10$ 的等式猜测是两回事。

## 大数高尔夫

下面是用 SRPD 写的一个 226 字符的 JavaScript 程序：从顶端项和指标 9 出发，每一步按当前指标展开，再把指标加 1，最后输出指标。按理想化的机器计算，整数、数组和时间都不设上限。可读的参考版只用来做小规模核对。不要在浏览器里真的去跑它。`,
        code: ['srpd-golf', 'srpd-ref'],
        links: [['SRPD 定义', COLB + 'notations/SRPD/definition.zh-CN.md'], ['公共初段的对应', COLB + 'notations/SRPD/correspondence.zh-CN.md'],
            ['与 Y、TBMS 的比较', COLB + 'research/srpd-tbms/continuation/README.zh-CN.md']]
    });
    A('y-1343', 4.055, 'up', 4, 'ordinal', R`$Y(1,3,4,3)$`, {
        old: [125],
        body: R`Y 序列里一个具体的四项表达式。近来 TBMS、SRPD 与 Y 的比较都在它下面进行，所以把它标出来当路标。

短短四项展开后会生成很长的序列。Y 的数字不是指数，不能靠末项的大小去估计它。可以在 NER 里输入这个序列，一步步看山脉和基本列。`,
        links: [['在 NER 里展开', NER], ['SRPD 与 Y 的比较', COLB + 'research/srpd-tbms/continuation/README.zh-CN.md']]
    });
    A('y-14', 4.07, 'up', 3, 'ordinal', R`$Y(1,4)$`, {
        old: [107], title: R`$Y(1,4)$：各种 BMS 扩展的坟墓`,
        facts: [['proved', R`$Y(1,3,4,3)<Y(1,4)<\lim(Y)$`]],
        body: R`标准的 Y 序列按字典序比较。第二项 $3<4$，所以不管 $(1,3,\ldots)$ 后面拖多长的尾巴，都在 $(1,4)$ 以下。

迄今为止给 BMS 设计的各种扩展，极限几乎都落在 $Y(1,4)$ 之前，这是它得到这个外号的原因。`,
        links: [['Y 的标准域与良序证明', YLEAN]]
    });
    A('y-limit', 4.09, 'up', 2, 'notation', 'Y 序列', {
        old: [108], search: 'lim(Y) Yukito', title: 'Y 序列的极限',
        reps: [['BMS 极限', R`$Y(1,3)$`]],
        facts: [
            ['lean', R`Y 序列的标准域是良序（@Phyrion，2026 年 9 月 11 日公布）`],
            ['proved', R`证明可以在 $KP_\omega+$“$\omega_1$ 存在”里完成（@test_alpha0）`]
        ],
        body: R`Y 序列由 Yukito 提出。它把一个有限的自然数序列逐层作差，展开成一座带祖先关系的“山脉”，再按山顶的结构复制、调整，最后还原成数列。

这里取标准种子 $(1,m)$、$m\ge2$ 生成的全部表达式的极限。$Y(1,3)$ 就已经是整个 BMS 的极限。

2026 年 Y 的良序性得到证明，随后所需的公理被降到一个很弱的集合论里。这是把这一族记号放在 [$\PTO(KP_\omega+\omega_1)$](#kp-omega1) 左边的依据。`,
        links: [['良序证明与形式化', YLEAN], ['弱集合论里的证明', COLB + 'proofs/paper/well-ordering.zh-CN.md']]
    });
    A('omega-y', 4.12, 'up', 2, 'notation', R`$\omega$-Y`, {
        old: [109], title: R`$\omega$-Y 的极限`,
        facts: [
            ['proved', R`良序，同样在 $KP_\omega+$“$\omega_1$ 存在”里（@Phyrion 与 @test_alpha0 各自独立证明）`],
            ['proved', R`整个 $\omega$-Y 可以保序嵌入 $\varepsilon_0\mathrm{MN}$ 的 $(1,3,14,2)$ 以下`]
        ],
        body: R`Y 的山脉只作一层差分结构，$\omega$-Y 把它推进到任意有限层。这里用的是 NER 里的 weak magma 版本，取整个标准域的极限。`,
        links: [['ω-Y 的证明背景', COLB + 'notations/CWY2/definition.zh-CN.md']]
    });
    A('e0mn', 4.17, 'up', 2, 'notation', R`$\varepsilon_0\mathrm{MN}$`, {
        old: [126], search: 'e0MN mountain notation', title: R`$\varepsilon_0$ 山脉记号`,
        facts: [
            ['proved', R`良序，在 $KP_\omega+$“$\omega_1$ 存在”里（@test_alpha0）`],
            ['proved', R`$\lim(\omega\text{-}Y)<\varepsilon_0\mathrm{MN}(1,3,14,2)<\varepsilon_0\mathrm{MN}(1,4)$`],
            ['proved', R`$\lim(\mathrm{SRPD})=|\varepsilon_0\mathrm{MN}(1,3)|$`]
        ],
        body: R`由 @test_alpha0 提出。每一列保存父地址和一个 $\varepsilon_0$ 以下的行标（写成 Cantor 范式），反射复制时父地址和行标里的数值都跟着结构搬运。这里用的是普通版。

它目前是主轴上有良序证明的记号里最靠右的一个，整个 $\omega$-Y 只相当于它很靠前的一小段。仓库里还有 RPD、ARD、ARD2 的整体上界和 IPD 的局部界。`,
        links: [['ω-Y 到 ε₀MN 的嵌入', COLB + 'research/order-comparisons/proofs/cwy2-e0mn-cover-20260917/CWY2-wY-le-e0MN.zh-CN.md'], ['作者、版本与代码', COLB + 'external/README.zh-CN.md']]
    });
    A('kp-omega1', 4.25, 'up', 2, 'theory', R`$\PTO(KP_\omega+\omega_1)$`, {
        old: [127], prio: 2, search: 'KP Kripke Platek', title: R`$\PTO(KP_\omega+$“$\omega_1$ 存在”$)$`,
        facts: [['open', '它是不是能证明这些记号良序的最弱理论，还不知道']],
        body: R`$KP_\omega$ 是带无穷公理和完整集合归纳的 Kripke–Platek 集合论。“$\omega_1$ 存在”指存在不可数序数：有一个序数 $\nu>\omega$，不存在从 $\omega$ 到 $\nu$ 的满射。这个理论不需要幂集，也不需要选择公理。

它是目前已知的能证明 Y、$\omega$-Y 和 $\varepsilon_0\mathrm{MN}$ 良序的最弱理论，所以这三个记号都排在它左边。

主轴在它稍左的地方分叉。分叉点以右，主轴上只剩理论的证明论序数，没有哪个有良序证明的记号确定能到达；仍在分析中的记号放在下方的支线上，横坐标是目前的估计。`,
        links: [['弱集合论里的良序证明', COLB + 'proofs/paper/well-ordering.zh-CN.md']]
    });
    A('pi21-ca0', 4.5, 'up', 2, 'theory', R`$\PTO(\Pi^2_1\CA)$`, {
        prio: 1, title: R`$\PTO(\Pi^2_1\CA)$`,
        body: R`三阶算术里只允许对 $\Pi^2_1$ 公式做概括的片段，排在 $Z_2$ 与 $Z_3$ 的正中间作参照。

注意上下标。$\Pi^2_1$ 的上标 2 表示量词管的是三阶对象（自然数集合的集合），这是三阶算术的片段。[BMS 极限](#bms-limit)那里出现的 $\Pi^1_n\CA$ 上标是 1，是二阶算术的片段，$n=2$ 时写作 $\Pi^1_2\CA$，两者差得很远。

前沿记号支线以它为主要的比较对象：[BTBMS](#btbms) 在它左边，[BLBMS](#blbms) 目前还在它右边。`
    });
    A('z3', 5, 'up', 0, 'theory', R`$\PTO(Z_3)$`, {
        old: [115], title: R`$\PTO(Z_3)$：三阶算术`,
        body: R`$Z_3$ 在自然数和自然数集合之外，还允许谈论自然数集合的集合，并对所有公式做概括。

$\PTO(T)$ 是理论 $T$ 能证明良序的可计算线性序的序型的上确界。从这里往右，主轴上的地标都是这样定义的：我们知道这些序数存在，也知道它们的先后，但没有一个记号能把它们一步步展开出来。`,
        links: [['有限阶算术与有类型程序', COLB + 'research/dqdn/girard-oracle-bridge.zh-CN.md']]
    });
    A('z-omega', 6, 'up', 0, 'theory', R`$\PTO(Z_\omega)$`, {
        old: [116], title: R`$\PTO(Z_\omega)$：全部有限阶算术`,
        body: R`$Z_\omega$ 把所有有限阶的算术合在一起：类型可以任意高，但每个公式只用到有限多阶。

有类型程序的正规化从另一头通到这里：系统 $F_\omega$ 和构造演算里的每个程序都会停，而证明这件事正需要这一级的强度。[Loader 数](#loader)和 [DQDN](#dqdn) 都是从这个入口进来的。`,
        links: [['DQDN 的 Girard／查询桥', COLB + 'research/dqdn/girard-oracle-bridge.zh-CN.md']]
    });
    A('dqdn', 6, 'up', 2, 'notation', 'DQDN', {
        old: [129], pos: 'guess', title: 'DQDN：按需查询图列记号',
        facts: [
            ['proved', R`标准域是良序，且 $\lim(\mathrm{DQDN})\ge\PTO(Z_\omega)$`],
            ['proved', R`$\lim(\mathrm{BMS})\le|\mathrm{TOP}[2]|$，因此 $\PTO(Z_2)\le|\mathrm{TOP}[2]|$`],
            ['open', '这两个比较能不能取等号']
        ],
        body: R`思路是把一个很强的类型系统塞进数列：把 $F_\omega$ 加上自然数和递归的有类型程序，连同它们按需向外查询自然数的过程，一起编码成列。标准域取共同 TOP 以下生成的项，直接按字典序排列。

记第 $i$ 层的程序生成器为 $G(i)$，$h$ 为包含程序生成和计算步骤的完整源树的秩，则

$$\lim(\mathrm{DQDN})=\sup_{k<\omega}\sum_{i=0}^{k}\left(1+\omega^{h(G(i))}\right)\ge\PTO(Z_\omega)$$

这个强度是拿可读性换的。$\omega^\omega$ 在 DQDN 里的已知表示有 880 列，$\omega^{\omega\cdot2}$ 有 1079 列，几乎没法凭数列的样子判断大小。它更像是把程序求值包装成了序数记号。

只知道下界，所以横坐标是暂定的，与 $Z_\omega$ 放在同一列。`,
        links: [['定义与字典序', COLB + 'notations/DQDN/definition.zh-CN.md'], ['标准域良序证明', COLB + 'proofs/paper/dqdn-well-ordering.zh-CN.md'],
            ['Z_ω 下界', COLB + 'research/dqdn/girard-oracle-bridge.zh-CN.md'], ['小序数的列数', COLB + 'research/dqdn/small-ordinals.zh-CN.md']]
    });
    A('loader', 6, 'down', 1, 'number', 'Loader 数', {
        old: [117], pos: 'guess', title: R`Loader 数 $D^5(99)$`,
        body: R`Ralph Loader 的程序赢得了 2001 年的 Bignum Bakeoff：用不超过 512 个非空白字符的 C 程序输出尽可能大的整数。

核心函数 $D(x)$ 枚举所有编码不超过 $x$ 的候选程序，挑出构造演算（CoC）里类型正确的项，把它们全部正规化，再把结果汇总成一个数。CoC 里类型正确的项一定会停，所以 $D$ 实际上是把这个系统里所有短程序的输出一网打尽。最后输出 $D(D(D(D(D(99)))))$。

它没有精确的序数定位，按 CoC 的强度与 $Z_\omega$ 放在同一列。`,
        links: [['Bignum Bakeoff 结果与 loader.c', 'https://djm.cc/bignum-results.txt']]
    });
    A('zfc', 7, 'up', 0, 'theory', R`$\PTO(\mathrm{ZFC})$`, {
        old: [118], title: R`$\PTO(\mathrm{ZFC})$`,
        body: R`ZFC 是带选择公理的 Zermelo–Fraenkel 集合论，现代数学默认的地基。

它的证明论序数是一个确定的可数序数，而且是可计算的，但没有人能写出它的记号。从 $Z_2$ 到这里的每一格都是如此。`
    });
    A('zfc-i3', 7.5, 'up', 2, 'theory', R`$\PTO(\mathrm{ZFC}+I_3)$`, {
        title: R`$\PTO(\mathrm{ZFC}+I_3)$`,
        body: R`$I_3$ 假设存在非平凡的初等嵌入 $j:V_\lambda\to V_\lambda$，属于最强的一批大基数公理。

Laver 支线上的结论大多要靠它：Laver Table 的周期无界、$q(n)$ 对每个 $n$ 都有定义、[LTY](#lty) 是良序，目前都要靠 $I_3$ 或相近的假设来证明。`,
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
        facts: [
            ['cond', R`只要 $q(5)$ 存在，就有 $\BB(27)>q(5)$：一台 27 状态的机器停机并留下 $2^{q(5)}+3$ 个 1`],
            ['cond', R`在 $I_3$ 下，三符号的 $\BB(15,3)>q(5)$，四符号的 $\BB(10,4)>q(5)$`],
            ['cond', R`在 $I_3$ 下，$\BB(26)>q(17,5)>q(17,4)>q(q(q(5)))$`]
        ],
        body: R`在空白纸带上运行的两符号图灵机里，取 $n$ 个非停机状态、最终会停的那些，$\BB(n)$ 是它们的最大运行步数。

每个值都是有限的，但整个函数不可计算，而且最终超过每一个可计算函数。左边所有的格子，不管用了多强的公理，都在它下面。

很小的机器就已经很大。上面的结果把具体的状态数和 Laver 支线上的 [$q(5)$](#q5) 连了起来，$\BB(s,k)$ 表示 $s$ 个状态、$k$ 个符号。`,
        links: [['Radó 1962', 'https://doi.org/10.1002/j.1538-7305.1962.tb00480.x'], ['四台机器与证明', LAVER + '/blob/main/busy-beaver/README.zh-CN.md']]
    });
    A('golf', 9.15, 'down', 3, 'topic', '大数高尔夫', {
        old: [131], title: '大数高尔夫：有限长度的程序最多能输出多大',
        body: R`用尽可能短的程序输出尽可能大的数。2001 年的 Bignum Bakeoff 把 C 程序限制在 512 个非空白字符内，[Loader 数](#loader)就出自那场比赛。

固定一种语言 $L$，记不超过 $n$ 个字符、不读输入、最终停机的程序的最大输出为 $G_L(n)$。这就是按程序长度计的忙碌海狸。Python、JavaScript 这类语言可以用固定长度的解释器互相模拟，所以

$$G_{L_1}(n)\le G_{L_2}(an+b)$$

常数只和语言有关，而且作用在长度上，不是说输出只差常数倍。

现实里的高尔夫比的是在可计算的范围内能走多远。本页收了一个例子：[SRPD](#srpd) 词条里的 226 字符程序。`,
        links: [['Bignum Bakeoff 档案', 'https://www.djm.cc/dmoews.html'], ['Busy beavers and Kolmogorov complexity', 'https://arxiv.org/abs/1703.05170']]
    });
    A('rayo', 9.95, 'up', 0, 'func', R`$\mathrm{Rayo}(n)$`, {
        old: [122], title: R`拉约函数 $\mathrm{Rayo}(n)$`,
        body: R`比所有“能用少于 $n$ 个符号的一阶集合论公式唯一刻画的自然数”都大的最小自然数。

“刻画”的意思要靠满足关系来说清楚，而一阶集合论的满足关系在它自己里面定义不出来，得到上一层的语言里去定义。所以这个函数不只是不可计算，在一阶集合论里连定义都写不下来。

2007 年麻省理工的“大数对决”上，Agustín Rayo 取 $n=10^{100}$，得到的数叫拉约数。`
    });

    // ---------- 支线：前沿记号 ----------
    A('btbms', 4.37, 'up', 2, 'notation', 'BTBMS', {
        old: [128], lane: 'frontier', pos: 'guess', band: [4.225, 4.5], title: 'BTBMS：Bubby3 的超限 BMS',
        facts: [
            ['proved', R`良序性可以在弱于 $Z_3$ 的理论里证明`],
            ['est', R`按目前的分析，它在 $\PTO(\Pi^2_1\CA)$ 以下`],
            ['open', R`它和 $\PTO(KP_\omega+\omega_1)$ 谁大谁小`]
        ],
        body: R`最初由 Bubby3 构想，后来经社区完善。它让列里每个条目的高度继续用同一种矩阵来表示，并区分不同嵌套层里的内部引用和外部引用，把 [TBMS](#tbms) 的想法推得更深。

一个校准点：BTBMS 的 $()(1^{(2,1)})$ 对应整个 TBMS 的极限，上标是记号内部的高度结构。

色带画的是目前所知的范围：右端封在 $\Pi^2_1\CA$，左端敞开。NER 里的展开器由笑姐姐根据与 Asheep233 的讨论编写。`,
        links: [['BTBMS 的代码定义', 'https://github.com/SmileLee-lyx/ne-rewritten/blob/master/src/notations/BM-like/BTBM.ts'], ['在 NER 里展开', NER]]
    });
    A('blbms', 4.58, 'up', 2, 'notation', 'BLBMS', {
        lane: 'frontier', pos: 'guess', band: [4.5, 5],
        facts: [
            ['proved', R`良序性可以在弱于 $Z_3$ 的理论里证明`],
            ['open', R`目前还压不到 $\PTO(\Pi^2_1\CA)$ 以内，但差得不多了`]
        ],
        body: R`BMS 这一族里目前走得最远的扩展之一，在 [BTBMS](#btbms) 之上。

色带的右端封在 $Z_3$，左端画到 $\Pi^2_1\CA$：现有的证明还需要比 $\Pi^2_1\CA$ 更强的理论，不过正在逼近。`,
        links: [['比较档案', COL]]
    });

    // ---------- 支线：Laver ----------
    A('iblp', 5, 'up', 2, 'notation', 'iBLP', {
        old: [111], lane: 'laver', pos: 'guess', search: 'BLP basic laver pattern DEN2', title: 'iBLP：无限版的基本 Laver 模式',
        facts: [
            ['cond', R`在 $I_3$ 下，一个指定的六行标准根的展开会终止`],
            ['cond', R`在 $I_3$ 下，从论文指定的起点出发，modify 与 cut 的总步数小于 $2^{q(5)}$，cut 的次数小于 $q(5)$`],
            ['cond', R`BMS 可以嵌入一个指定的 iBLP 初段，条件是该初段的严格合法后裔再次展开时不触发原生补全和标记补全`],
            ['conj', 'iBLP 与 BLP 一样大'],
            ['est', R`它不太可能小于 $\PTO(KP_\omega+\omega_1)$`]
        ],
        body: R`@test_alpha0 的基本 Laver 模式（BLP）用有限的行和步长，记录一族初等嵌入的临界点之间的关系，本来是用来给 Laver Table 算下界的。HypCos 把其中的 modify 步骤改成无限展开，得到 iBLP。NER 把它收录为 DEN2。

BLP 远在 BMS 之上，却又远远小于 [$q(5)$](#q5)：25 行的 BLP 在 [$J_{13}(\gamma_{16})$](#j13-gamma16) 以下就已经实现了。所以这个词条放在支线很靠左的地方，大约在 $Z_3$ 附近，而 $q(5)$ 在右边很远处。BLP 本身不另设词条。`,
        links: [['Notes on Laver Tables', NOTES], ['BLP／iBLP 背景与进展', 'https://github.com/QiRenrui/basic-laver-pattern/blob/main/laver-tables-background.md'],
            ['iBLP 步数材料', COL], ['在 NER 里展开', NER]]
    });
    A('j13-gamma16', 7.24, 'up', 3, 'number', R`$J_{13}(\gamma_{16})$`, {
        lane: 'laver', pos: 'guess', title: R`$J_{13}(\gamma_{16})$：$q(5)$ 之前的一个临界点`,
        facts: [
            ['cond', R`在 $\mathrm{ZFC}+I_3$ 下，记 $J_{13}(\gamma_{16})=\gamma_N$，则 $q(5)>N>F_C(6)$，其中 $C=\varepsilon_{\lim(\mathrm{BMS})+1}$`],
            ['cond', R`在 $I_3$ 下，25 行的 BLP $P_{25}$ 在它以下实现，于是 $q(5)>2^{f(P_{25},8)}$`],
            ['lean', R`在 $I_3$ 下 $J_{11}(\gamma_3)=\gamma_{2^{2048}}$，对应第 11 行第 8 列第一次非零的阶数是 $2^{2048}+1$`]
        ],
        body: R`设 $j$ 是 $I_3$ 给出的初等嵌入，$J_a$ 是 $j$ 的第 $a$ 个左幂，把生成的临界点从小到大排成 $\gamma_0<\gamma_1<\cdots$。$N$ 就是 $J_{13}(\gamma_{16})$ 在这个序列里的下标。

它是通往 $q(5)$ 的路上一个算得比较清楚的点：早在第一行周期达到 32 之前，这里的增长就已经远远超过 BMS。$\lim(\mathrm{BMS})$ 本身是 $\varepsilon$ 数，$C$ 是它之后的下一个 $\varepsilon$ 数。$f$ 是 BLP 的递归函数。`,
        links: [['临界点比较', LAVER + '/blob/main/endpoints/README.zh-CN.md'], ['25 行 BLP 的证明', LAVER + '/blob/main/laver_table_lower_bounds/lower_endpoints/blp.md']]
    });
    A('q5', 7.32, 'up', 2, 'number', R`$q(5)$`, {
        old: [112], lane: 'laver', pos: 'guess', title: R`$q(5)$：Laver Table 第一行周期到 32 的阶数`,
        facts: [
            ['lean', R`只要 $q(5)$ 存在，就有 $q(5)>F_{\lim(\mathrm{BMS})+\omega+1}(3)$。这是纯有限表的证明，不用 $I_3$`],
            ['cond', R`在 $\mathrm{ZFC}+I_3$ 下，$q(5)>N>F_C(6)$，$C=\varepsilon_{\lim(\mathrm{BMS})+1}$，$N$ 见 [$J_{13}(\gamma_{16})$](#j13-gamma16)`],
            ['cond', R`在 $I_3$ 下，$q(17,4)>q(q(q(5)))$，其中 $q(a,b)$ 是第 $a$ 行周期第一次到 $2^b$ 的阶数`],
            ['lean', R`当第 11 行第 16 列非零时，$F_{\lim(\mathrm{BMS})+1}(120)<v_2(A_m(11,16))<m$`],
            ['open', R`不用大基数，$q(5)$ 是否存在`]
        ],
        body: R`$q(0),\ldots,q(4)=0,2,3,5,9$，下一个就大得离谱。$q(5)$ 是 Laver Table 的阶数，对应的那张表有 $2^{q(5)}$ 个元素。

上面最弱的下界是为了方便形式化挑的，已经越过了 BMS 极限。在 $I_3$ 下的下界要强得多，但也只是下界：没有任何上界，所以它在支线上的位置只是排版。

反过来，它被很小的忙碌海狸压住：$\BB(27)>q(5)$，见 [$\BB(n)$](#bb)。`,
        links: [['Laver Table 结果总览', LAVER], ['有限表证明', LAVER + '/blob/main/q5/README.md']]
    });
    A('laver-table', 7.40, 'up', 2, 'func', 'Laver Table', {
        old: [113], lane: 'laver', pos: 'guess', title: R`Laver Table 与 $q(n)$`,
        facts: [
            ['proved', R`$q(0),\ldots,q(4)=0,2,3,5,9$`],
            ['cond', R`在 $I_3$ 下，第一行的周期无界，$q(n)$ 对每个 $n$ 都有定义（Laver）`],
            ['lean', R`$Z_2$ 证明不了第一行的周期无界：$Z_2\nvdash\forall b\,\exists m\,(\pi_m(1)\ge2^b)$`]
        ],
        body: R`第 $n$ 张 Laver Table $A_n$ 是 $\{1,\ldots,2^n\}$ 上的一个运算，由下面的规则唯一确定：

$$2^n\star b=b,\qquad a\star1=a+1,\qquad a\star(b+1)=(a\star b)\star(a+1)$$

它满足左自分配律 $a\star(b\star c)=(a\star b)\star(a\star c)$。每一行都周期重复，周期是 2 的幂。

记 $\pi_m(a)$ 为 $A_m$ 第 $a$ 行的周期，$q(n)$ 是第一行周期第一次到 $2^n$ 的阶数。这个定义完全是有限的、可计算的，下面的程序就是照着定义穷举。

奇怪的地方在于：“周期会一直变大”这件看起来很初等的事，目前只能用 $I_3$ 这样的大基数来证明，而且已经知道完全二阶算术证明不了它。这些表其实是初等嵌入的代数在有限世界里投下的影子。`,
        code: ['laver'],
        links: [['Laver Table 结果总览', LAVER], ['Dougherty，Critical points…II', 'https://arxiv.org/abs/math/9503204'], ['Biane，Laver tables and combinatorics', 'https://arxiv.org/abs/1810.00548']]
    });
    A('lty', 7.62, 'up', 2, 'notation', 'LTY', {
        old: [114], lane: 'laver', pos: 'guess', search: '洛天依 Laver Table yarn', title: 'LTY：Laver Table yarn',
        body: R`由 @test_alpha0 提出，也叫“洛天依”。它把一族初等嵌入各自生成的临界点序列交织成一个次序：设 $\gamma_{i,r}$ 是第 $i$ 个嵌入的第 $r$ 个临界点，就按这些临界点的实际大小来比较整数对 $(i,r)$。

论文用一族可计算的递增嵌入让这个次序有可计算的表示，相应的良序性在 $I_2$ 下得到。它用到的假设比 Laver Table 本身更多，所以放在 $I_3$ 右边一点。`,
        links: [['Notes on Laver Tables，第 4 节', NOTES]]
    });

    // ---------- 支线：其他 ----------
    A('friedman-finite', 7.4, 'up', 2, 'topic', 'Friedman 的有限组合原理', {
        old: [120], lane: 'other', pos: 'guess',
        body: R`Harvey Friedman 一直在找这样的命题：说的是有限的、组合的东西，证明却必须用到大基数。除了树和图的坏序列，主要方向还有有限函数的回归性质、布尔关系理论，以及序不变图里的自由集和极大团。

“序不变”是说一个关系只取决于各坐标的相对大小。给这类看起来很朴素的关系加上有限选择、平移或极大性的要求，就能得到与强集合论公理等价的命题，相应的有限界又是新的大数来源。

这条支线目前只有这一个词条，以后再补。`,
        links: [['Finite functions and the necessary use of large cardinals', 'https://arxiv.org/abs/math/9811187'],
            ['Boolean Relation Theory and Incompleteness', 'https://u.osu.edu/friedman.8/foundational-adventures/boolean-relation-theory-book/'],
            ['Order Invariant Graphs and Incompleteness', 'https://fomarchive.ugent.be/2014-July/018027.html']]
    });
}());
