// “读图说明”抽屉里的内容。
GOOG.guide = {
    title: '沿着证明论序数读图',
    body: String.raw`从 1 出发，沿着箭头可以依次看到日常数字、快速增长函数、序数记号和证明它们性质所需的理论。省略号之后是不可计算函数。

## 横排与竖排

顶栏的两个箭头可以切换方向。横排从左向右读，上方是理论和名称，下方是具体记号、大数和函数。竖排从上向下读，左侧是理论和名称，右侧是具体记号、大数和函数。

$\PTO(T)$ 是理论 $T$ 能证明为良序的可计算线性序的序型上确界。双色标签的蓝色上行写证明论序数，青绿色下行写序数名。点击任一行都打开同一个词条。例如 [$\PTO(Z_2)$ 与 SHO](#bms-limit) 的词条介绍了 SHO 的定义，以及 BMS 极限与二阶算术的关系。

| 理论的证明论序数 | 对应的地标 |
| $\PTO(\mathrm{PA})$ | [$\varepsilon_0$](#epsilon0) |
| $\PTO(\Pi^1_1\CA)$ | [BO](#bo)，两行 BMS 极限 |
| $\PTO(\Pi^1_1\text{-}\mathrm{TR}_0)$ | [EBO](#ebo)，五列 BM4 截点 |
| $\PTO(\Pi^1_2\CA)$ | [TSSO](#tsso)，三行 BMS 极限 |
| $\PTO(\Pi^1_3\CA)$ | [$(00000)(11111)$](#pi13-ca0)，四行 BMS 极限 |
| $\PTO(Z_2)$ | [SHO（BMS 极限）](#bms-limit) |
| $\PTO(\mathrm{KP}_\omega+\exists\omega_1)$ | [KP 加不可数序数的存在性](#kp-omega1) |
| $\PTO(Z_3)$ | [iBLP (030)](#iblp) |

从 [$Z_2$](#bms-limit) 到 [$Z_3$](#z3) 有两格，中点是 [$\mathrm{KP}_\omega+\exists\omega_1$](#kp-omega1)。第一格里有 [SRD](#srd) 和 [Y 序列](#y-limit)，第二格里有 [BTBMS](#btbms) 和 [BLBMS](#blbms)。

空心圆表示位置示意。例如 [LRPO / S🎄O](#weak-tr) 与 [SRD](#srd) 共用刻度，弱递归理论与十二项 Y 式的等号已有形式化。SRD 极限与这个序数相等的论证见研究稿，BTBMS 三列式仍是候选。

## 从有限阶算术走到大基数

[$Z_\omega$](#z-omega) 到 [ZFC](#zfc) 两格，中点是[幂集 KP](#kp-power)。前一格从 $Z$ 开始，依次展示不同长度的幂集迭代。放大后可以比较[逐级加公理](#z-rank-union)和[用一条公理量化所有有限段](#z-rank-uniform)。[ω-Free Return](#free-return-omega) 用前者作参照。后一格展示在 $Z$ 上逐步加强的[收集公理](#collection-1)。

ZFC 到 [$I_3$](#zfc-i3) 也是两格，中点是 [ZF + AD](#zf-ad)。这个地标用双人无限博弈来表述公理，与 ZFC 加上无穷多个 [Woodin 基数](#woodin) 等一致。单个 Woodin 基数在它前面。

[$q(5)$](#q5) 与 [almost 3-huge](#almost-3) 对齐，表示这个假设足以证明首行周期达到 32，并可进一步推到 256。[$q(9)$](#q9) 画在 [3-huge](#huge-3) 之后，依据是指定长度以内的见证界，位置仅作示意。[Laver Table](#laver-table) 对齐到 [ZFC + $n$-huge](#huge)，依据是首行周期无界与算术反射的等价定理。

若 [$\mathrm{LTY}_1$](#lty-1) 存在，其序型严格超过 $\PTO(\mathrm{ZFC}+I_3)$。[高阶 LTY](#lty) 标在 $I_2$ 和 $I_1$ 之间仅为猜测。[偏移拉弗扫描 OLS](#ols) 放在 $I_1$ 和 $I_0$ 之间，依据是研究稿给出的全停性上下界。

[$I_0$](#zfc-i0) 之后既有 ZFC 上的加强，也有无选择公理背景下的 [Reinhardt](#reinhardt) 和 [Super Reinhardt](#super-reinhardt)。后者要求同一个临界点在不同嵌入下的像可以任意高。大基数地标参考公理之间的蕴含、模型构造或一致性强度。相邻位置本身不给出 PTO 的严格不等式。

## 怎样比较两个词条

轴的主要地标等距排列，格内距离只为方便阅读。灰紫色区段从 [$KP_\omega+\exists\omega_1$](#kp-omega1) 附近开始，涵盖高阶算术、集合论与大基数。轴的两侧共用同一刻度。读图时可以区分四种关系。

- **同一序型**　[三阶算术](#z3) 和 iBLP (030) 的严格初段有精确等式。
- **只有界**　[DQDN](#dqdn) 的极限至少达到 $\PTO(Z_\omega)$，能否取等号仍未知。
- **最终支配**　[ω-Free Return](#free-return-omega) 最终超过每个在 Zermelo 集合论中可证全的一元程序，依据见词条中的研究稿。每个程序都有自己的起始阈值。
- **固定输入**　[$q(5)$](#q5) 和 [$\TREE(3)$](#tree3) 各指一个自然数。要比较它们的数值，需要针对这些输入的证明。

## 颜色和标记

- **蓝色**　理论和证明论序数，例如 $\PTO(\mathrm{PA})$。
- **青绿色**　序数和序数记号，例如 $\varepsilon_0$、BO、BMS 极限和 iBLP (030)。
- **橙色**　大数、函数和组合问题，例如 $\TREE(3)$ 和 Laver Table。

标签越醒目，越适合作为浏览地标。总览中相邻刻度太近时，放大后会显示更多标签。颜色与字号都不表示证明的可信程度。

实心点标出地标和已知对应。空心点和标签前带小圆圈的词条仅作位置参考，不能从图上位置推出严格的大小关系。细刻度表示附近有可放大查看的词条。

悬停、用键盘聚焦或打开下列词条时，数轴会显示对应的比较区间。色带每次只显示一条。

| 记号 | 下界 | 上界 |
| [普通 $\varepsilon_0\mathrm{MN}$](#e0mn) | [弱 $\omega$-Y](#omega-y) | [$\PTO(\mathrm{KP}_\omega+\exists\omega_1)$](#kp-omega1) |
| [BTBMS](#btbms) | [$\PTO(\mathrm{KP}_\omega+\exists\omega_1)$](#kp-omega1)（猜测） | [$\PTO(\Pi^2_1\CA)$](#pi21-ca0) |
| [BLBMS](#blbms) | [BTBMS](#btbms) | [$\PTO(\Pi^2_1\CA)$](#pi21-ca0) |

图中按候选截点把 BTBMS 画在 KP 加 $\omega_1$ 之后，这个下界尚待证明。另有独立的嵌入稿给出 $\lim(\varepsilon_0\mathrm{MN})<\lim(\mathrm{BTBMS})$。BLBMS 两侧的严格不等式都已有 Lean 形式化证明。

“Lean 形式化”表示有可查的形式化证明，具体前提和计算方式以链接中的定理为准。“已证明”表示有纸面论证。“研究稿”保留尚待复核的结果。“条件成立”会列出所需假设。位置是否确定和证明采用的方式分别标记。

## 操作

沿轴拖动平移，滚轮或双指缩放，双击放大。上方导航条可以点击或拖动。悬停在标签或圆点上，同一刻度的标签和引线会一起亮起。

横排用左右方向键平移，竖排用上下方向键。加减号缩放，0 回到总览，斜杠键搜索，Esc 关闭详情。搜索也能找到当前缩放下隐藏的词条，试试 TSSO、SHO 或 Free Return。

## 核对资料

- [有限行 BMS 与二阶算术](https://github.com/hzyhhzy/proof-theoretic-ordinal-results)
- [iBLP、普通 Y 与三阶算术的等号](https://github.com/zball-bz/IBLP-PTO-Lean)
- [Y 系列和理论间的比较](https://github.com/Phyrion1343/WO-PTO-Lean)
- [列式记号的定义、良序证明与比较](https://github.com/hzyhhzy/column-ordinal-notations-hzy)
- [有限 Laver 表与临界点](https://github.com/hzyhhzy/laver-table-results)
- [Laver 表与反射原理](https://github.com/Rogerhu12/laver-reflection)
- [Notation Explorer Rewritten 展开器](https://smilelee-lyx.github.io/ne-rewritten/)`
};
