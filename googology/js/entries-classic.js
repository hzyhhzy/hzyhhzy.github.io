// 词条：从 1 到 BMS 极限之前。文本标记的写法见 markup.js。
(function () {
    'use strict';
    var A = GOOG.add, R = String.raw;
    var FANDOM = 'https://googology.fandom.com/wiki/';
    var HYPCOS = 'https://googology.fandom.com/wiki/User_blog:Hyp_cos/tree_function_and_TREE%283%29';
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
        old: [6, 7], title: R`阿伏伽德罗常数：$N_A\approx6.022\times10^{23}$`,
        body: R`1 摩尔物质所含的粒子数，大约是 1 克氢里的原子数。

全世界所有计算机至今做过的运算总数在 $10^{30}$ 上下，只比它多几个数量级。`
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
        reps: [['展开', R`$10^{10^{10^{10^{10^{10^{10^{10^{10^{10}}}}}}}}}$`], ['FGH', R`$\approx f_3(10)$`]],
        body: R`从这里开始用高德纳上箭头记号。$\up$ 是乘方，$\up\up$ 是把乘方迭代（四级运算），$\up\up\up$ 是把四级运算再迭代，依此类推。

从这一级起，底数几乎不再重要，数的大小由箭头后面的数和箭头的个数决定：

$$10^9\up\up n<10\up\up(n+1)<3\up\up(n+2)<2\up\up(n+4)$$`,
        links: [['Arrow notation', FANDOM + 'Arrow_notation']]
    });
    A('pentation', 0.82, 'up', 3, 'number', R`$3\up\up\up3$`, {
        old: [14, 15, 16], title: R`$3\up\up\up3$ 与 $G_1$`,
        reps: [['FGH', R`$\approx f_4(3)$`]],
        body: R`$$3\up\up\up3=3\up\up(3\up\up3)=3\up\up7{,}625{,}597{,}484{,}987$$

这是一座七万六千亿层高的指数塔，而它只用了三个箭头。

再加一个箭头得到 $G_1=3\up\up\up\up3\approx f_5(3)$，这是[葛立恒数](#graham)的第一步。箭头的个数每加一，FGH 的下标就加一。`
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

每一步把上一步的结果当作箭头的个数。一次这样的操作相当于套一层 $f_\omega$，做 64 次也只是把 $f_\omega$ 迭代 64 次，所以葛立恒数只比 $f_\omega$ 高一层，在 $f_{\omega+1}$。

把 $G$ 看成函数再迭代 $n$ 次，得到的也只是 $f_{\omega+2}(n)$。直觉上“嵌套很多层”很厉害，在 FGH 里每多一种嵌套只让下标加 1。`,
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

187196 这个数字来自 [Friedman 的 $n(k)$](#friedman-n)：$n(4)>A^{A(187196)}(1)$。有人把 $n(4)$ 的这个下界误当成 $\TREE(3)$ 的下界，于是出现了各种带 187196 的“$\TREE(3)$ 下界”。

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
            ['proved', R`$n(1)=3$，$n(2)=11$`],
            ['proved', R`$n(3)>A_{7198}(158386)$，$n(4)>A^{A(187196)}(1)$`]
        ],
        body: R`取字母表 $\{1,\ldots,k\}$ 上的有限词 $x_1\cdots x_N$。如果不存在 $i<j\le N/2$，使得连续块 $x_i\cdots x_{2i}$ 是后面的连续块 $x_j\cdots x_{2j}$ 的子序列，就说这个词合格。$n(k)$ 是合格的词的最大长度。

Higman 引理保证不存在无限长的合格词，再加上 König 引理，最大长度就一定存在。$k=2$ 时最长的例子是 $12221111111$。

上面的下界用的是 Friedman 自己的 Ackermann 约定：$A_1(t)=2t$，$A_{r+1}(t)=A_r^{\,t}(1)$，$A(t)=A_t(t)$。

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
    A('epsilon0', 2, 'up', 0, 'ordinal', R`$\varepsilon_0$`, {
        old: [57, 58, 59], sub: R`$\PTO(\mathrm{PA})$`,
        title: R`$\varepsilon_0$：$\alpha\mapsto\omega^\alpha$ 的第一个不动点`,
        reps: [
            ['定义', R`$\sup\{\omega,\ \omega^\omega,\ \omega^{\omega^\omega},\ldots\}$`],
            ['Veblen', R`$\varphi(1,0)$`],
            ['BMS', R`$(0,0)(1,1)$`],
            ['证明论', R`$\PTO(\mathrm{PA})=\PTO(\mathrm{ACA}_0)$`]
        ],
        body: R`大数阶梯上的第一个大节点。它满足 $\omega^{\varepsilon_0}=\varepsilon_0$，所以 Hardy 层级在这里追上了 FGH。这说明从此以后，决定大小的是序数本身，而不是用哪种层级去读它。后面的词条也就直接写序数，不再写 $f_\alpha(n)$。

很多看起来毫不相干的构造都汇集在这一层：

- [Goodstein 序列](#goodstein)的长度；
- [Kirby–Paris 九头蛇](#hydra)的步数；
- [伪燃烧数](#fusible)的间隙；
- [PrSS](#prss) 能表示的全部序数；
- 皮亚诺算术 PA 的证明论序数。

最后一条是这些巧合的原因：前几条里的终止性命题都是真的，但 PA 证明不了，因为证明它们恰好需要沿 $\varepsilon_0$ 做归纳。

从这里往右，每个序数都给出 BMS 表示。BMS 用自然数矩阵表示序数，规则很短，却能一直用到[很远的地方](#bms-limit)。Veblen 函数 $\varphi$ 也从这里开始，用到 [LVO](#lvo) 为止。`,
        code: ['prss-hh'],
        links: [['ε₀', FANDOM + '%CE%95%E2%82%80'], ['Bashicu matrix system', FANDOM + 'Bashicu_matrix_system'], ['Veblen function', FANDOM + 'Veblen_function']]
    });
    A('prss', 2, 'up', 2, 'notation', 'PrSS', {
        old: [62], title: 'PrSS：原始序列系统',
        reps: [['极限', R`$\varepsilon_0$`], ['相当于', '一行的 BMS']],
        body: R`用有限的自然数序列表示 $\varepsilon_0$ 以下的序数，是 BMS 和 Y 序列这一族记号的起点。

- 空序列是 $0$。序列以 $0$ 开头，相邻两项最多上升 1。
- 末项是 $0$ 时表示后继序数，减 1 就是删掉末尾的 $0$。
- 末项 $k>0$ 时表示极限序数。展开 $[n]$：往左找到最近的比 $k$ 小的项（它一定是 $k-1$），删掉末项，再把从那一项到末尾的片段重复到一共 $n$ 份。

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

原因是：把底数全换成 $\omega$ 得到一个 $\varepsilon_0$ 以下的序数，每一步“换底”不改变它，“减 1”让它严格下降。序列的长度正好是一个 Hardy 层级的值：

$$\operatorname{Goodstein}(n)=H_\alpha(3)-3$$

其中 $\alpha$ 是把 $n$ 的遗传 2 进制里的 2 换成 $\omega$ 得到的序数。例如 $4=2^2$ 对应 $\omega^\omega$：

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
    A('fusible', 2.028, 'down', 3, 'func', '伪燃烧数', {
        old: [61], title: R`伪燃烧数：最短的 $\varepsilon_0$ 级程序`,
        reps: [['增长', R`$1/f(n)$ 在 $f_{\varepsilon_0}$`]],
        facts: [
            ['proved', R`$f(1)=2^{-3}$，$f(2)=2^{-10}$，$f(3)=2^{-1541023937}$`],
            ['est', R`$f(4)\approx10^{-10^{10^{1.05\times10^{28}}}}$，$\ 1/f(5)\approx f_\omega\!\left(10^{10^{1.05\times10^{28}}}\right)$`]
        ],
        body: R`燃烧数来自一个谜题：有若干根恰好烧一小时的绳子，能量出哪些时间？这里用的是它的一个子集，论文里叫 tame fusible numbers，序型同样是 $\varepsilon_0$。

$$f(x)=\begin{cases}-x,&x<0\\[2pt]\dfrac{f(x-f(x-1))}{2},&x\ge0\end{cases}$$

$f(x)$ 是比 $x$ 大的最小伪燃烧数到 $x$ 的距离。距离缩小得极快，它的倒数就是大数。整个定义只有一行递归，是已知最短的 $\varepsilon_0$ 级构造。程序用有理数计算，避免浮点误差改变递归路径。`,
        code: ['fusible'],
        links: [['Erickson、Nivasch、Xu，Fusible numbers and Peano Arithmetic', 'https://arxiv.org/abs/2003.14342'], ['知乎上的介绍', 'https://www.zhihu.com/question/36464952/answer/2912411355']]
    });

    // ---------- 2 → 3：Veblen 与序数坍缩 ----------
    A('epsilon1', 2.07, 'up', 4, 'ordinal', R`$\varepsilon_1$`, {
        old: [64, 65, 66, 67, 68], reps: [['Veblen', R`$\varphi(1,1)$`], ['BMS', R`$(0,0)(1,1)(1,1)$`]],
        body: R`$\omega^\alpha=\alpha$ 的第二个解。令 $a_0=\varepsilon_0+1$，$a_{n+1}=\omega^{a_n}$，则 $\varepsilon_1=\sup a_n$。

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
    A('gamma0', 2.5, 'up', 1, 'ordinal', R`$\Gamma_0$`, {
        old: [82, 83], title: R`$\Gamma_0$：Feferman–Schütte 序数`,
        reps: [['Veblen', R`$\varphi(1,0,0)$`], ['BMS', R`$(0,0)(1,1)(2,1)(3,1)$`], ['证明论', R`$\PTO(\mathrm{ATR}_0)$`]],
        body: R`$\alpha\mapsto\varphi(\alpha,0)$ 的第一个不动点：令 $\gamma_0=1$，$\gamma_{n+1}=\varphi(\gamma_n,0)$，则 $\Gamma_0=\sup\gamma_n$。二元 Veblen 函数到此用完，需要第三个参数。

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
        body: R`从 $0$ 出发，用加法和任意有限元的 Veblen 函数都到不了的最小序数。

Veblen 函数的参数越写越多，继续下去不方便，所以从这附近开始改用**序数坍缩函数**：引入一个不可数的 $\Omega$ 当脚手架，先在上面搭出很大的结构，再用 $\psi$ 或 $\vartheta$ 把它压回可数序数。

单色树的 [$\operatorname{tree}(n)$](#tree-weak) 就在这一层。`,
        links: [['Small Veblen ordinal', FANDOM + 'Small_Veblen_ordinal'], ['Ordinal collapsing function', FANDOM + 'Ordinal_collapsing_function']]
    });
    A('tree-weak', 2.65, 'down', 3, 'func', R`$\operatorname{tree}(n)$`, {
        old: [86], title: R`弱树函数 $\operatorname{tree}(n)$`,
        reps: [['增长', R`$f_{\mathrm{SVO}}$`]],
        body: R`用不带标号的有根树：第 $i$ 棵树最多有 $n+i$ 个顶点，并且前面的树都不能嵌入后面的树。$\operatorname{tree}(n)$ 是这种序列的最大长度。

Kruskal 树定理保证序列不会无限长。有限树在嵌入关系下的序型是 SVO，函数的增长也就在 $f_{\mathrm{SVO}}$。`,
        links: [['HypCos 的分析', HYPCOS]]
    });
    A('tree3', 2.664, 'down', 1, 'number', R`$\TREE(3)$`, {
        old: [87], reps: [['量级', '略高于 SVO']],
        facts: [['proved', R`$\TREE(1)=1$，$\TREE(2)=3$，$\TREE(3)$ 有限（Kruskal 树定理）`]],
        body: R`考虑顶点带标号 $\{1,2,3\}$ 的有根树，兄弟节点不分先后。$\TREE(3)$ 是满足下面两个条件的序列 $T_1,\ldots,T_m$ 的最大长度：

- $T_i$ 最多有 $i$ 个顶点；
- 对任意 $i<j$，$T_i$ 不能保标号、保最近公共祖先地嵌入 $T_j$。

它一定有限。每个位置上可选的树只有有限多棵，所以所有合格的前缀构成一棵有限分叉的树。如果合格序列可以任意长，König 引理就给出一条无限的序列，这与 Kruskal 树定理矛盾。下面的穷举程序因此一定会停，只是现实里不可能跑完。

论大小，它略高于 SVO，远在[葛立恒数](#graham)之上：葛立恒数在 $\omega+1$，中间隔着整整一格半。让标号数增长的函数 [$\TREE(n)$](#tree-n) 还要再高一点。`,
        code: ['tree3'],
        links: [['Friedman 的原始定义', 'https://fomarchive.ugent.be/2006-March/010279.html'], ['HypCos 的分析', HYPCOS]]
    });
    A('phi-omega-at-omega', 2.7, 'up', 4, 'ordinal', R`$\varphi(\omega\mathbin{@}\omega)$`, {
        old: [88], reps: [['坍缩', R`$\vartheta(\Omega^\omega\cdot\omega)=\psi_0(\Omega^{\Omega^\omega\cdot\omega})$`], ['BMS', R`$(0,0)(1,1)(2,1)(3,1)(4,0)(3,0)$`]],
        body: R`记号 $\alpha\mathbin{@}\beta$ 表示在第 $\beta$ 个参数位置上放 $\alpha$，其余位置为 $0$。这里是在第 $\omega$ 个位置上放 $\omega$，已经超出有限元 Veblen 函数，属于超限元的扩展。

它是 [$\TREE(n)$](#tree-n) 的增长层级。`
    });
    A('tree-n', 2.7, 'down', 3, 'func', R`$\TREE(n)$`, {
        old: [89], title: R`$\TREE(n)$ 函数`,
        reps: [['增长', R`$f_{\varphi(\omega\mathbin{@}\omega)}$`]],
        body: R`让允许的标号个数 $n$ 增长。每多一种标号，带标号的树在嵌入关系下的序型就上一个台阶，整条函数落在 $\varphi(\omega\mathbin{@}\omega)$。

固定的 [$\TREE(3)$](#tree3) 只用到三种标号，所以略低一些。`,
        links: [['HypCos 的分析', HYPCOS], ['Van der Meeren 的博士论文', 'https://cage.ugent.be/~jvdm/Site/Research_files/DissertationJeroenVanderMeerenPrinted.pdf']]
    });
    A('lvo', 2.75, 'up', 2, 'ordinal', 'LVO', {
        old: [90], title: 'LVO：大 Veblen 序数',
        reps: [['坍缩', R`$\vartheta(\Omega^\Omega)=\psi_0(\Omega^{\Omega^\Omega})$`], ['BMS', R`$(0,0)(1,1)(2,1)(3,1)(4,1)$`]],
        body: R`把 Veblen 函数的参数位置推广到任意序数，只要求非零的参数有限多个。LVO 是这种超限元 Veblen 函数的闭包界：令参数的位置数追上函数值本身。

Veblen 这一路记号到这里结束。`,
        links: [['Large Veblen ordinal', FANDOM + 'Large_Veblen_ordinal']]
    });
    A('bho', 2.85, 'up', 2, 'ordinal', 'BHO', {
        old: [91], title: 'BHO：Bachmann–Howard 序数',
        reps: [['Buchholz', R`$\psi_0(\Omega_2)=\psi_0(\varepsilon_{\Omega+1})$`], ['BMS', R`$(0,0)(1,1)(2,2)$`], ['证明论', R`$\PTO(\mathrm{KP})=\PTO(\mathrm{ID}_1)$`]],
        body: R`只用一个 $\Omega$ 的坍缩函数能到达的极限：把 $\Omega,\Omega^\Omega,\Omega^{\Omega^\Omega},\ldots$ 的上确界 $\varepsilon_{\Omega+1}$ 坍缩下来。

它是 Kripke–Platek 集合论 KP 的证明论序数。要继续往上，需要第二个、第三个不可数基数 $\Omega_2,\Omega_3,\ldots$，这就是 Buchholz 的 $\psi$ 函数。`,
        links: [['Buchholz 1986', BUCHHOLZ]]
    });

    // ---------- BO ----------
    A('bo', 3, 'up', 0, 'ordinal', 'BO', {
        old: [92, 93], sub: R`$\PTO(\Pi^1_1\CA)$`, title: 'BO：Buchholz 序数',
        reps: [['Buchholz', R`$\psi_0(\Omega_\omega)$`], ['BMS', R`$(0,0,0)(1,1,1)$，两行 BMS 的极限`], ['证明论', R`$\PTO(\Pi^1_1\CA)$`]],
        facts: [['proved', R`$\mathrm{BO}=\psi_0(\Omega_\omega)=\PTO(\Pi^1_1\CA)$，也等于两行 BMS 的极限`]],
        body: R`令 $\Omega_\omega=\sup\Omega_n$，则 $\mathrm{BO}=\psi_0(\Omega_\omega)=\sup\psi_0(\Omega_n)$：用掉全部有限多层 $\Omega_n$ 之后的可数极限。

它是 $\Pi^1_1\CA$ 的证明论序数，也就是反推数学“五大系统”里最强的那个。

对 BMS 来说这里也是一道坎：两行的矩阵正好用到这里，$(0,0,0)(1,1,1)$ 是第一个需要第三行的矩阵。下一格全是多行 BMS。`,
        links: [['Buchholz 1986', BUCHHOLZ]]
    });

    // ---------- 3 → 4：多行 BMS ----------
    A('scg', 3.03, 'down', 1, 'func', R`$\SCG(n)$`, {
        old: [106], pos: 'guess', title: R`次立方图数 $\SCG(n)$`,
        facts: [
            ['proved', R`图小元定理的证明论序数满足 $\psi_0(\Omega_\omega)<\alpha_{\mathrm{GMT}}\le\psi_0(\Omega_\omega^{\omega^\omega})$（Krombholz–Rathjen）`],
            ['conj', R`社区估计 $\SCG$ 的层级在 $\psi_0(\Omega_\omega\cdot\omega)$ 与 $\psi_0(\Omega_\omega^\omega)$ 之间`]
        ],
        reps: [['BMS 下端', R`$(0,0,0)(1,1,1)$`], ['BMS 上端', R`$(0,0,0)(1,1,1)(2,1,0)(3,0,0)(4,0,0)$`]],
        body: R`次立方图是每个顶点的度数都不超过 3 的有限图。考虑图的序列 $G_1,\ldots,G_N$：$G_i$ 最多有 $i+k$ 个顶点，并且前面的图都不能同胚嵌入后面的图。$\SCG(k)$ 是这种序列的最大长度。只允许简单图时得到 $\operatorname{SSCG}(k)$，所以 $\operatorname{SSCG}(k)\le\SCG(k)$。

它有限，是因为次立方图在同胚嵌入下是良拟序，这是 Robertson–Seymour 图小元定理的一个特例。

上面的严格界说的是图小元定理本身的证明论强度，函数 $\SCG$ 的精确层级还没有定下来，所以这个词条的横坐标是估计。可以确定的是它越过了 BO：Friedman 证明 $\operatorname{SSCG}(13)$ 已经大于任何能在 $\Pi^1_1\CA$ 里用不超过 $2^{[2000]}$ 个符号证明停机的图灵机的运行时间。和它相比，$\TREE(3)$ 小到可以忽略。`,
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
        reps: [['BMS', R`$(0,0,0)(1,1,1)(2,1,1)(3,1,0)(2,0,0)$`]],
        body: R`扩展 Buchholz 函数允许 $\Omega$ 的下标是任意序数，下标里还可以再嵌套 $\Omega$：$\Omega_{\Omega_{\Omega_{\cdots}}}$。EBO 是这个函数能到达的极限。

到这里，“一层一层加不可数基数”的办法也用完了。`,
        links: [["Extended Buchholz's function", FANDOM + 'Extended_Buchholz%27s_function']]
    });
    A('sso', 3.5, 'up', 3, 'ordinal', 'SSO', {
        old: [97, 98], reps: [['BMS', R`$(0,0,0)(1,1,1)(2,2,0)$`]],
        body: R`社区里沿用的非正式名称，全称 Small Stegert ordinal。同一个缩写偶尔也指别的序数，需要精确时请直接用上面的 BMS 表达式。

从这一带开始，传统的坍缩函数要用到越来越强的大基数性质才跟得上，而 BMS 只是在第二行多写了一个 2。`
    });
    A('lro', 3.75, 'up', 2, 'ordinal', 'LRO', {
        old: [99, 100], reps: [['BMS', R`$(0,0,0)(1,1,1)(2,2,2)$`]],
        body: R`社区里沿用的非正式名称，全称 Large Rathjen ordinal。和 SSO 一样，精确指代时请用 BMS 表达式。

这是三行矩阵里很靠后的一个节点：三行都用上了 2。`
    });
    A('tsso', 3.875, 'up', 2, 'ordinal', 'TSSO', {
        old: [101, 102], search: '三行 BMS trio sequence QSSO 5SSO', title: 'TSSO：三行 BMS 的极限',
        reps: [['BMS', R`$(0,0,0,0)(1,1,1,1)$`], ['同类', 'QSSO 是四行 BMS 的极限，5SSO 是五行的，依此类推']],
        facts: [
            ['lean', R`$\PTO(\Pi^1_2\CA)\le\mathrm{TSSO}$（猜想等于）`],
            ['proved', R`$\mathrm{TSSO}\le\PTO(\Pi^1_4\CA)$`]
        ],
        body: R`每一列有三个数的 BMS 矩阵能表示的全部序数的上确界，也是第一个需要第四行的矩阵。名字来自 trio sequence system，也就是三行的 BMS。

一行 BMS 的极限是 $\varepsilon_0$，两行是 BO，都正好等于一个二阶算术子系统的证明论序数。一般的规律是：$(n+1)$ 行 BMS 的极限不小于 $\PTO(\Pi^1_n\CA)$，并且猜想两者相等。三行对应 $n=2$，所以 TSSO 应该就是 $\Pi^1_2\CA$ 的证明论序数，目前证明了“不小于”这一半。

另一个方向的已知结果是 $(n-1)$ 行 BMS 的极限不超过 $\PTO(\Pi^1_n\CA)$。取 $n=4$，就把 TSSO 夹在了 $\Pi^1_2\CA$ 与 $\Pi^1_4\CA$ 之间。全部行数合起来的情形见 [BMS 极限](#bms-limit)。`,
        links: [['有限行 BMS 与解析概括片段的上下界', 'https://github.com/hzyhhzy/proof-theoretic-ordinal-results']]
    });
}());
