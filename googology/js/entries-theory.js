// 集合论与大基数。横坐标只控制排版，比较的类型见各词条。
(function () {
    'use strict';
    var A = GOOG.add, R = String.raw;
    var KP = 'https://arxiv.org/pdf/1801.01897';
    var COLLECTION = 'https://arxiv.org/pdf/1806.08500#page=16';
    var LC = 'https://karagila.org/files/LC-2025.pdf';
    var SUBTLE = 'https://arxiv.org/pdf/math/9811187';
    var HU = 'https://hexagonmath.org/pdf/2612.03816v1';
    var ITER = 'https://arxiv.org/pdf/1712.03877';
    var RANK = 'https://users.dimi.uniud.it/~vincenzo.dimonte/chapter_two.pdf';
    var HOD = 'https://arxiv.org/pdf/2509.10254#page=3';
    var ABL = 'https://arxiv.org/pdf/2411.11568';

    // ---------- 从有限阶算术到 ZFC ----------
    A('z-rank', 7.25, 'up', 3, 'theory', R`$\PTO(Z+V_{\omega+\omega})$`, {
        title: R`在 $Z$ 中加入 $V_{\omega+\omega}$ 的存在性`, aliases: ['S2'], focus: 1600, search: 'Vω+ω Vω·2 累积层级 Zermelo',
        body: R`从空集出发，后继步取幂集，极限步把此前各层取并，所得第 $\alpha$ 层记作 $V_\alpha$。这里的简写表示在 [Zermelo 集合论](#zermelo) 中加入一条公理，断言这个过程能做到 $\omega+\omega$ 并得到一个集合，连同此前各层的序列。

$V_\omega$ 包含全部遗传有限集。从那里再反复取有限次幂集，把整段取并，就得到 $V_{\omega+\omega}$。这一层自身是 $Z$ 的传递模型。因而新理论还能证明 $Z$ 一致。沿轴继续往右，[幂集 KP](#kp-power) 能处理更长的迭代。`,
        links: [['累积层级与 Zermelo 模型，定理 5', 'https://www.math.uni-bonn.de/ag/logik/teaching/2017SS/Models%20Of%20Set%20Theory%201/Aktuelles_Skript_Models.pdf#page=9']]
    });
    [3, 4].forEach(function (d) {
        A('z-rank-' + d, d === 3 ? 7.35 : 7.425, 'up', 3, 'theory', '$\\PTO(Z+V_{\\omega\\cdot ' + d + '})$', {
            title: '$Z+V_{\\omega\\cdot ' + d + '}$', search: 'Zermelo 幂集 迭代 S' + d, focus: 1650,
            body: R`在 $Z$ 中断言直到 $V_{\omega\cdot ` + d + R`}$ 的累积层级序列存在。从 [$V_{\omega+\omega}$](#z-rank) 开始，每加一级就多做一整段长度为 $\omega$ 的幂集迭代。

在新的一段里，前一段的层级序列已经作为集合出现。因此较高层可以给前一层的理论提供传递模型。图中用这些层级来讨论 [ω-Free Return](#free-return-omega) 的强度。`,
            links: [['Rathjen，Z 加幂集迭代', KP + '#page=2']]
        });
    });
    A('z-rank-union', 7.55, 'up', 2, 'theory', R`$\PTO(\bigcup_{n<\omega}(Z+V_{\omega\cdot n}))$`, {
        title: R`在 $Z$ 中逐级加入 $V_{\omega\cdot n}$ 的存在公理`, focus: 1520,
        aliases: ['S_<ω', 'PTO(S_<ω)'], search: 'Sd Sω Zermelo 幂集 全体有限段 并理论',
        body: R`对每个固定的正整数 $n$，给 $Z$ 各加一条公理“存在直到 $V_{\omega\cdot n}$ 的累积层级序列”。例如 $n=2,3,4$ 时分别到达 [$V_{\omega+\omega}$](#z-rank)、[$V_{\omega\cdot3}$](#z-rank-3) 和 [$V_{\omega\cdot4}$](#z-rank-4)。任何一份证明只用到有限多条公理，因而

$$\PTO\Big(\bigcup_{n<\omega}(Z+V_{\omega\cdot n})\Big)=\sup_{n<\omega}\PTO(Z+V_{\omega\cdot n}).$$

右边的[统一存在公理](#z-rank-uniform)用一句话量化所有自然数。进一步断言[整个 $V_{\omega^2}$ 存在](#z-omega-square)，还会得到把这些层一起收集起来的集合。`,
        links: [['Rathjen，幂集迭代与理论强度', KP + '#page=2']]
    });
    A('z-rank-uniform', 7.62, 'up', 3, 'theory', R`$\PTO(Z+\forall n<\omega\;\exists V_{\omega\cdot n})$`, {
        title: R`用一条公理断言所有 $V_{\omega\cdot n}$ 存在`, focus: 2000,
        aliases: ['S_*', 'PTO(S_*)'], search: 'Zermelo 全体有限段 内部量化',
        body: R`在 $Z$ 中加入一句话，对每个自然数 $n$，都有直到 $V_{\omega\cdot n}$ 的累积层级序列。量词在模型内部遍历自然数，因此可以把 $n$ 当作输入。

左边[逐级加入公理](#z-rank-union)时，每份证明只需处理有限多个固定级数。右边的 [$Z+V_{\omega^2}$](#z-omega-square) 还把所有这些段合成一个集合。`,
        links: [['Rathjen，幂集迭代', KP + '#page=2']]
    });
    A('z-omega-square', 7.68, 'up', 3, 'theory', R`$\PTO(Z+V_{\omega^2})$`, {
        title: R`把所有有限段合成 $V_{\omega^2}$`, search: 'Zermelo 幂集 Vω² Vw^2', focus: 1600,
        body: R`这里断言从空集开始的整个累积层级序列存在，直至

$$V_{\omega^2}=\bigcup_{d<\omega}V_{\omega\cdot d}.$$

于是[各个有限段](#z-rank-union)所需的层都在同一个集合里。更长的迭代还有 [$V_{\omega^\omega}$](#z-omega-power) 等。`,
        links: [['Rathjen，幂集迭代', KP + '#page=2']]
    });
    A('z-omega-power', 7.84, 'up', 4, 'theory', R`$\PTO(Z+V_{\omega^\omega})$`, {
        title: R`迭代到 $V_{\omega^\omega}$`, search: 'Zermelo 幂集 Vω^ω',
        body: R`$\omega^\omega$ 是 $\omega,\omega^2,\omega^3,\ldots$ 的上确界。断言直到这一层的累积层级序列存在，就同时提供了前面所有这些长度的幂集迭代。

[幂集 KP](#kp-power) 对应的证明论归约还会用到远远超过这个例子的迭代长度。`,
        links: [['Rathjen，幂集 KP 的归约', KP + '#page=2']]
    });
    A('kp-power', 8, 'up', 0, 'theory', R`$\PTO(\mathrm{KP}(\mathcal P))$`, {
        title: '幂集 Kripke–Platek 集合论', aliases: ['KP(P)', 'KPP', 'KP𝒫'], search: 'power Kripke Platek 幂集 KP',
        body: R`普通 KP 的有界量词允许在一个集合的元素中取值，如 $\forall x\in a$。幂集 KP 还允许在它的子集中取值，如 $\forall x\subseteq a$。

$\mathrm{KP}(\mathcal P)$ 既有幂集公理，又把分离和收集扩大到这种有界公式。如果每个 $x\in a$ 都能找到一个见证 $y$，收集就给出一个集合 $b$，使得对每个 $x\in a$ 都能在 $b$ 里找到见证。

Rathjen 介绍了一项证明论归约，把幂集 KP 归约到 [Zermelo 集合论](#zermelo) 加上沿 Bachmann–Howard 序数以下记号的幂集迭代。再往右，[收集公理的有限片段](#collection-1) 允许公式中出现无界量词。`,
        links: [['Rathjen，幂集 KP 的公理与归约', KP + '#page=2']]
    });
    A('collection-1', 8.16, 'up', 3, 'theory', R`$\PTO(Z+\Pi_1\text{-}\mathrm{Collection})$`, {
        title: R`$Z$ 加 $\Pi_1$ 收集公理`, aliases: ['T1', 'PTO(Z+Π1-Collection)', 'PTO(Z+Π1-Coll)'], search: 'Collection 收集公理 Z+Pi1 Π1', pos: 'guess',
        body: R`给 [Zermelo 集合论](#zermelo) 加上 $\Pi_1$ 公式的收集公理。完整分离允许先从输入集合中分离出确实有见证的输入，再统一收集它们所需的见证。这就给出强 $\Pi_1$ 收集。

按 McKenzie 的比较，这个理论包含[幂集 KP](#kp-power) 的公理。这里把 $\Pi_1$ 收集画在右边以便展示各层，两个 PTO 是否严格不等仍需另证。[加入 $\Pi_2$ 收集](#collection-2)后，已经能证明存在满足 $Z$ 和 $\Pi_1$ 收集的传递模型。`,
        links: [['McKenzie，引理 2.4、2.9 和推论 2.17', 'https://arxiv.org/pdf/1806.08500#page=8']]
    });
    [2, 3, 4].forEach(function (n) {
        A('collection-' + n, 9 - Math.pow(2, 1 - n), 'up', n, 'theory', '$\\PTO(Z+\\Pi_' + n + '\\text{-}\\mathrm{Collection})$', {
            title: '$Z$ 加 $\\Pi_' + n + '$ 收集公理',
            aliases: ['T' + n, 'PTO(Z+Π' + n + '-Collection)', 'PTO(Z+Π' + n + '-Coll)'], search: 'Collection 收集公理 Z+Pi' + n + ' Π' + n,
            body: R`从 $Z$ 开始，给所有 $\Pi_` + n + R`$ 公式加入收集公理。公式可以有参数，从全称量词开始，允许至多 ` + n + R` 个交替的无界量词块。收集的作用是让一个集合内每个输入所需的见证都能从同一个集合里找到。

McKenzie 的定理给出相邻两层的区别。这一层能证明存在一个满足 $Z$ 和 $\Pi_` + (n - 1) + R`$ 收集的传递集合模型。

让复杂度的上限逐步提高，就得到 [ZF](#zfc)。每份证明只使用有限多条公理，所以必定落在某个有限层中。`,
            links: [['McKenzie，收集公理的分层，定理 4.4', COLLECTION]]
        });
    });
    A('zfc', 9, 'up', 0, 'theory', R`$\PTO(\mathrm{ZFC})$`, {
        old: [118], title: R`$\PTO(\mathrm{ZF})=\PTO(\mathrm{ZFC})$`, aliases: ['ZF', 'PTO(ZF)'],
        body: R`在 [Zermelo 集合论](#zermelo) 上加入替换公理得到 ZF，再加入选择公理得到 ZFC。用完整分离配合所有有限复杂度的收集公理，也能得到 ZF。

$$\sup_{n\ge 2}\PTO(Z+\Pi_n\text{-}\mathrm{Collection})=\PTO(\mathrm{ZF})=\PTO(\mathrm{ZFC}).$$

第一个等号来自证明的有限性，见 [$\Pi_2$ 收集](#collection-2)、[$\Pi_3$ 收集](#collection-3) 和 [$\Pi_4$ 收集](#collection-4)。第二个等号用到良序性的绝对性。若 ZFC 能证明某个可计算关系是良序，ZF 就能证明可构造宇宙 $L$ 中的这个关系是良序。$L$ 中给出的序数排名在外部仍然有效。

继续往右，先在 ZFC 中加入大基数存在公理。从[不可达基数](#inaccessible)开始，图中按通常的强度层次选取地标。横向距离没有数值含义。`,
        links: [['Rathjen，可证良序与选择公理', KP + '#page=7'], ['McKenzie，收集公理', COLLECTION]]
    });

    // ---------- 大基数 ----------
    function cardinal(id, x, tier, name, symbol, body, extra) {
        A(id, x, 'up', tier, 'theory', '$\\PTO(\\mathrm{ZFC}+' + symbol + ')$', Object.assign({
            title: name, body: body, links: [['Karagila，大基数讲义', LC]]
        }, extra));
    }
    cardinal('inaccessible', 9.10, 3, '强不可达基数', R`\mathrm{Inaccessible}`, R`$\kappa$ 是不可数的正则强极限基数。正则性保证少于 $\kappa$ 个较小的序数不会在 $\kappa$ 中共尾。强极限性保证对每个 $\mu<\kappa$ 都有 $2^\mu<\kappa$。

这两条封闭性质使 $V_\kappa$ 成为 [ZFC](#zfc) 的传递模型。因而只加入一个这样的基数，就能证明 ZFC 的一致性。`, { aliases: ['Inacc', 'PTO(ZFC+Inacc)'] });
    cardinal('mahlo', 9.20, 3, 'Mahlo 基数', R`\mathrm{Mahlo}`, R`在一个[强不可达基数](#inaccessible) $\kappa$ 以下，要求强不可达基数组成平稳集。也就是说，每个在 $\kappa$ 中闭且无界的集合都会碰到一个强不可达基数。`);
    cardinal('weakly-compact', 9.30, 3, '弱紧基数', R`\text{Weakly Compact}`, R`对不可数基数 $\kappa$，弱紧性可用一个染色条件表示。把 $\kappa$ 的所有二元子集任意染成两色，总能找到大小仍为 $\kappa$ 的集合，其中每一对元素颜色都相同。

$$\kappa\longrightarrow(\kappa)^2_2.$$

[Ramsey 基数](#ramsey) 要求用同一个集合同时处理所有有限元数。`, { aliases: ['WC', 'PTO(ZFC+WC)'], search: '弱紧致' });
    cardinal('subtle', 9.40, 2, R`每个有限级的 $k$-subtle 基数`, R`k\text{-}\mathrm{subtle}`,
        R`取正整数 $k$。给 $\kappa$ 的每个 $k$ 元子集 $a$ 分配一个集合 $f(a)\subseteq\min(a)$。在任意给定的闭无界集里，都能找出 $k+1$ 个点，使其任意两个 $k$ 元子集的分配在共同定义域上一致。这就是这里使用的 $k$-subtle 性质，$\kappa$ 取不可数正则基数。

这里和 [ZFC + $n$-huge](#huge) 一样，对每个固定的正整数 $k$ 各加一条存在公理。[Friedman 的有限函数命题](#friedman-finite) 把这些无限集合的性质同有限组合问题联系起来。`, {
        aliases: ['T_sub', 'PTO(T_sub)', 'k-subtle'], search: 'Friedman subtle cardinal',
        links: [['Friedman，定义与层次', SUBTLE + '#page=13']]
    });
    A('friedman-finite', 9.40, 'down', 2, 'topic', 'Friedman 有限函数', {
        old: [120], pos: 'guess', title: 'Friedman 的有限组合原理', search: '布尔关系 序不变图 有限组合',
        body: R`Harvey Friedman 的有限函数命题 A–D 只涉及有限的组合对象。它们对函数的取值和回归性质提出要求，却能推出 [ZFC + $k$-subtle](#subtle) 的一致性。

另一方面，在 ZFC 中加入一句“对所有正整数 $k$，都存在 $k$-subtle 基数”，就能证明这些命题。把所有 $k$ 写进同一个量词，与对每个固定的 $k$ 各加一条公理，给出的保证不同。

这里的刻度只对应论文 A–D 的比较。布尔关系和序不变图中的其他原理各有自己的假设。`,
        links: [['Friedman，命题 A–D 与上下界', SUBTLE + '#page=7'],
            ['Boolean Relation Theory and Incompleteness', 'https://u.osu.edu/friedman.8/foundational-adventures/boolean-relation-theory-book/'],
            ['Order Invariant Graphs and Incompleteness', 'https://fomarchive.ugent.be/2014-July/018027.html']]
    });
    cardinal('ramsey', 9.55, 3, 'Ramsey 基数', R`\mathrm{Ramsey}`, R`把不可数基数 $\kappa$ 的所有有限子集染成两色。总能选出一个大小为 $\kappa$ 的集合 $H$，使得 $H$ 的所有单元子集同色，所有二元子集同色，所有三元子集同色，依此类推。

不同大小的子集可以有不同颜色，但每个大小都得用同一个 $H$。`, {
        links: [['Gitman，Ramsey 基数的染色定义', 'https://victoriagitman.github.io/files/continuumramsey.pdf#page=12']]
    });
    cardinal('measurable', 9.70, 2, '可测基数', R`\mathrm{Measurable}`, R`不可数基数 $\kappa$ 上存在一个非主的 $\kappa$ 完备超滤。它把每个子集判为“大”或“小”，每个单点都小，少于 $\kappa$ 个大集的交仍然大。

取超幂并作传递坍缩，就能得到初等嵌入 $j:V\to M$。$j$ 移动的最小序数叫作临界点，这里正是 $\kappa$。后面的许多大基数都可以通过对 $j$ 和目标模型 $M$ 追加要求来描述。`, { aliases: ['Meas', 'PTO(ZFC+Meas)'] });
    cardinal('strong', 9.85, 3, '强基数', R`\mathrm{Strong}`, R`任给 $\theta>\kappa$，都存在临界点为 $\kappa$ 的初等嵌入 $j:V\to M$，使 $j(\kappa)>\theta$ 且 $V_\theta\subseteq M$。

这里 $M$ 是传递类。随着要求包含的累积层级越来越高，使用的嵌入也可以改变。`);
    cardinal('woodin', 9.90, 2, 'Woodin 基数', R`\mathrm{Woodin}`, R`给定任意函数 $f:\delta\to\delta$，都能找到一个 $\kappa<\delta$ 和临界点为 $\kappa$ 的初等嵌入 $j:V\to M$，使得

$$f[\kappa]\subseteq\kappa,\qquad V_{j(f)(\kappa)}\subseteq M.$$

$\kappa$ 可以依赖于 $f$。这个刻度只要求存在一个 Woodin 基数。若要求存在无穷多个，就达到与 [ZF + AD](#zf-ad) 等一致的强度。`, {
        aliases: ['Woodin', 'Woodin 基数'], focus: 2200,
        links: [['Karagila，Woodin 基数的等价刻画', LC + '#page=31']]
    });
    A('zf-ad', 10, 'up', 0, 'theory', R`$\PTO(\mathrm{ZF}+\mathrm{AD})$`, {
        title: 'ZF + AD，确定性公理', aliases: ['AD', 'ZF+AD', '确定性公理', '决定性公理', 'Axiom of Determinacy'],
        search: '无限博弈 博弈决定性 无穷多个 Woodin 基数', focus: 1200,
        body: R`两人轮流报自然数，每人都能看到之前的全部选择。一直玩下去，得到一个无穷序列

$$x=(a_0,b_0,a_1,b_1,\ldots).$$

开局前约定一个集合 $A\subseteq\omega^\omega$。若 $x\in A$，先手赢，否则后手赢。**确定性公理**（Axiom of Determinacy，AD）断言，无论怎样选 $A$，总有一方拥有必胜策略。策略要根据已经走过的有限步决定下一步，并保证对手怎样走都能赢。

例如，若先手获胜的条件是序列中有无穷多个零，先手每次报零即可。AD 的强处在于它对任意胜负条件都作出保证，哪怕没有算法能判定胜负。

## 为什么放在这里

利用选择公理可以构造出双方都没有必胜策略的游戏，所以这里用 ZF 作基础。

Woodin 证明了 **ZF + AD** 与 **ZFC + 存在无穷多个 [Woodin 基数](#woodin)** 等一致。也就是说，两个理论中任一个一致，另一个也一致。图中据此选取位置。仅凭这个结论还不能断定两者的 PTO 相等。`,
        links: [['Welch，博弈与确定性', 'https://people.maths.bris.ac.uk/~mapdw/tutorial4-June2014.pdf#page=4'],
            ['Woodin 的等一致定理，见 Welch 定理 1.7', 'https://people.maths.bris.ac.uk/~mapdw/tutorial4-June2014.pdf#page=6']]
    });
    cardinal('supercompact', 10.30, 2, '超紧基数', R`\mathrm{Supercompact}`, R`任给 $\theta\ge\kappa$，都有临界点为 $\kappa$ 的初等嵌入 $j:V\to M$，满足 $j(\kappa)>\theta$，并且外部所有取值于 $M$ 的 $\theta$ 长序列仍属于 $M$。

[Huge](#huge-1) 的封闭长度直接取为该嵌入产生的 $j(\kappa)$。`, { aliases: ['SC', 'PTO(ZFC+SC)'], search: '超紧致' });
    cardinal('extendible', 10.50, 3, '可扩张基数', R`\mathrm{Extendible}`, R`对每个 $\alpha>\kappa$，都存在一个 $\beta$ 和一个初等嵌入 $j:V_\alpha\to V_\beta$，其临界点是 $\kappa$，并且 $j(\kappa)>\alpha$。

这里比较的是两个完整的累积层级。这样的基数也是[超紧基数](#supercompact)。`, { aliases: ['Ext', 'PTO(ZFC+Ext)'], search: '可延伸 可扩展' });

    // ---------- 有限级 huge 与反射 ----------
    var dj = 'https://arxiv.org/pdf/math/9209202#page=33';
    var boundary = 'https://github.com/hzyhhzy/laver-table-results/blob/c5eee1352919ab6f750a8565411b2ae262a7f794/three-huge-boundary/';
    var hugeNotes = [
        R`通常所说的 huge 就是 1-huge。一个满足条件的嵌入就够了。[Superhuge](#superhuge) 额外要求这样的嵌入可以把同一个 $\kappa$ 送到任意高处。`,
        R`Karagila 的定理 7.19 表明，即使只假设 $\kappa$ 是 almost 2-huge，$V_\kappa$ 中也已有真类多个 [superhuge](#superhuge) 基数。更强的见证下界见[真类多个 2-superhuge](#superhuge-2)。`,
        R`每个 3-huge 基数以下都有无界多个 [almost 3-huge](#almost-3) 基数。后一个假设已经足以证明首行周期达到 256，见 [$q(5)$](#q5)。到了周期 512，[$q(9)$](#q9) 的存在性在 ZFC 加 3-huge 的指定演算中有很大的证明长度下界。`,
        R`Dougherty–Jech 第 9 节的逐级结论取 $k=4$，就能证明 [$q(5)$](#q5) 存在。现在有更弱的[充分条件](#almost-3)。`
    ];
    [10.60, 10.72, 10.762, 10.78].forEach(function (x, i) {
        var n = i + 1;
        cardinal('huge-' + n, x, i === 0 ? 2 : 3, n + '-huge 基数',
            (n === 1 ? '' : n + R`\text{-}`) + R`\mathrm{huge}`,
            R`写 $\kappa_0=\kappa$，$\kappa_{i+1}=j(\kappa_i)$。要求存在初等嵌入 $j:V\to M$，临界点为 $\kappa$，且 $M$ 对长度为 $\kappa_` + n + R`$ 的序列封闭。

` + hugeNotes[i] + R`

把每个正整数对应的存在公理都加到 ZFC 上，就得到 [ZFC + $n$-huge](#huge)。`, {
                aliases: n === 1 ? ['huge', '1-huge'] : [n + '-huge'], focus: i ? 5200 : 1800,
                links: [['Karagila，定义 7.18 与定理 7.19', LC + '#page=43'], ['Dougherty–Jech，逐级结论', dj], ['3-huge 与较弱的存在性条件', boundary + 'doubling/README.zh-CN.md']]
            });
    });
    cardinal('superhuge', 10.68, 3, 'Superhuge 基数', R`\mathrm{superhuge}`, R`固定同一个 $\kappa$。任给序数 $\theta$，都有一个 [huge 嵌入](#huge-1) $j:V\to M$，其临界点为 $\kappa$，且 $j(\kappa)>\theta$。这也叫 1-superhuge。

把封闭长度再提高到 $j(j(\kappa))$，就得到 [2-superhuge](#superhuge-2) 的要求。`, {
        aliases: ['1-superhuge', 'superhuge'], focus: 2900,
        links: [['Karagila，第 7 节', LC + '#page=42']]
    });
    cardinal('superhuge-2', 10.728, 4, '真类多个 2-superhuge 基数',
        R`\text{proper class of }2\text{-}\mathrm{superhuge}`,
        R`固定 $\kappa$。若任给序数 $\theta$，都能找到临界点为 $\kappa$ 的 [2-huge](#huge-2) 嵌入 $j:V\to M$，使 $j(\kappa)>\theta$，就称 $\kappa$ 为 2-superhuge。这里 $M$ 对长度 $j(j(\kappa))$ 的序列封闭。

这个刻度要求在任意序数之上都能找到这样的 $\kappa$。[$q(5)$](#q5) 的见证下界还要限制证明所用的符号数。`, {
        aliases: ['2-superhuge', 'super-2-huge'], focus: 16000,
        links: [['公理与两种证明预算', 'https://github.com/hzyhhzy/laver-table-results/blob/0083b86b64d1a6a4b9c11aa3cacbd03c2548fafd/two-superhuge/README.md']]
    });
    cardinal('almost-3', 10.758, 4, 'Almost 3-huge 基数', R`\text{almost }3\text{-}\mathrm{huge}`,
        R`设 $j:V\to M$ 是临界点为 $\kappa$ 的初等嵌入，记 $\kappa_3=j(j(j(\kappa)))$。要求 $M$ 对每个长度严格小于 $\kappa_3$ 的序列封闭。[3-huge](#huge-3) 还要求在长度恰好为 $\kappa_3$ 时封闭。

每个 3-huge 基数以下都有无界多个 almost 3-huge 基数。只需存在一个 almost 3-huge 基数，ZFC 就能证明有限 Laver 表的首行周期达到 32。再用[三次倍增公式](#q5)，就能一路推到周期 256。`, {
        aliases: ['almost 3-huge'], focus: 22000,
        links: [['存在性证明', boundary + 'ALMOST.zh-CN.md'], ['三次倍增与联合定理', boundary + 'doubling/EightNine.lean']]
    });
    var orders = [['Hu，命题 17.1', HU + '#page=49']];
    cardinal('huge', 10.82, 1, R`ZFC + $n$-huge，逐级加入公理`, R`n\text{-}\mathrm{huge}`,
        R`对每个固定的正整数 $n$，给 ZFC 各加一条公理“存在一个 $n$-huge 基数”。每份证明只能用到有限多条公理。与这个理论对应的反射原理见 [Laver Table](#laver-table)。

接下来的两个刻度各用一条公理。第一个要求[每一级都有相应的基数](#huge-u1)，第二个要求[同一个基数满足所有级](#huge-u2)。`, {
        aliases: ['n-huge', 'ZFC+n-huge', 'T_H', 'PTO(T_H)'], search: 'WA0 Wholeness 反射 Laver 大基数 公理模式', focus: 3200, prio: 2,
        links: [['Hu，Theorem A', HU + '#page=2'], ...orders]
    });
    cardinal('huge-u1', 10.86, 3, R`每个正整数 $n$ 都有相应的 $n$-huge 基数`,
        R`\forall n\,\exists\kappa\;n\text{-}\mathrm{huge}(\kappa)`,
        R`在 ZFC 上加一条公理，断言对每个正整数 $n$，都存在一个 $n$-huge 基数 $\kappa$。不同的 $n$ 可以取不同的 $\kappa$。

$$\forall n\in\omega_{>0}\ \exists\kappa\;n\text{-}\mathrm{huge}(\kappa).$$

这里的 $\forall n$ 遍历模型内部的所有正整数。相比之下，[ZFC + $n$-huge](#huge) 对每个外部正整数各列一条公理。Hu 的命题 17.1 表明，统一量化的理论能证明逐级加入公理的理论的算术反射。`, {
        aliases: ['U_1', 'PTO(U_1)', '∀n∃κ'], search: 'n-huge 内部量词', focus: 3500,
        links: orders
    });
    cardinal('huge-u2', 10.90, 3, R`同一个基数对所有正整数 $n$ 都是 $n$-huge`,
        R`\exists\kappa\,\forall n\;n\text{-}\mathrm{huge}(\kappa)`,
        R`把[前一条公理](#huge-u1)的量词交换次序。现在要先选定一个基数 $\kappa$，再要求它对每个正整数 $n$ 都是 $n$-huge。

$$\exists\kappa\ \forall n\in\omega_{>0}\;n\text{-}\mathrm{huge}(\kappa).$$

各级共用同一个临界点，但仍可用不同的测度见证。Hu 证明，在 ZFC 中加上这条公理，就能推出前一个理论的算术反射。再往右的 [$I_3$](#zfc-i3) 给出一个完整秩层上的自嵌入。`, {
        aliases: ['U_2', 'PTO(U_2)', '∃κ∀n'], search: 'n-huge 同一个基数 共用临界点', focus: 3500,
        links: [...orders, ['Karagila，习题 8.12–13', LC + '#page=48']]
    });
    cardinal('wa', 10.95, 3, 'Wholeness Axiom', R`\text{Wholeness Axiom}`, R`在集合论语言中加入一个表示非平凡初等嵌入 $j:V\to V$ 的函数符号。允许含 $j$ 的公式用于分离，替换公理仍然只对原来的集合论语言成立。这个限制至关重要。

限制分离的公式复杂度，就得到 $\mathrm{WA}_0,\mathrm{WA}_1,\ldots$。Jeon 证明每个后继片段能证明前一片段的一致性。这里标的是允许完整分离的 WA。由 [$I_3$](#zfc-i3) 可得到它的模型。`, {
        aliases: ['WA', 'Wholeness Axiom', 'PTO(ZFC+WA)'], focus: 3500,
        links: [['Corazza，WA 与秩嵌入', 'https://www.impan.pl/shop/en/publication/transaction/download/product/88640#page=2'],
            ['Jeon，WA 的有限片段', 'https://arxiv.org/abs/2308.03649']]
    });

    // ---------- 秩嵌入 ----------
    cardinal('zfc-i3', 11, 0, R`$I_3$，秩层的初等自嵌入`, 'I_3', R`存在一个非平凡的初等嵌入 $j:V_\lambda\to V_\lambda$。从临界点 $\kappa$ 出发，反复取像得到 $\kappa,j(\kappa),j^2(\kappa),\ldots$，这里取 $\lambda$ 为这一列的上确界。

这一格内依次画出了 [ZFC + $n$-huge](#huge)、[各级分别存在基数](#huge-u1)、[各级共用一个基数](#huge-u2) 和 [Wholeness Axiom](#wa)。这段距离只为方便放大查看。

Laver 从 $I_3$ 推出了[首行周期无界](#laver-table)。若 [$\mathrm{LTY}_1$](#lty-1) 存在，其序型严格超过这里的 PTO。再要求嵌入经反复迭代后仍给出良基模型，就进入[可迭代性层级](#i3-iterable)。`, {
        aliases: ['I3'], focus: 1400, links: [['Andretta–Dimonte，可迭代性层级', ITER + '#page=2'], ['Hu，Laver 表与反射', HU]]
    });
    cardinal('i3-iterable', 11.08, 3, R`$I_3^\infty$，可迭代的秩嵌入`, R`\text{Iterable }I_3`, R`从一个 [$I_3$](#zfc-i3) 嵌入出发，在后继步继续迭代，到极限步取直极限。第一次到达 $\omega$ 时，直极限是否良基就已经是额外的要求，记作 $\mathrm{I3}_1$。

$I_3^\infty$ 要求存在一个可沿任意序数长度迭代的嵌入。Andretta 与 Dimonte 证明，这个层级位于 $I_3$ 和 [$I_2$](#zfc-i2) 之间。[$\mathrm{LTY}_1$](#lty-1) 与可迭代 $I_3$ 的先后没有在图中确定。`, {
        aliases: ['I3∞', 'I3^infty', 'PTO(ZFC+I3∞)', 'PTO(ZFC+I3^infty)'], search: 'iterable I3_1', links: [['可迭代性层级与强蕴含', ITER + '#page=2']]
    });
    cardinal('zfc-i2', 11.20, 2, R`$I_2$ 与临界序列`, 'I_2', R`存在非平凡的初等嵌入 $j:V\to M$。若 $\lambda$ 是它的临界序列的上确界，就要求 $V_\lambda\subseteq M$。

把这个嵌入限制在 $V_\lambda$ 上，就得到一个带额外性质的 [$I_3$](#zfc-i3) 嵌入。Qi 在构造 [$\mathrm{LTY}_1$](#lty-1) 时用到了相应的二阶反射。[更高层 LTY](#lty) 在这里与 $I_1$ 之间的位置仅为猜测。`, {
        aliases: ['I2'], links: [['秩嵌入公理', ITER + '#page=3'], ['Qi，命题 4.8', 'https://arxiv.org/html/2501.06733v5#S4']]
    });
    cardinal('sigma13-embedding', 11.35, 3, R`$\Sigma^1_3$ 初等秩嵌入`, R`\Sigma^1_3\text{-elementary }j:V_\lambda\to V_\lambda`, R`允许在 $V_\lambda$ 上讨论它的子集。要求一个非平凡的初等自嵌入连同其对子集的自然延拓，保持 $\Sigma^1_3$ 公式的真假。

把二阶量词块的层数逐级提高，就能在 [$I_2$](#zfc-i2) 和 [$I_1$](#zfc-i1) 之间分出更多层级。每个固定的复杂度都可以单独研究。`, {
        aliases: ['Σ¹₃-Elem', 'PTO(ZFC+Sigma13-Elem)'], search: 'Sigma13 二阶初等嵌入', links: [['Dimonte，从 I3 到 I1', RANK]]
    });
    cardinal('zfc-i1', 11.60, 2, R`$I_1$，再加一层幂集`, 'I_1', R`存在非平凡初等嵌入

$$j:V_{\lambda+1}\to V_{\lambda+1}.$$

这里 $V_{\lambda+1}=\mathcal P(V_\lambda)$。相比 [$I_3$](#zfc-i3)，定义域已经包含了 $V_\lambda$ 的所有子集。再从这一层出发构造整个相对可构造宇宙，就得到 [$I_0$](#zfc-i0) 的定义域。

据研究稿，[偏移拉弗扫描](#ols) 对所有输入都停机，足以推出 ZFC 加 $I_1$ 的一致 $\Sigma^0_1$ 反射。`, {
        aliases: ['I1'], links: [['Dimonte，从 I3 到 I1', RANK]]
    });
    cardinal('zfc-i0', 12, 0, R`$I_0$ 与相对可构造宇宙`, 'I_0', R`从 $V_{\lambda+1}$ 出发构造相对可构造宇宙。$I_0$ 要求存在一个非平凡初等嵌入

$$j:L(V_{\lambda+1})\to L(V_{\lambda+1}),$$

并且临界点小于 $\lambda$。限制到 $V_{\lambda+1}$ 就得到 [$I_1$](#zfc-i1) 嵌入。研究稿用 $I_0$ 证明了[偏移拉弗扫描](#ols) 的全停性。

Aguilera、Bagaria、Goldberg 和 Lücke 证明，在 ZFC 上，$I_0$ 与存在一个 [ultraexacting 基数](#ultraexacting) 等一致。继续加强可以要求有[真类多个这样的秩嵌入](#i0-class)。`, {
        old: [119], aliases: ['I0'], links: [['Large cardinals beyond HOD，定理 A、B', HOD]]
    });
    A('ultraexacting', 12, 'up', 2, 'theory', 'Ultraexacting', {
        title: 'Ultraexacting 基数与 I₀', search: 'UE 超精确基数', pos: 'guess',
        body: R`可以用一个加强的 [$I_1$](#zfc-i1) 性质来刻画 $\lambda$。对每个可用序数参数定义的 $A\subseteq V_{\lambda+1}$，都存在非平凡的初等自嵌入

$$j:(V_{\lambda+1},A)\to(V_{\lambda+1},A).$$

允许根据 $A$ 选取不同的嵌入。存在这样一个基数与 [$I_0$](#zfc-i0) 在 ZFC 上等一致，因此共用刻度。等一致本身不能推出两个理论有相同的证明论序数。加入 [sharp 假设](#ue-sharp) 后会出现新的强度跃升。`,
        links: [['Large cardinals beyond HOD，定理 A、B', HOD]]
    });
    cardinal('i0-class', 12.25, 2, R`真类多个 $I_0$ 嵌入`, R`\text{proper class of }I_0`,
        R`在 ZFC 上加入一条公理，断言有真类多个 [$I_0$](#zfc-i0) 嵌入。见证可以出现在任意高处。

单个 ultraexacting 基数的存在与 $I_0$ 等一致。若再有相应的 [sharp](#ue-sharp)，就能证明 ZFC 加上真类多个 $I_0$ 嵌入的理论一致。`, {
        aliases: ['T_I0', 'PTO(T_I0)'], search: 'proper class I0 真类多个',
        links: [['Aguilera–Bagaria–Lücke，定理 D', ABL + '#page=5']]
    });
    cardinal('ue-sharp', 12.5, 2, R`Ultraexacting 与 $V_{\lambda+1}^{\sharp}$`,
        R`\mathrm{Ultraexacting}(\lambda)+V_{\lambda+1}^{\sharp}`,
        R`从 ZFC 出发，要求存在一个 [ultraexacting 基数](#ultraexacting) $\lambda$，同时 $V_{\lambda+1}^{\sharp}$ 存在。这里 sharp 是与 $L(V_{\lambda+1})$ 的不可分辨元有关的集合论对象。

Aguilera、Bagaria 和 Lücke 的定理 D 表明，这两个假设合在一起，能证明 ZFC 加上[真类多个 $I_0$ 嵌入](#i0-class)的理论一致。[Reinhardt](#reinhardt) 改用无选择公理的背景。图上跨越背景的相邻位置仅作导览。`, {
        aliases: ['T_UE^sharp', 'T_UE♯', 'PTO(T_UE^sharp)'], search: 'UE sharp',
        links: [['定理 D 与证明', ABL + '#page=5'], ['后续推广，定理 C', HOD]]
    });

    // ---------- 无选择公理的背景 ----------
    A('reinhardt', 13, 'up', 0, 'theory', R`$\PTO(\mathrm{ZF}+\mathrm{Reinhardt})$`, {
        title: 'Reinhardt 基数', pos: 'guess', aliases: ['Reinhardt', 'ZF+Reinhardt', 'ZFR', 'PTO(NBG-AC+Reinhardt)', 'T_R', 'PTO(T_R)', 'Berkeley', '伯克利'],
        search: 'GB NBG−AC ZF(j) 无选择公理 proto-Berkeley club Berkeley',
        body: R`设有非平凡初等嵌入 $j:V\to V$。它的临界点，即第一个被 $j$ 移动的序数，称为 Reinhardt 基数。Kunen 的不一致性定理排除了带选择公理的这种嵌入。

## 这里的 ZF + Reinhardt 指什么

$j$ 的定义域是整个集合宇宙，所以它的图是真类。普通 ZF 的变量只能指集合。这里的写法是简写，具体做法是在 ZF 的语言中加入函数符号 $j$，允许分离和替换公理使用含 $j$ 的公式，再要求 $j$ 非平凡且对原集合论语言初等。

也可以用无选择公理的类理论 $\mathrm{NBG}-\mathrm{AC}$，直接断言存在这样的类函数。对这个单一嵌入，两种写法能证明的纯集合论命题相同，因而给出同一个 PTO。图中与相邻 ZFC 扩张的先后仍只作参照。

如果固定临界点，同时要求它在不同嵌入下的像可以任意高，就得到 [Super Reinhardt](#super-reinhardt)。

## 为什么不再列 Berkeley

Berkeley 基数 $\delta>0$ 要求对每个以 $\delta$ 为元素的传递集合 $M$ 和每个 $\eta<\delta$，都有非平凡初等嵌入

$$j:M\to M,\qquad \eta<\mathrm{crit}(j)<\delta.$$

2026 年 12 月公布的 Lean 证明表明，ZF 甚至能排除单个 proto-Berkeley 基数。这个较弱的定义只要求每个这样的 $M$ 有临界点低于 $\delta$ 的自嵌入。因此 Berkeley 和 club Berkeley 都与 ZF 矛盾。

这里对所有传递集合量化的条件很关键。该结论没有排除只考察秩层的 rank Berkeley，也没有解决无选择公理时 Reinhardt 基数的存在性问题。`,
        links: [['Schlutzenberg，ZF(j) 与 ZFR 的约定', 'https://arxiv.org/pdf/2002.01215#page=3'],
            ['Aguilera–Bagaria–Lücke，定义 5.1、5.7', ABL + '#page=32'],
            ['ZF 排除 proto-Berkeley 的形式化', 'https://github.com/hzyhhzy/large-cardinal-research/blob/0906c34a60117e56654210317da0b651b1c41416/berkeley/lean/Verify.lean'],
            ['从有限公式到一阶 ZF', 'https://github.com/hzyhhzy/large-cardinal-research/blob/0906c34a60117e56654210317da0b651b1c41416/berkeley/lean/README.md'],
            ['rank Berkeley 的区别', 'https://github.com/hzyhhzy/large-cardinal-research/blob/0906c34a60117e56654210317da0b651b1c41416/research-notes/Rank-Berkeley-Mahlo.md']]
    });
    A('super-reinhardt', 13.08, 'up', 2, 'theory', R`$\PTO(\mathrm{ZF}+\text{Super Reinhardt})$`, {
        title: 'Super Reinhardt 基数', aliases: ['Super Reinhardt', 'ZF+Super Reinhardt', '超 Reinhardt 基数'],
        pos: 'guess', focus: 3200,
        body: R`固定一个基数 $\kappa$。若对每个序数 $\lambda$，都有初等嵌入

$$j:V\to V,\qquad \mathrm{crit}(j)=\kappa,\qquad j(\kappa)>\lambda,$$

就称 $\kappa$ 为 **Super Reinhardt 基数**。[Reinhardt](#reinhardt) 只需一个这样的自嵌入。这里可以随 $\lambda$ 更换嵌入，但必须始终用同一个临界点。

图中的 ZF + Super Reinhardt 是简写。要对这些真类嵌入量化，这里采用文献中不含选择公理的二阶集合论 $\mathrm{ZF}_2$。若 $\kappa$ 是 Super Reinhardt 基数，就有某个 $\gamma<\kappa$，使得以 $V_\gamma$ 为集合、以它的全部子集为类的结构满足 $\mathrm{ZF}_2$ 加上“存在 Reinhardt 基数”。`,
        links: [['Schlutzenberg，二阶集合论与嵌入', 'https://arxiv.org/pdf/2002.01215#page=3'],
            ['Bagaria，定义与秩反射', 'https://events.math.unipd.it/aila2017/sites/default/files/BAGARIA.pdf#page=10']]
    });
}());
