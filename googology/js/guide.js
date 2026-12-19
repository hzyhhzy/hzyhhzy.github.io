// “读图说明”抽屉里的内容。
GOOG.guide = {
    title: '沿着证明论序数读图',
    body: String.raw`从 1 出发，沿轴向右拖动，可以依次看到日常数字、快速增长函数、序数记号和证明它们性质所需的理论。省略号右侧是不可计算函数。

## 上方看名称和理论，下方看记号和函数

$\PTO(T)$ 是理论 $T$ 能证明为良序的可计算线性序的序型上确界。双色标签左边是证明论序数，右边是序数名。例如在 $\PTO(Z_2)$ 这一格，点左边查看 BMS 极限与二阶算术的关系，点右边查看 [SHO](#sho) 的定义。下方放对应的具体记号、大数和函数。

| 理论的证明论序数 | 对应的地标 |
| $\PTO(\mathrm{PA})$ | [$\varepsilon_0$](#epsilon0) |
| $\PTO(\Pi^1_1\CA)$ | [BO](#bo)，两行 BMS 极限 |
| $\PTO(\Pi^1_2\CA)$ | [TSSO](#tsso)，三行 BMS 极限 |
| $\PTO(Z_2)$ | [SHO](#sho)，[BMS 极限](#bms-limit) |
| $\PTO(Z_3)$ | [iBLP (030)](#iblp) |

带有「位置示意」的标签只给出大致位置。例如 [LRPO / S🎄O](#lrpo) 和 [SRD](#srd) 与[弱递归理论](#weak-tr)共用刻度，三者的等号仍待证明。

## 从有限阶算术走到大基数

[$Z_\omega$](#z-omega) 到 [ZFC](#zfc) 两格，中点是[幂集 KP](#kp-power)。前一格从 $Z$ 开始，依次展示不同长度的幂集迭代。放大后可以比较[逐级加公理](#z-rank-union)和[用一条公理量化所有有限段](#z-rank-uniform)。下方的 [ω-Free Return](#free-return-omega) 用前者作参照。后一格展示在 $Z$ 上逐步加强的[收集公理](#collection-1)。

ZFC 到 [$I_3$](#zfc-i3) 也是两格，中点是 [Woodin 基数](#woodin)。搜索 [3-huge](#huge-3) 或 [$q(5)$](#q5) 能放大查看相邻的有限表端点。[Laver Table](#laver-table) 对齐到 [ZFC + $n$-huge](#huge)，这里对每个正整数 $n$ 各加一条存在公理。对齐的依据是首行周期无界与算术反射的等价定理。

[$I_0$](#zfc-i0) 之后既有 ZFC 上的加强，也有无选择公理背景下的 [Reinhardt](#reinhardt) 和 [Berkeley](#berkeley)。大基数地标参考公理之间的蕴含、模型构造或一致性强度。相邻位置本身不给出 PTO 的严格不等式。

## 怎样比较两个词条

轴的主要地标等距排列，格内距离只为方便阅读。灰紫色区段从 [$KP_\omega+\exists\omega_1$](#kp-omega1) 附近开始，涵盖高阶算术、集合论与大基数。上下两侧共用同一刻度。读图时可以区分四种关系。

- **同一序型**　[三阶算术](#z3) 和 iBLP (030) 的严格初段有精确等式。
- **只有界**　[DQDN](#dqdn) 的极限至少达到 $\PTO(Z_\omega)$，能否取等号仍未知。
- **最终支配**　[ω-Free Return](#free-return-omega) 最终超过每个在 Zermelo 集合论中可证全的一元程序，依据见词条中的研究稿。每个程序都有自己的起始阈值。
- **固定输入**　[$q(5)$](#q5) 和 [$\TREE(3)$](#tree3) 各指一个自然数。要比较它们的数值，需要针对这些输入的证明。

## 颜色和标记

- **蓝色**　理论和证明论序数，例如 $\PTO(\mathrm{PA})$。
- **青绿色**　序数和序数记号，例如 $\varepsilon_0$、BO、BMS 极限和 iBLP (030)。
- **橙色**　大数、函数和组合问题，例如 $\TREE(3)$ 和 Laver Table。

标签越醒目，越适合作为浏览地标。总览中相邻刻度太近时，放大后会显示更多标签。颜色与字号都不表示证明的可信程度。

实心点标出地标和已知对应。空心点和标签前带小圆圈的词条仅作位置参考，不能从左右位置推出严格的大小关系。细刻度表示附近有可放大查看的词条。

放大 [BTBMS](#btbms) 和 [BLBMS](#blbms) 所在区域，会看到两者共用的色带。两端标出已知上下界。严格号、所用的基本列和额外假设请看词条。

“Lean 形式化”表示有可查的形式化证明，具体前提和计算方式以链接中的定理为准。“已证明”表示有纸面论证。“研究稿”保留尚待复核的结果。“条件成立”会列出所需假设。位置是否确定和证明采用的方式分别标记。

## 操作

拖动平移，滚轮或双指缩放，双击放大。上方导航条可以点击或拖动。键盘左右方向键平移，加减号缩放，0 回到总览，斜杠键搜索，Esc 关闭详情。搜索也能找到当前缩放下隐藏的词条，试试 TSSO、SHO 或 Free Return。

## 核对资料

- [有限行 BMS 与二阶算术](https://github.com/hzyhhzy/proof-theoretic-ordinal-results)
- [iBLP、普通 Y 与三阶算术的等号](https://github.com/zball-bz/IBLP-PTO-Lean)
- [Y 系列和理论间的比较](https://github.com/Phyrion1343/WO-PTO-Lean)
- [列式记号的定义、良序证明与比较](https://github.com/hzyhhzy/column-ordinal-notations-hzy)
- [有限 Laver 表与临界点](https://github.com/hzyhhzy/laver-table-results)
- [Laver 表与反射原理](https://github.com/Rogerhu12/laver-reflection)
- [Notation Explorer Rewritten 展开器](https://smilelee-lyx.github.io/ne-rewritten/)`
};
