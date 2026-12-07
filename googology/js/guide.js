// “读图说明”抽屉里的内容。
GOOG.guide = {
    title: '怎么读这张图',
    body: String.raw`这是一条从 1 出发、一路向右的轴。越往右越大，但轴上摆的不全是数，所以先说清楚在比什么。

## 在比什么

- **自然数**直接比大小，比如 $q(5)<\BB(27)$。
- **增长速度**用快速增长层级（FGH）当尺子：说一个函数“在 $\alpha$”，是指它和 $f_\alpha$ 增长得差不多快。
- **序数记号**用有限的表达式表示可数序数。一个记号系统的“极限”是它能表示的全部序数的上确界。
- **证明论序数** $\PTO(T)$ 是理论 $T$ 能证明良序的可计算线性序的序型的上确界。理论越强，这个序数越大。

这四样东西通过 FGH 放到同一条轴上：一个序数 $\alpha$ 的位置，也就是函数 $f_\alpha$ 的位置。

## 横轴

$1$、$\omega$、$\varepsilon_0$、BO、BMS 极限、$\PTO(Z_3)$、$\PTO(Z_\omega)$、$\PTO(\mathrm{ZFC})$、$\PTO(\mathrm{ZFC}+I_0)$ 这九个地标等距排列，之后经过省略号进入不可计算的函数。

等距是为了看得清，不代表“差得一样多”。同一格之内，词条的先后是对的，具体离得多远只是排版。

## 上面和下面

分叉点左边，轴的上方是序数和记号，下方是函数、具体的数和理论。同一个竖直位置的东西处在同一级，比如 $\varepsilon_0$ 的正下方是 PA 的证明论序数和 Goodstein 序列。

分叉点右边，主轴上只剩理论的证明论序数，标签都在上方，下方留给三条支线。

## 分叉和支线

主轴在 $\PTO(KP_\omega+\omega_1)$ 稍左的地方分叉。到这里为止，轴上的记号都有良序证明，先后也清楚。再往右：

- **主轴**变成灰紫色，只标理论的强度；
- **前沿记号**是还在分析中的序数记号；
- **Laver 支线**是从 Laver Table 和初等嵌入里长出来的数和记号，它们大多要靠大基数公理 $I_3$；
- **其他**暂时只有一个词条。

支线上的横坐标只是示意，暗示它们可能落在主轴的哪一带，不是定论。

## 标记

- 实心圆点：位置是确定的。
- 空心圆点：位置是估计或暂定的。
- 色带：目前所知的范围，封口的一端是已经证明的界，敞开的一端还不知道。
- 细刻度：这里有词条，再放大一点就显示名字。

缩到最小时只显示主轴地标和最有名的几个数。越放大，出现的词条越多，先出现的是更知名的。

## 证明到什么程度

词条里每一条比较都标了状态：

- **Lean 形式化**：有机器检查过的证明；
- **已证明**：有论文或公开的证明；
- **条件成立**：在某个额外假设下成立，通常是 $I_3$；
- **估计**、**猜测**：有依据，但还没有证明；
- **未知**：目前没有答案。

## 操作

拖动平移，滚轮或双指缩放，双击放大。键盘：左右方向键平移，加减号缩放，0 回到总览，斜杠键搜索，Esc 关闭详情。也可以直接在上方的导航条上点或拖。

## 资料

- [column-ordinal-notations-hzy](https://github.com/hzyhhzy/column-ordinal-notations-hzy)：列式记号的定义、良序证明和比较档案，包括 DQDN、SRPD、TBMS、Y 和 iBLP。
- [proof-theoretic-ordinal-results](https://github.com/hzyhhzy/proof-theoretic-ordinal-results)：有限行 BMS 与二阶算术片段的上下界。
- [laver-table-results](https://github.com/hzyhhzy/laver-table-results)：Laver 有限表、临界点比较、不可证性和忙碌海狸机器。
- [z2_eq_bm4](https://github.com/apgoucher/z2_eq_bm4)：BMS 极限等于 $\PTO(Z_2)$ 的 Lean 证明。
- [1Y-Well-Ordering-Lean](https://github.com/Phyrion1343/1Y-Well-Ordering-Lean)：Y 序列良序的形式化。
- [Notation Explorer Rewritten](https://smilelee-lyx.github.io/ne-rewritten/)：各种记号的展开器和转换工具。`
};
