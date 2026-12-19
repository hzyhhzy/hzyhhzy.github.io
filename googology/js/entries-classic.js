// 词条：从 1 到 BMS 极限之前。文本标记的写法见 markup.js。
(function () {
    'use strict';
    var A = GOOG.add, R = String.raw;
    var FANDOM = 'https://googology.fandom.com/wiki/';
    var ROWS = 'https://github.com/hzyhhzy/proof-theoretic-ordinal-results/blob/main/bms-bounds/Forest.lean';
    var TREES = 'https://github.com/donutdan4114/tree-3/blob/8d79ef800828522596742e569c6e87e3220b287f/';
    var HYPCOS = 'https://googology.fandom.com/wiki/User_blog:Hyp_cos/tree_function_and_TREE%283%29';
    var PSS = 'https://sites.google.com/view/dshamlin-bms-analysis/home/pss-ii';
    var TREE_TYPES = 'https://doi.org/10.1007/978-3-030-49424-7_14';
    var NER = 'https://smilelee-lyx.github.io/ne-rewritten/';
    var BUCHHOLZ = 'https://epub.ub.uni-muenchen.de/3841/1/3841.pdf';
    var LONGSEQ = 'https://doi.org/10.1006/jcta.2000.3154';

    // ---------- 0 → 1：日常数与超运算 ----------
    A('one', 0, 'up', 0, 'number', R`$1$`, {
        old: [0, 1], title: R`$1$：起点`,
        body: R`阶梯从 1 开始。往右每走一格，都要换一种更强的办法来造数：先是位值和指数，然后是超运算、序数、证明论，最后是不可计算的函数。

横轴上的地标等距排列，所以越往右，一格里装下的跨度越大。`
    });
    A('earth-population', 0.10, 'down', 4, 'number', '地球人口', {
        old: [2, 3, 4, 5], title: R`地球人口：约 $8\times10^{9}$`,
        body: R`约 80 亿。日常生活里数得过来的东西，大多停在这个量级以下。`
    });
    A('avogadro', 0.21, 'down', 4, 'number', '阿伏伽德罗常数', {
        old: [6, 7], title: R`阿伏伽德罗常数：$N_A=6.02214076\times10^{23}\,\mathrm{mol}^{-1}$`,
        body: R`按国际单位制的定义，1 摩尔恰含 $6.02214076\times10^{23}$ 个指定的基本实体。例如，1 摩尔氢原子与 1 摩尔氢分子所数的对象不同，个数相同。`,
        links: [['NIST 的定义值与单位', 'https://physics.nist.gov/cgi-bin/cuu/Value?na']]
    });
    A('atoms', 0.34, 'down', 3, 'number', '可观测宇宙的原子数', {
        old: [8], title: R`可观测宇宙的原子数：约 $10^{80}$`,
        body: R`粗略估算如下。

- 1 千克氢约含 $6\times10^{26}$ 个原子。
- 太阳质量约 $2\times10^{30}$ 千克，约含 $10^{57}$ 个原子。
- 银河系约有 $10^{11}$ 颗恒星，约含 $10^{68}$ 个原子。
- 可观测宇宙约有 $10^{12}$ 个星系，合计约 $10^{80}$ 个原子。`
    });
    A('googol', 0.40, 'up', 1, 'number', R`$10^{100}$`, {
        old: [9], title: R`Googol：$10^{100}$`,
        body: R`googology 这个词就来自 googol。可观测宇宙里的原子数只有它的 $10^{-20}$，所以再往右的数没法靠“数东西”来理解，只能靠记号。`
    });
    A('go-positions', 0.46, 'down', 4, 'number', '围棋合法局面数', {
        old: [10], title: R`$19\times19$ 围棋的合法局面数：约 $2.08\times10^{170}$`,
        body: R`棋盘有 361 个交叉点，每个点是黑、白、空三种状态之一，共 $3^{361}\approx10^{172}$ 种摆法。去掉不合法的局面后，剩下约 $2.08\times10^{170}$ 种。`
    });
    A('googolplex', 0.55, 'up', 2, 'number', R`$10^{10^{100}}$`, {
        old: [11], title: R`Googolplex：$10^{10^{100}}$`,
        body: R`10 的 googol 次方。把它写成十进制需要 $10^{100}+1$ 位数字，宇宙里的原子不够用来写它。

指数塔再叠几层，写起来就太累了，于是需要下一种记号。`
    });
    A('poincare', 0.62, 'down', 3, 'number', '庞加莱回归时间', {
        old: [12], title: '宇宙的庞加莱回归时间',
        body: R`一个封闭系统回到与初始状态任意接近的状态所需的时间。对宇宙的估计在 $10^{10^{10^{50}}}$ 到 $10^{10^{10^{150}}}$ 之间。

在这个量级上，单位用普朗克时间还是用年，结果几乎没有差别。这是物理学里出现过的最大的数之一，在阶梯上却只走了半格多一点。`
    });
    A('tetration', 0.72, 'up', 2, 'number', R`$10\up\up10$`, {
        old: [13], title: R`$10\up\up10$：十层高的指数塔`,
        reps: [['展开', R`$10^{10^{10^{10^{10^{10^{10^{10^{10^{10}}}}}}}}}$`], ['快速增长层级', R`约为 [快速增长层级](#omega)第 3 层在 10 处的值 $f_3(10)$`]],
        body: R`从这里开始用高德纳上箭头记号。$\up$ 是乘方，$\up\up$ 是把乘方迭代（四级运算），$\up\up\up$ 是把四级运算再迭代，依此类推。

从这一级起，底数几乎不再重要，数的大小由箭头后面的数和箭头的个数决定：

$$10^9\up\up n<10\up\up(n+1)<3\up\up(n+2)<2\up\up(n+4)$$`,
        links: [['Arrow notation', FANDOM + 'Arrow_notation']]
    });
    A('pentation', 0.82, 'up', 3, 'number', R`$3\up\up\up3$`, {
        old: [14, 15, 16], title: R`$3\up\up\up3$ 与葛立恒数的第一步`,
        reps: [['FGH', R`$\approx f_4(3)$`]],
        body: R`$$3\up\up\up3=3\up\up(3\up\up3)=3\up\up7{,}625{,}597{,}484{,}987$$

这是一座七万六千亿层高的指数塔，而它只用了三个箭头。

再加一个箭头得到 $3\up\up\up\up3\approx f_5(3)$，这是[葛立恒数](#graham)的第一步。箭头的个数每加一，FGH 的下标就加一。`
    });

    // ---------- ω ----------
    A('omega', 1, 'up', 0, 'ordinal', R`$\omega$`, {
        old: [17, 18, 21, 22], title: R`$\omega$：第一个无限序数，也是 FGH 的第一次对角化`,
        reps: [['FGH', R`$f_\omega(n)=f_n(n)$，与 $n\up^{n}n$ 同级`], ['Hardy', R`$H_{\omega^\omega}(n)=f_\omega(n)$`]],
        body: R`从这里开始，大数用**快速增长层级**（FGH）来衡量：给每个序数 $\alpha$ 配一个函数 $f_\alpha$，序数越大，函数增长越快。

- $f_0(n)=n+1$。
- 后继：$f_{\alpha+1}(n)=f_\alpha^{\,n}(n)$，把 $f_\alpha$ 迭代 $n$ 次。
- 极限：$f_\alpha(n)=f_{\alpha[n]}(n)$，其中 $\alpha[n]$ 是 $\alpha$ 的基本列的第 $n$ 项。

于是 $f_1(n)=2n$，$f_2(n)=n\cdot2^n$，$f_3$ 与 $n\up\up n$ 同级，$f_4$ 与 $n\up\up\up n$ 同级。每个有限下标对应固定个数的箭头。

取 $\omega[n]=n$，就得到 $f_\omega(n)=f_n(n)$：箭头的个数也跟着 $n$ 增长。这一步叫对角化，后面每个极限序数都在做同一件事，只是收拢的东西越来越多。

## Hardy 层级

Hardy 层级（HH）是另一种把序数变成函数的办法，后继步骤只让输入加 1：$H_0(n)=n$，$H_{\alpha+1}(n)=H_\alpha(n+1)$，$H_\lambda(n)=H_{\lambda[n]}(n)$。它比 FGH 慢得多，两者的关系是 $H_{\omega^\alpha}(n)=f_\alpha(n)$。到 [$\varepsilon_0$](#epsilon0) 时 $\omega^\alpha=\alpha$，两者就并到一起了。`,
        code: ['fgh', 'hardy'],
        links: [['Fast-growing hierarchy', FANDOM + 'Fast-growing_hierarchy'], ['Hardy hierarchy', FANDOM + 'Hardy_hierarchy']]
    });
    A('ackermann', 1, 'down', 2, 'func', 'Ackermann 函数', {
        old: [19], reps: [['FGH', R`$A(n,n)\approx f_\omega(n)$`]],
        body: R`最早发现的非原始递归函数之一。

$$\begin{aligned}A(0,n)&=n+1\\A(m,0)&=A(m-1,1)\\A(m,n)&=A(m-1,A(m,n-1))\end{aligned}$$

固定 $m$ 时，$A(m,\cdot)$ 相当于 $m-2$ 个箭头的运算。让 $m$ 也跟着增长，对角线 $A(n,n)$ 就超过了每一个固定箭头数的函数，落在 $f_\omega$。`,
        code: ['ackermann'], links: [['Ackermann function', FANDOM + 'Ackermann_function']]
    });
    A('arrows', 1.014, 'down', 3, 'func', '上箭头记号', {
        old: [20], title: R`高德纳上箭头记号的极限：$n\up^{n}n$`,
        reps: [['FGH', R`$n\up^{n}n\approx f_\omega(n)$`]],
        body: R`Donald Knuth 于 1976 年提出。用 $\up^k$ 表示 $k$ 个箭头：

- $a\up b=a^b$
- $a\up^{k}1=a$
- $a\up^{k+1}b=a\up^{k}(a\up^{k+1}(b-1))$

固定 $k$ 时它只到 $f_{k+1}$。把箭头个数也当作变量，整个记号的极限就是 $f_\omega$。`,
        code: ['arrows'], links: [['Arrow notation', FANDOM + 'Arrow_notation']]
    });

    // ---------- 1 → 2：FGH 与 ε₀ 以下 ----------
    A('omega-plus-1', 1.10, 'up', 4, 'ordinal', R`$\omega+1$`, {
        old: [25, 27, 29, 31, 32], reps: [['FGH', R`$f_{\omega+1}(n)=f_\omega^{\,n}(n)$`]],
        body: R`把 $f_\omega$ 迭代 $n$ 次：

$$f_{\omega+1}(3)=f_\omega(f_\omega(f_\omega(3)))$$

后继序数永远是这个意思：把上一层迭代 $n$ 次。所以 $\omega+2$、$\omega+3$ 只是把同一件事再做几遍。葛立恒数就落在这一层。`
    });
    A('graham', 1.10, 'down', 1, 'number', '葛立恒数', {
        old: [23, 24, 26, 28, 30], title: R`葛立恒数 $G_{64}$`,
        reps: [['FGH', R`$f_\omega^{\,64}(4)$ 附近，小于 $f_{\omega+1}(64)$`]],
        body: R`$$G_1=3\up\up\up\up3,\qquad G_{k+1}=3\up^{G_k}3$$

每一步把上一步的结果当作箭头的个数。一次这样的操作相当于套一层 $f_\omega$，做 64 次也只是把 $f_\omega$ 迭代 64 次，所以葛立恒数只比 $f_\omega$ 高一层，在 $f_{\omega+1}$。`,
        code: ['graham'], links: [["Graham's number", FANDOM + 'Graham%27s_number']]
    });
    A('omega-2', 1.25, 'up', 3, 'ordinal', R`$\omega\cdot2$`, {
        old: [33, 34, 35, 36, 38, 39], reps: [['FGH', R`$f_{\omega\cdot2}(n)=f_{\omega+n}(n)$`]],
        body: R`基本列是 $(\omega\cdot2)[n]=\omega+n$：先把 $\omega\cdot2$ 写成 $\omega+\omega$，再展开后面那个 $\omega$。

$\omega+1,\omega+2,\ldots$ 每一步是一次迭代，$\omega\cdot2$ 把这无穷多次迭代一次收拢。同理 $(\omega\cdot(m+1))[n]=\omega\cdot m+n$，一路得到 $\omega\cdot3$、$\omega\cdot4$。`
    });
    A('terr3', 1.35, 'down', 4, 'number', '“TERR[3]”', {
        old: [37], title: R`“TERR[3]”：一个流传很广的误会`,
        reps: [['FGH', R`$\approx f_{\omega\cdot3}(187196)$`]],
        body: R`这不是数学函数，是一个梗。它出自 2023 年的一个视频，本意是讲 $\TREE(3)$，却把名字拼成了 TERR，内容也和 $\TREE(3)$ 无关，最后得到一个 $f_{\omega\cdot3}(187196)$ 级别的数。

187196 来自 [Friedman 给出的 $n(4)$ 下界](#friedman-n)，原式用的是反复迭代的 Ackermann 函数。视频把这个用于四字母词的估计移到了树上。

真正的 [$\TREE(3)$](#tree3) 在 SVO 附近，比这里高出很多格。`,
        links: [['原视频', 'https://www.bilibili.com/video/BV1X94y1n7D1/'], ['HypCos 对 TREE(3) 的分析', HYPCOS]]
    });
    A('omega-sq', 1.5, 'up', 3, 'ordinal', R`$\omega^2$`, {
        old: [40, 42, 43, 44, 45], reps: [['FGH', R`$f_{\omega^2}(n)=f_{\omega\cdot n}(n)$`]],
        body: R`基本列是 $(\omega^2)[n]=\omega\cdot n$。

$\omega\cdot2,\omega\cdot3,\ldots$ 每一步收拢一次“无穷多次迭代”，$\omega^2$ 把这些收拢再收拢一次。往后 $\omega^3$、$\omega^4$ 重复同样的事：$(\omega^{m+1})[n]=\omega^m\cdot n$。`
    });
    A('ackermann3', 1.5, 'down', 4, 'func', '三元 Ackermann', {
        old: [41, 47], title: '三元与多元 Ackermann 函数',
        reps: [['FGH', R`三元：$f_{\omega^2}$；$k$ 元：$f_{\omega^{k-1}}$`]],
        body: R`给 Ackermann 函数多加一个参数：

- $A(0,b,c)=c+1$
- $A(a,0,c)=A(a-1,c,c)$
- $A(a,b,0)=A(a,b-1,1)$
- $A(a,b,c)=A(a,b-1,A(a,b,c-1))$

$A(1,b,c)$ 就是普通的二元函数。$A(1,n,n)$ 在 $f_\omega$，$A(2,n,n)$ 在 $f_{\omega\cdot2}$，对角线 $A(n,n,n)$ 到达 $f_{\omega^2}$。

继续加参数，$k$ 元的版本到达 $f_{\omega^{k-1}}$。参数个数不限时，极限是 [$\omega^\omega$](#omega-omega)。`,
        code: ['ackermann3']
    });
    A('omega-omega', 1.75, 'up', 2, 'ordinal', R`$\omega^\omega$`, {
        old: [46, 50, 51, 52], reps: [['FGH', R`$f_{\omega^\omega}(n)=f_{\omega^n}(n)$`], ['PrSS', R`$(0,1,2)$`]],
        body: R`基本列是 $(\omega^\omega)[n]=\omega^n$。例如

$$f_{\omega^\omega}(10)=f_{\omega^{10}}(10)=f_{\omega^9\cdot10}(10)=f_{\omega^9\cdot9+\omega^8\cdot10}(10)=\cdots$$

多元 Ackermann 函数的极限在这里。从组合问题里长出来的 [Friedman $n(k)$](#friedman-n) 和 [$\mathrm{STR}(n)$](#str) 也在这一层，它们背后是 Higman 引理。`
    });
    A('friedman-n', 1.75, 'down', 3, 'func', R`Friedman $n(k)$`, {
        old: [48], title: R`Friedman 的 $n(k)$：块子序列定理`,
        reps: [['FGH', R`$f_{\omega^\omega}$ 一级`]],
        facts: [
            ['proved', R`$n(1)=3$，$n(2)=11$`]
        ],
        body: R`取字母表 $\{1,\ldots,k\}$ 上的有限词 $x_1\cdots x_N$。如果不存在 $i<j\le N/2$，使得连续块 $x_i\cdots x_{2i}$ 是后面的连续块 $x_j\cdots x_{2j}$ 的子序列，就说这个词合格。$n(k)$ 是合格的词的最大长度。

Higman 引理保证不存在无限长的合格词，再加上 König 引理，最大长度就一定存在。$k=2$ 时最长的例子是 $12221111111$。

Friedman 对三字母和四字母词的下界使用自己的 Ackermann 函数。它从 $A_1(t)=2t$ 开始，按 $A_{r+1}(t)=A_r^{\,t}(1)$ 递推，取对角函数 $A(t)=A_t(t)$。函数的上标表示迭代次数。由此有 $n(3)>A_{7198}(158386)$ 和 $n(4)>A^{A(187196)}(1)$。

作为 $k$ 的函数，$n(k)$ 最终超过 $\omega^\omega$ 以下的每一层，又被稍高一层的函数压住，所以放在 $f_{\omega^\omega}$。$\TREE(3)$ 远大于 $n(4)$，于是 $n(4)$ 的下界也算 $\TREE(3)$ 的一个下界，只是弱得离谱，见 [TERR 词条](#terr3)。`,
        links: [['Friedman，Long Finite Sequences', LONGSEQ]]
    });
    A('str', 1.764, 'down', 4, 'func', R`$\mathrm{STR}(n)$`, {
        old: [49], title: R`字符串子序列函数 $\mathrm{STR}(n)$`,
        reps: [['FGH', R`$f_{\omega^\omega}$ 一级`]],
        facts: [['proved', R`$\mathrm{STR}(1)=2$，$\mathrm{STR}(2)=4$，$\mathrm{STR}(3)\ge11$`]],
        body: R`$\mathrm{STR}(n)$ 是最长的字符串序列 $S_1,\ldots,S_N$ 的长度：字符取自 $n$ 个字母，$|S_i|\le i$，并且前面的串都不是后面的串的子序列。

可以把它看成不许分叉的 TREE：带标号的树退化成了字符串。$n$ 个字母的全部有限串在子序列序下的最大序型是 $\omega^{\omega^{n-1}}$，由此得到 $f_{\omega^\omega}$ 一级的增长。

Friedman 论文里的 $F(n)$ 把长度限制放宽为 $|S_i|\le i+1$，两者满足 $\mathrm{STR}(n)\le F(n)<\mathrm{STR}(n+1)$。`,
        links: [['Friedman，Long Finite Sequences', LONGSEQ],
            ['MathOverflow 上的定义与小值', 'https://mathoverflow.net/questions/285755/growth-rate-of-longest-sequence-of-strings-where-no-string-is-a-subsequence-of-a'],
            ['Schmitz、Schnoebelen 的上界', 'https://arxiv.org/abs/1103.4399']]
    });
    A('omega-tower', 1.9, 'up', 4, 'ordinal', R`$\omega^{\omega^\omega}$`, {
        old: [53, 54, 55, 56], title: R`$\omega^{\omega^\omega}$ 与更高的 $\omega$ 塔`,
        reps: [['PrSS', R`$(0,1,2,3)$`]],
        body: R`指数位置上也可以放 $\omega$ 的幂。基本列只展开最上面一层：$(\omega^{\omega^\omega})[n]=\omega^{\omega^n}$。

塔可以叠任意有限层。所有有限高度的 $\omega$ 塔的上确界就是 [$\varepsilon_0$](#epsilon0)，它的基本列正是这些塔：$\varepsilon_0[n]$ 是 $n$ 层高的 $\omega$ 塔。`
    });

    // ---------- ε₀ ----------
    A('epsilon0', 2, 'up', 0, 'ordinal', R`$\PTO(\mathrm{PA})$`, {
        sub: R`$\varepsilon_0$`, old: [57, 58, 59],
        title: R`$\varepsilon_0$：$\alpha\mapsto\omega^\alpha$ 的第一个不动点`,
        reps: [
            ['定义', R`$\sup\{\omega,\ \omega^\omega,\ \omega^{\omega^\omega},\ldots\}$`],
            ['Veblen', R`$\varphi(1,0)$`],
            ['BMS', R`$(0,0)(1,1)$`],
            ['证明论', R`$\PTO(\mathrm{PA})=\PTO(\mathrm{ACA}_0)$`]
        ],
        body: R`大数阶梯上的第一个大节点。它满足 $\omega^{\varepsilon_0}=\varepsilon_0$。后面的词条常直接标出序数 $\alpha$，用它指明快速增长层级 $f_\alpha$ 的下标。要比较具体函数值，还需要选定基本列与迭代约定。

很多看起来毫不相干的构造都汇集在这一层：

- [Goodstein 序列](#goodstein)的长度；
- [Kirby–Paris 九头蛇](#hydra)的步数；
- [伪燃烧数](#fusible)的间隙；
- [PrSS](#prss) 能表示的全部序数；
- 皮亚诺算术 PA 的证明论序数。

例如，每个固定的 Goodstein 序列都在有限步后结束，而所有初值统一终止的命题超出了 PA 的证明能力。

BMS 用有限自然数矩阵表示序数。本图在从这里到 [BMS 极限](#bms-limit) 的区间给出了许多具体矩阵。Veblen 函数从 $\varphi(0,\alpha)=\omega^\alpha$ 开始，下一层枚举上一层的不动点。因此 $\varphi(1,0)$ 就是 $\omega^\alpha=\alpha$ 的最小解。后面的词条沿用这个记法，一直到 [LVO](#lvo)。`,
        code: ['prss-hh'],
        links: [['ε₀', FANDOM + '%CE%95%E2%82%80'], ['Bashicu matrix system', FANDOM + 'Bashicu_matrix_system'], ['Veblen function', FANDOM + 'Veblen_function']]
    });
    A('prss', 2, 'up', 2, 'notation', 'PrSS', {
        old: [62], title: 'PrSS：原始序列系统',
        reps: [['极限', R`$\varepsilon_0$`], ['相当于', '一行的 BMS']],
        body: R`用有限的自然数序列表示 $\varepsilon_0$ 以下的序数，是 BMS 和 Y 序列这一族记号的起点。

- 空序列是 $0$。序列以 $0$ 开头，相邻两项最多上升 1。
- 末项是 $0$ 时表示后继序数，减 1 就是删掉末尾的 $0$。
- 末项 $k>0$ 时，往左找最近的 $k-1$。取 $[n]$ 时删掉末项，把从这个 $k-1$ 到原末项之前的一段替换为 $n$ 份，左边的前缀原样保留。

| 序列 | 序数 |
| $(0)$ | $1$ |
| $(0,1)$ | $\omega$ |
| $(0,1,0,1)$ | $\omega\cdot2$ |
| $(0,1,1)$ | $\omega^2$ |
| $(0,1,2)$ | $\omega^\omega$ |
| $(0,1,2,3)$ | $\omega^{\omega^\omega}$ |
| $(0,1,2,\ldots,n)$ | $\varepsilon_0[n]$ |

例如 $(0,1,2,3,2)[3]=(0,1,2,3,1,2,3,1,2,3)$。

直观上，把 $\omega$ 的指数塔画成一棵树，序列里的每个数就是相应节点的深度。`,
        code: ['prss'], links: [['Primitive sequence number', FANDOM + 'Primitive_sequence_number'], ['在 NER 里展开', NER]]
    });
    A('goodstein', 2, 'down', 2, 'func', 'Goodstein 序列', {
        old: [60], reps: [['增长', R`$f_{\varepsilon_0}$`]],
        facts: [['proved', R`每个 Goodstein 序列都会到 0，但 PA 证明不了这一点（Kirby–Paris，1982）`]],
        body: R`把 $n$ 写成遗传 2 进制（指数也写成 2 进制），把所有的 2 换成 3 再减 1；然后把 3 换成 4 再减 1；如此继续。数会先涨得飞快，最后却一定回到 0。

把 $n$ 的遗传 2 进制中的底数 2 全换成 $\omega$，得到一个小于 $\varepsilon_0$ 的序数 $\alpha$。换底保留这项序数赋值，随后的“减 1”使它严格下降。以这个序数为 Hardy 层级的下标，序列的长度就是 $H_\alpha(3)-3$。例如 $4=2^2$ 对应 $\omega^\omega$：

$$\operatorname{Goodstein}(4)=H_{\omega^\omega}(3)-3=f_3(3)-3=3\cdot2^{402653211}-3$$`,
        code: ['goodstein'], links: [['Goodstein sequence', FANDOM + 'Goodstein_sequence']]
    });
    A('hydra', 2.014, 'down', 2, 'func', '九头蛇游戏', {
        old: [63], title: 'Kirby–Paris 九头蛇游戏',
        reps: [['增长', R`$f_{\varepsilon_0}$`]],
        facts: [['proved', R`无论怎么砍，九头蛇都会死；PA 证明不了“每个可计算的策略都能赢”`]],
        body: R`九头蛇是一棵有限的有根树，叶子是头。第 $n$ 步砍掉一个头：如果它直接长在根上，什么也不会长出来；否则退到它的祖父节点，把父节点连同剩下的子树再复制 $n$ 份接上去。

树会越砍越大，但总会被砍完。给每个节点赋一个序数：叶子是 $0$，子节点的序数为 $\alpha_1\ge\cdots\ge\alpha_r$ 的节点是 $\omega^{\alpha_1}+\cdots+\omega^{\alpha_r}$。每砍一刀，根上的序数都严格下降，而它始终小于 $\varepsilon_0$。

“第 $n$ 步复制 $n$ 份”和 Hardy 层级的递推几乎一样，PrSS 的数字也正好对应节点的层数。`,
        links: [['Kirby、Paris 原论文', 'https://doi.org/10.1112/blms/14.4.285']]
    });
    A('fusible', 2.028, 'down', 3, 'func', '燃烧数与伪燃烧数', {
        old: [61], search: 'fusible tame meek ENX 间隙', title: '燃烧数与伪燃烧数的间隙',
        facts: [
            ['lean', R`全体燃烧数中，记 $g(x)$ 为从 $x$ 到右侧第一个燃烧数的距离。$g(11/4)=2^{-48804}$，$g(3)=2^{-D}$，其中 $D>2\up^{9}16$。`],
            ['proved', R`只取伪燃烧数时，间隙为 $f(1)=2^{-3}$、$f(2)=2^{-10}$、$f(3)=2^{-1541023937}$。`]
        ],
        body: R`从 0 出发，若 $|a-b|<1$，就能把已有的两个数合成 $(a+b+1)/2$。想象一根烧完需一小时的绳子，在时刻 $a,b$ 分别点燃两端，合成的数就是两火相遇的时刻。所有能这样得到的数按大小排成序型为 [$\varepsilon_0$](#epsilon0) 的良序。

## 全体燃烧数

Alon Amit 给出了按二进制位判断成员资格的多项式时间算法，并证明了 Erickson、Nivasch、Xu 的猜想 7.1，即每个燃烧数都是 meek。对每个整数 $n\ge3$，从 $n$ 起的最大间隙就是第一道间隙。采用这三位作者的基本列，有

$$F_{\varepsilon_0}(n-2)<1/g(n)<F_{\varepsilon_0}(n-1).$$

## 一行递归得到的子集

伪燃烧数（tame fusible numbers）也有序型 $\varepsilon_0$。下方程序用有理数计算这个子集的间隙

$$f(x)=\begin{cases}-x,&x<0\\[2pt]\dfrac{f(x-f(x-1))}{2},&x\ge0.\end{cases}$$

同样从 3 出发，加入更多燃烧数后，右侧最近的一点就近得多。这也解释了为什么不能把程序算出的 $f(3)$ 当成 $g(3)$。`,
        code: ['fusible'],
        links: [['ENX 的原论文', 'https://arxiv.org/abs/2003.14342'], ['Amit，On Fusible Numbers', 'https://hexagonmath.org/2612.02813v2'],
            ['间隙与成员判定的 Lean 定理', 'https://github.com/alonamit1729/fusible-numbers/blob/main/docs/theorems.md'],
            ['11/4 和 3 的间隙', 'https://github.com/lpha-z/lean-fusible-numbers/blob/main/FusibleNumber/Examples.lean']]
    });

    A('epsilon1', 2.07, 'up', 4, 'ordinal', R`$\varepsilon_1$`, {
        old: [64, 65, 66, 67, 68], reps: [['Veblen', R`$\varphi(1,1)$`], ['BMS', R`$(0,0)(1,1)(1,1)$`]],
        body: R`$\omega^\alpha=\alpha$ 的第二个解。从 $\varepsilon_0+1$ 出发，反复取以当前值为指数的 $\omega$ 的幂，所得数列的上确界就是 $\varepsilon_1$。

它比 $\varepsilon_0^{\varepsilon_0}$、$\varepsilon_0^{\varepsilon_0^{\varepsilon_0}}$ 这些都大：对 $\varepsilon_0$ 做任意有限次加、乘、乘方，都到不了 $\varepsilon_1$。`
    });
    A('epsilon-omega', 2.13, 'up', 4, 'ordinal', R`$\varepsilon_\omega$`, {
        old: [69, 70], reps: [['Veblen', R`$\varphi(1,\omega)$`], ['BMS', R`$(0,0)(1,1)(2,0)$`]],
        body: R`$\varepsilon_0,\varepsilon_1,\varepsilon_2,\ldots$ 的上确界。$\varepsilon$ 的下标可以是任意序数，$\varepsilon_\alpha$ 依次枚举 $\omega^x=x$ 的全部解。`
    });
    A('epsilon-epsilon0', 2.17, 'up', 4, 'ordinal', R`$\varepsilon_{\varepsilon_0}$`, {
        old: [71, 72, 73], reps: [['BMS', R`$(0,0)(1,1)(2,0)(3,1)$`]],
        body: R`下标本身也可以是 $\varepsilon$ 数。继续嵌套：$\varepsilon_{\varepsilon_{\varepsilon_0}}$ 是 $(0,0)(1,1)(2,0)(3,1)(4,0)(5,1)$，每多一层就多一对列。这条嵌套链的极限是 [$\zeta_0$](#zeta0)。`
    });
    A('zeta0', 2.23, 'up', 3, 'ordinal', R`$\zeta_0$`, {
        old: [74, 75, 76, 77, 78, 79, 80], title: R`$\zeta_0$：$\alpha\mapsto\varepsilon_\alpha$ 的第一个不动点`,
        reps: [['Veblen', R`$\varphi(2,0)$`], ['BMS', R`$(0,0)(1,1)(2,1)$`]],
        body: R`$\varepsilon_{\varepsilon_{\varepsilon_{\cdots}}}$ 的极限，满足 $\varepsilon_{\zeta_0}=\zeta_0$。

二元 Veblen 函数把“取不动点”这个动作编了号：$\varphi(0,\alpha)=\omega^\alpha$，$\varphi(\beta+1,\cdot)$ 枚举 $\varphi(\beta,\cdot)$ 的不动点。于是 $\varphi(1,\alpha)=\varepsilon_\alpha$，$\varphi(2,\alpha)=\zeta_\alpha$，$\varphi(3,0)=\eta_0$，后者的 BMS 是 $(0,0)(1,1)(2,1)(2,1)$。`,
        links: [['Veblen function', FANDOM + 'Veblen_function']]
    });
    A('phi-omega', 2.37, 'up', 3, 'ordinal', R`$\varphi(\omega,0)$`, {
        old: [81], reps: [['BMS', R`$(0,0)(1,1)(2,1)(3,0)$`]],
        body: R`$\varphi(1,0),\varphi(2,0),\varphi(3,0),\ldots$ 的上确界。第一个参数是极限序数时，$\varphi(\lambda,\cdot)$ 枚举前面所有 $\varphi(\beta,\cdot)$ 的公共不动点。

让第一个参数继续增大，直到它追上函数值本身，就到了 [$\Gamma_0$](#gamma0)。`
    });
    A('gamma0', 2.5, 'up', 1, 'ordinal', R`$\PTO(\mathrm{ATR}_0)$`, {
        sub: R`$\Gamma_0$`, old: [82, 83], title: R`$\Gamma_0$：Feferman–Schütte 序数`,
        reps: [['Veblen', R`$\varphi(1,0,0)$`], ['BMS', R`$(0,0)(1,1)(2,1)(3,1)$`], ['证明论', R`$\PTO(\mathrm{ATR}_0)$`]],
        body: R`$\Gamma_0$ 是 $\alpha\mapsto\varphi(\alpha,0)$ 的第一个不动点。从 1 开始反复应用这个函数，所得数列的上确界就是 $\Gamma_0$。二元 Veblen 函数到此用完，需要第三个参数。

它通常被看作“直谓”数学的界限，也是二阶算术子系统 $\mathrm{ATR}_0$ 的证明论序数。

下一个这样的点是 $\Gamma_1=\varphi(1,0,1)$，BMS 为 $(0,0)(1,1)(2,1)(3,1)(1,1)(2,1)(3,1)$。`,
        links: [['Bufetov、Nivasch、Pakhomov 对 Veblen 记号的整理', 'https://arxiv.org/abs/2205.11017']]
    });
    A('ackermann-ordinal', 2.58, 'up', 3, 'ordinal', R`$\varphi(1,0,0,0)$`, {
        old: [84], title: R`$\varphi(1,0,0,0)$：Ackermann 序数`,
        reps: [['BMS', R`$(0,0)(1,1)(2,1)(3,1)(3,1)$`]],
        body: R`三元 Veblen 函数用完之后的第一个点。每多一个参数位置，就把“取公共不动点”再抬高一层。参数个数取遍所有有限值，极限是 [SVO](#svo)。`
    });
    A('svo', 2.65, 'up', 2, 'ordinal', 'SVO', {
        old: [85], title: 'SVO：小 Veblen 序数',
        reps: [['坍缩', R`$\vartheta(\Omega^\omega)=\psi_0(\Omega^{\Omega^\omega})$`], ['BMS', R`$(0,0)(1,1)(2,1)(3,1)(4,0)$`]],
        body: R`从 $0$ 出发，用加法和任意有限元的 Veblen 函数都到不了的最小序数。上表的 $\Omega$ 表示不可数界，$\vartheta$ 和 $\psi_0$ 是两种序数坍缩函数，它们把含有不可数界的表达式送回可数序数。

单色树的 [$\operatorname{tree}(n)$](#tree-weak) 就在这一层。`,
        links: [['Small Veblen ordinal', FANDOM + 'Small_Veblen_ordinal'], ['Ordinal collapsing function', FANDOM + 'Ordinal_collapsing_function']]
    });
    A('tree-weak', 2.65, 'down', 3, 'func', R`$\operatorname{tree}(n)$`, {
        old: [86], aliases: ['tree(3)'], search: '弱树 单色树 844424930131960', title: R`弱树函数 $\operatorname{tree}(n)$`,
        reps: [['增长层级的 BMS', R`$(0,0)(1,1)(2,1)(3,1)(4,0)$`],
            ['同一层级的坍缩表示', R`$\mathrm{SVO}=\vartheta(\Omega^\omega)$`]],
        facts: [['lean', R`$\operatorname{tree}(3)=3\cdot 2^{48}-8=844\,424\,930\,131\,960$。`]],
        body: R`用不带标号的有限有根树。第 $i$ 棵树最多有 $n+i$ 个顶点（$i$ 从 1 开始），前面的树都不能嵌入后面的树。$\operatorname{tree}(n)$ 是这种序列的最大长度。

嵌入须保持最近公共祖先，允许源树的根落在目标树的非根顶点。取 $n=3$ 时，头三棵树的顶点上限为 4、5、6。Giroux 给出了下界，Dstty 的修订证明得到同样的上界，其中有限计算使用 Lean 的 native_decide。换成三种标号、顶点上限从 1 开始，就得到大得多的 [$\TREE(3)$](#tree3)。

Kruskal 树定理和有限分叉性保证最大长度存在。在上述嵌入下，树的最大序型是小 Veblen 序数 SVO。表中的矩阵就是这个序数的两行 BMS 表示。允许标号数随输入增长得到另一函数 [$\TREE(n)$](#tree-n)。`,
        links: [['Giroux 的下界', 'https://arxiv.org/abs/2601.19658'], ['精确值及核验范围', 'https://github.com/Dstty/weak-tree3'], ['无序有根树的最大序型', TREE_TYPES], ['两行 BMS 与坍缩函数对照表', PSS], ['HypCos 对两种树函数的分析', HYPCOS]]
    });
    A('tree3', 2.664, 'down', 1, 'number', R`$\TREE(3)$`, {
        old: [87], pos: 'guess', aliases: ['TREE(3)'], search: '三标号 末20位', reps: [['图上量级', '位于 SVO 右侧，介于弱树函数与 TREE(n) 的层级标记之间']],
        facts: [['proved', R`$\TREE(1)=1$，$\TREE(2)=3$，$\TREE(3)$ 有限（Kruskal 树定理）。`],
            ['lean', R`$\TREE(3)$ 的末 20 位为 **94460301413731794943**，完整数值仍未知。`]],
        body: R`考虑顶点带标号 $\{1,2,3\}$ 的有根树，兄弟节点不分先后。$\TREE(3)$ 是满足下面两个条件的序列 $T_1,\ldots,T_m$ 的最大长度：

- $T_i$ 最多有 $i$ 个顶点；
- 对任意 $i<j$，$T_i$ 不能保标号、保最近公共祖先地嵌入 $T_j$。

它一定有限。每个位置上可选的树只有有限多棵，所以所有合格的前缀构成一棵有限分叉的树。如果合格序列可以任意长，König 引理就给出一条无限的序列，这与 Kruskal 树定理矛盾。下面的穷举程序因此一定会停，只是现实里不可能跑完。

## 用单色树构造下界

记 $w(x)=\operatorname{tree}(x)$，$f(m)=w^{[m]}(7)$，方括号上标表示反复迭代。先把蓝色顶点限制在深度 2，随后改到深度 1，前一阶段的树就无法嵌入后一阶段。这让我们能用更大的顶点预算再做一次构造。形式化的下界改进了 Goucher 的五次迭代界

$f^{[5]}(8)<f^{[f(f(8))+1]}(8)<\TREE(3).$

用小写的 [$\operatorname{tree}$](#tree-weak) 表示单色树函数，HypCos 给出的具体下界是 $\TREE(3)>f_{\vartheta(\Omega^\omega+3)+\vartheta(\Omega^\omega)}(\operatorname{tree}(\operatorname{tree}(3)))$。三标号时的最大长度远超[葛立恒数](#graham)。当标号数随输入增长时，整个函数的层级及其 BMS 表示见 [$\TREE(n)$](#tree-n)。`,
        code: ['tree3'],
        links: [['迭代下界与算术上界', TREES + 'Results.md'], ['末 20 位的 Lean 证明', TREES + 'src/TREEn.lean'], ['Friedman 的原始定义', 'https://fomarchive.ugent.be/2006-March/010279.html'], ['HypCos 的分析', HYPCOS]]
    });
    A('phi-omega-at-omega', 2.7, 'up', 4, 'ordinal', R`$\varphi(\omega\mathbin{@}\omega)$`, {
        old: [88], reps: [['坍缩', R`$\vartheta(\Omega^\omega\cdot\omega)=\psi_0(\Omega^{\Omega^\omega\cdot\omega})$`], ['BMS', R`$(0,0)(1,1)(2,1)(3,1)(4,0)(3,0)$`]],
        body: R`记号 $\alpha\mathbin{@}\beta$ 表示在第 $\beta$ 个参数位置上放 $\alpha$，其余位置为 $0$。这里是在第 $\omega$ 个位置上放 $\omega$，已经超出有限元 Veblen 函数，属于超限元的扩展。

它是 [$\TREE(n)$](#tree-n) 的快速增长层级所用的序数下标。`,
        links: [['两行 BMS 与 ψ 的对照', PSS], ['有标号树函数的增长层级', HYPCOS]]
    });
    A('tree-n', 2.7, 'down', 3, 'func', R`$\TREE(n)$`, {
        old: [89], search: '标号树 TREE(n) Barstein 梅森数', title: R`有标号的树函数 $\TREE(n)$`,
        reps: [['增长层级的 BMS', R`$(0,0)(1,1)(2,1)(3,1)(4,0)(3,0)$`],
            ['同一层级的序数', R`$\vartheta(\Omega^\omega\cdot\omega)=\psi_0(\Omega^{\Omega^\omega\cdot\omega})=\varphi(\omega\mathbin{@}\omega)$`]],
        facts: [['lean', R`对所有 $n\ge3$，$\TREE(n)$ 都是能被 3 整除的合成梅森数，末 20 位相同。`]],
        body: R`让允许的标号数 $n$ 随输入增长，考察最长坏树列的长度。HypCos 用有标号树的序型分析得到 $\TREE(n)$ 的快速增长层级，其下标就是上表的序数。两行 BMS 对照表直接给出 $\psi_0(\Omega^{\Omega^\omega\cdot\omega})$ 的六列矩阵。

## 为什么能知道末尾的数字

令 $b_0=2$、$b_{j+1}=2^{b_j}$。Barstein 的研究稿把最长坏序列最后几个阶段的长度归结为一个塔高参数 $h(n)$。对 $n\ge3$ 有

$\TREE(n)=4b_{h(n)-3}-1,\qquad h(n)\ge b_{250}+3.$

塔高已经足以让这个表达式模 $10^{20}$ 的余数稳定下来。即使还不知道 $h(3)$ 的具体值，也能推出 [$\TREE(3)$](#tree3) 的末位。文稿附有 Lean 形式化，仍待独立人工复核。

[弱树函数](#tree-weak)只用一种标号，其层级矩阵止于第五列 $(4,0)$。固定输入 [$\TREE(3)$](#tree3) 时得到一个自然数，词条中另列具体的数值下界。`,
        links: [['Barstein 的论文', 'https://hexagonmath.org/2612.03285v1'], ['塔式与同余定理', TREES + 'src/TREEn.lean'], ['HypCos 的 TREE(m,n) 与 TREE(n) 分析', HYPCOS], ['BMS 与 ψ 的逐项对照', PSS],
            ['Schmidt、Van der Meeren、Weiermann 关于有标号树的最大序型', TREE_TYPES]]
    });
    A('lvo', 2.75, 'up', 2, 'ordinal', 'LVO', {
        old: [90], title: 'LVO：大 Veblen 序数',
        reps: [['坍缩', R`$\vartheta(\Omega^\Omega)=\psi_0(\Omega^{\Omega^\Omega})$`], ['BMS', R`$(0,0)(1,1)(2,1)(3,1)(4,1)$`]],
        body: R`把 Veblen 函数的参数位置推广到任意序数，只要求非零的参数有限多个。LVO 是这种超限元 Veblen 函数的闭包界：令参数的位置数追上函数值本身。

Veblen 这一路记号到这里结束。`,
        links: [['Large Veblen ordinal', FANDOM + 'Large_Veblen_ordinal']]
    });
    A('bho', 2.85, 'up', 2, 'ordinal', R`$\PTO(\mathrm{KP})$`, {
        sub: 'BHO', old: [91], title: 'BHO：Bachmann–Howard 序数',
        reps: [['Buchholz', R`$\psi_0(\Omega_2)=\psi_0(\varepsilon_{\Omega+1})$`], ['BMS', R`$(0,0)(1,1)(2,2)$`], ['证明论', R`$\PTO(\mathrm{KP})=\PTO(\mathrm{ID}_1)$`]],
        body: R`只用一个 $\Omega$ 的坍缩函数能到达的极限：把 $\Omega,\Omega^\Omega,\Omega^{\Omega^\Omega},\ldots$ 的上确界 $\varepsilon_{\Omega+1}$ 坍缩下来。

它是 Kripke–Platek 集合论 KP 的证明论序数。要继续往上，需要第二个、第三个不可数基数 $\Omega_2,\Omega_3,\ldots$，这就是 Buchholz 的 $\psi$ 函数。`,
        links: [['Buchholz 1986', BUCHHOLZ]]
    });

    // ---------- BO ----------
    A('bo', 3, 'up', 0, 'ordinal', R`$\PTO(\Pi^1_1\CA)$`, {
        sub: 'BO', old: [92, 93], title: 'BO：Buchholz 序数',
        reps: [['Buchholz', R`$\psi_0(\Omega_\omega)$`], ['BMS', R`$(0,0,0)(1,1,1)$，两行 BMS 的极限`], ['证明论', R`$\PTO(\Pi^1_1\CA)$`]],
        facts: [['proved', R`$\mathrm{BO}=\psi_0(\Omega_\omega)=\PTO(\Pi^1_1\CA)$，也等于两行 BMS 的极限`]],
        body: R`在 Buchholz 记号中，$\Omega_\omega$ 是各个有限编号的不可数界 $\Omega_1,\Omega_2,\ldots$ 的上确界。把这些界分别坍缩后再取上确界，就得到 $\mathrm{BO}=\sup_{n\ge1}\psi_0(\Omega_n)$。

它是 $\Pi^1_1\CA$ 的证明论序数，也就是反推数学“五大系统”里最强的那个。

对 BMS 来说这里也是一道坎：两行的矩阵正好用到这里，$(0,0,0)(1,1,1)$ 是第一个需要第三行的矩阵。下一格全是多行 BMS。`,
        links: [['Buchholz 1986', BUCHHOLZ], ['两行 BMS 等号的 Lean 定理', ROWS]]
    });

    // ---------- 3 → 4：多行 BMS ----------
    A('scg', 3.03, 'down', 1, 'func', R`$\SCG(n)$`, {
        old: [106], pos: 'guess', title: R`次立方图数 $\SCG(n)$`,
        reps: [['社区估计的函数层级', R`$\psi_0(\Omega_\omega\cdot\omega)$ 与 $\psi_0(\Omega_\omega^\omega)$ 之间`], ['图上 BMS 下端', R`$(0,0,0)(1,1,1)$`], ['图上 BMS 上端', R`$(0,0,0)(1,1,1)(2,1,0)(3,0,0)(4,0,0)$`]],
        body: R`次立方图是每个顶点的度数都不超过 3 的有限图。考虑图的序列 $G_1,\ldots,G_N$：$G_i$ 最多有 $i+k$ 个顶点，并且前面的图都不能同胚嵌入后面的图。$\SCG(k)$ 是这种序列的最大长度。

它有限，是因为次立方图在同胚嵌入下是良拟序，这是 Robertson–Seymour 图小元定理的一个特例。

$\SCG$ 的精确增长层级尚未确定。图上的区间采用社区估计。图小元定理的证明论强度与具体函数的快速增长下标需要分别研究。

对图小元定理本身，Krombholz 和 Rathjen 给出的证明论序数严格大于 $\psi_0(\Omega_\omega)$，且不超过 $\psi_0(\Omega_\omega^{\omega^\omega})$。`,
        links: [['Krombholz、Rathjen，Upper bounds on the graph minor theorem', 'https://arxiv.org/abs/1907.00412'],
            ['Friedman，Subcubic Graph Numbers', 'https://fomarchive.ugent.be/2006-April/010305.html']]
    });
    A('tfb', 3.125, 'up', 3, 'ordinal', 'TFB', {
        old: [94], title: 'TFB：Takeuti–Feferman–Buchholz 序数',
        reps: [['Buchholz', R`$\psi_0(\varepsilon_{\Omega_\omega+1})$，也写作 $\psi_0(\Omega_{\omega+1})$`], ['BMS', R`$(0,0,0)(1,1,1)(2,1,0)(3,2,0)$`]],
        body: R`Buchholz 原版 $\psi$ 函数的极限，也是 Buchholz 九头蛇的极限。它与 BO 的关系，就像 BHO 与只用到 $\Omega$ 的那些序数的关系：在 $\Omega_\omega$ 上面再叠一座 $\varepsilon$ 塔，然后整体坍缩。`,
        links: [['BMS 分析：BO 到 EBO', 'https://wiki.googology.top/index.php/BMS%E5%88%86%E6%9E%90Part2%EF%BC%9ABO~EBO']]
    });
    A('ebo', 3.25, 'up', 2, 'ordinal', 'EBO', {
        old: [95, 96], title: 'EBO：扩展 Buchholz 序数',
        reps: [
            ['BMS 精确表示', R`$\mathrm{EBO}=\left|(0,0,0)(1,1,1)(2,1,1)(3,1,0)(2,0,0)\right|_{\mathrm{BMS}}$`]
        ],
        body: R`扩展 Buchholz 函数允许 $\Omega$ 的下标再含有 $\Omega$。EBO 是这套记号所达的可数极限，恰好等于上面五列矩阵的严格前段序型。

其中一个方向有直接的保序嵌入。先给矩阵的标准真后裔赋标签，再把每个 EBO 正规项映到标签能覆盖它的最小后裔。切口覆盖引理保证这个映射严格保序。`,
        links: [['扩展 Buchholz 函数的定义', FANDOM + 'Extended_Buchholz%27s_function'],
            ['BMS 换算表中的五列矩阵', 'https://grangology.fandom.com/wiki/Bashicu_matrix_system']]
    });
    A('sso', 3.5, 'up', 3, 'ordinal', R`$\PTO(\mathrm{KP}_\omega+\Pi_{<\omega}\text{-}\mathrm{Reflection})$`, {
        old: [97, 98], sub: 'SSO', title: 'SSO 与有限级反射', search: 'Small Stegert ordinal SSO',
        aliases: ['PTO(KP_omega+Ref)', 'KPω+Ref', 'Π<ω-Reflection'],
        reps: [['BM4 截点', R`$(0,0,0)(1,1,1)(2,2,0)$`]],
        facts: [['lean', R`这里的 SSO 恰好等于上面矩阵的严格前段序型。`]],
        body: R`这里用反射理论定义 Small Stegert ordinal（SSO）。在 $\mathrm{KP}_\omega$ 上，对每个固定的有限级 $n$ 加入允许集合参数的 $\Pi_n$ 反射公理。每份证明只能用到有限多条反射公理，所以有

$$\mathrm{SSO}=\sup_{n<\omega}\PTO(\mathrm{KP}_\omega+\Pi_n\text{-}\mathrm{Reflection}).$$

把矩阵的每一列紧凑地写成三个数字。截点 $(000)(111)(220)$ 的基本列从 $(000)(111)$ 开始，依次追加 $(211)$、$(311)$、$(411)$ 等列，所得各项在截点以下共尾。

这个对应确定了上确界。要把每一级反射单独对应到某个基本列项，还需要另外的论证。历史上 SSO 也有其他用法，比较时请核对定义。`,
        links: [['反射定义与共尾性', 'https://github.com/zball-bz/small-stegert-bms'], ['等号定理', 'https://github.com/zball-bz/small-stegert-bms/blob/main/SmallStegert.lean']]
    });
    A('lro', 3.75, 'up', 2, 'ordinal', 'LRO', {
        old: [99, 100], reps: [['BMS', R`$(0,0,0)(1,1,1)(2,2,2)$`]],
        body: R`社区里沿用的非正式名称，全称 Large Rathjen ordinal。和 SSO 一样，精确指代时请用 BMS 表达式。

这是三行矩阵里很靠后的一个节点：三行都用上了 2。`
    });
    A('tsso', 3.875, 'up', 2, 'ordinal', R`$\PTO(\Pi^1_2\CA)$`, {
        old: [101, 102], sub: 'TSSO', search: '三行 BMS trio sequence Π¹₂-CA₀ Pi12', title: 'TSSO 与三行 BMS',
        reps: [['BM4 截点', R`$(0,0,0,0)(1,1,1,1)$`]],
        facts: [['lean', R`$\mathrm{TSSO}=\PTO(\Pi^1_2\CA)$。`]],
        body: R`按 BM4 规则生成的标准矩阵中，所有至多三行的矩阵刚好填满上面这个四行种子之前的严格初段。三行是初段内矩阵的行数上限，四行是表示截点本身所需的行数。

有限行定理同时给出两个方向。$\Pi^1_2\CA$ 可证的良序都能嵌入这个初段，而其中每个矩阵的秩都严格小于该理论的证明论序数。取上确界就得到等号。允许行数继续增长，参见 [BMS 极限](#bms-limit)。`,
        links: [['三行等号与一般行数定理', ROWS], ['本原递归版本', 'https://github.com/hzyhhzy/proof-theoretic-ordinal-results/blob/main/bms-bounds/Primitive.lean']]
    });
}());
