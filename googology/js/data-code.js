// 词条引用的程序。每段代码都是理想化实现：整数与内存不设上限。
window.GOOG = window.GOOG || {};
GOOG.code = {
  "free-return-zw": {
    "title": "Free Return（原版，调用 F(n, n)）",
    "lang": "python",
    "source": `def F(n, h=4, A=[]):
    for k, B, f in A:
        for i, (r, C, _) in enumerate(B):
            if len(C) == i == f[i]:
                back = {x: j for j, x in enumerate(f) if B[j][0] < r}
                def move(x):
                    return x if x < i else back.get(x, len(B) + x)
                n = F(n, k, B + [(s, P, list(map(move, p))) for s, P, p in A])
    if h:
        for _ in range(n):
            n = F(n, h-1, A)
            A = A + [(h-1, A, range(len(A)))]
    return n + 1`
  },
  "free-return": {
    "title": "ω-Free Return（对角线，调用 F(n, n)）",
    "lang": "python",
    "source": `def F(n, h=4, A=()):
    for (k, _), B, f in A:
        for i, (r, C, _) in enumerate(B):
            if len(C) == i == f[i]:
                d = {x: j for j, x in enumerate(f) if B[j][0] < r}
                def u(x): return x if x < i else d.get(x, len(B) + x)
                n = F(n, k, B + tuple((s, P, tuple(map(u, p))) for s, P, p in A))
    for j in range(n if h else 0):
        n = F(n, h-1, A)
        A += (((h-1, j), A, range(len(A))),)
    return n + 1`
  },
  "fgh": {
    "title": "f_ω(n)：按定义递归",
    "lang": "python",
    "source": "def f(n,a):\n    if a == 0:\n        return n + 1\n    else:\n        x = n\n        for i in range(n):\n            x = f(x,a - 1)\n        return x\nn = 10\nprint(f(n, n))"
  },
  "hardy": {
    "title": "H_{ω^ω}(n)：用数组表示 ω^ω 以下的序数",
    "lang": "python",
    "source": "n = 10\n# 先应用极限步骤 (ω^ω)[n] = ω^n。\na = [n] # 数组 a 表示 ω^a[0] + ω^a[1] + ... + ω^a[-1]。\nwhile(len(a) > 0): # Hardy hierarchy on ordinals.\n    if a[-1] == 0: # a is a successor ordinal\n        a.pop() # subtract 1\n        n += 1\n    else: # a is a limit ordinal\n        v = a[-1]\n        a.pop()\n        a.extend([v-1,] * n)\nprint(n)"
  },
  "ackermann": {
    "title": "Ackermann 函数",
    "lang": "python",
    "source": "def A(m, n): # Ackermann function\n    if m == 0:\n        return n + 1\n    elif n == 0:\n        return A(m - 1, 1)\n    else:\n        return A(m - 1, A(m, n - 1))\nn = 10\nprint(A(10, 10))"
  },
  "arrows": {
    "title": "上箭头记号",
    "lang": "python",
    "source": "def arr(a, b, k): # a >= 1，b >= 0，k >= 1；均为整数。\n    if k == 1:\n        return a ** b\n    if b == 0:\n        return 1\n    return arr(a, arr(a, b - 1, k), k - 1)\n\nn = 100\nprint(arr(n, n, n))"
  },
  "graham": {
    "title": "葛立恒数",
    "lang": "python",
    "source": "def arr(a,b,k): # knuth_arrow, a ^(k) b\n    if k == 1:\n        return a**b\n    else:\n        if b == 1:\n            return a\n        else:\n            return arr(a,arr(a,b-1,k),k-1)\n\nG = 4\nfor i in range(64):\n    G = arr(3,3,G)\nprint(G)"
  },
  "ackermann3": {
    "title": "三元 Ackermann 函数",
    "lang": "python",
    "source": "def A3(a, b, c):\n    if a == 0 :\n        return c + 1\n    elif b == 0:\n        return A3(a - 1, c, c)\n    elif c == 0:\n        return A3(a, b - 1, 1)\n    else:\n        return A3(a, b - 1, A3(a, b, c - 1))\nn = 100\nprint(A3(n, n, n))"
  },
  "prss": {
    "title": "PrSS 的展开",
    "lang": "python",
    "source": "class PrSS: # Primitive sequence system, can express ordinals < ε0\n    def __init__(self, seq): # seq: integer list\n        self.s = seq\n\n    def isZero(self): # 0, is empty\n        return len(self.s) == 0\n\n    def isSuccessor(self): # successor ordinals, last element is 0\n        return self.s[-1] == 0\n\n    def sub1(self): # subtract 1 if is successor\n        assert(self.isSuccessor()) # should be a successor ordinal\n        self.s.pop()\n\n    def expand(self,n): # [n] operation on limit ordinals\n        assert(not self.isZero() and not self.isSuccessor()) # should be a limit ordinal\n        # find the last element smaller than self.s[-1]\n        root = len(self.s) - 1\n        while self.s[root] >= self.s[-1]:\n            root -= 1\n            assert(root >= 0) # always have a parent unless self.s[-1] is 0\n        # Keep the good prefix; repeat the bad part exactly n times.\n        # In particular, [0] removes the whole bad part.\n        assert n >= 0\n        copy_part = self.s[root:-1]\n        self.s = self.s[:root] + copy_part * n"
  },
  "prss-hh": {
    "title": "用 PrSS 和 Hardy 层级造 ε₀ 级大数",
    "lang": "python",
    "source": "class PrSS: # Primitive sequence system, can express ordinals < ε0\n    def __init__(self, seq): # seq: integer list\n        self.s = seq\n\n    def isZero(self): # 0, is empty\n        return len(self.s) == 0\n\n    def isSuccessor(self): # successor ordinals, last element is 0\n        return self.s[-1] == 0\n\n    def sub1(self): # subtract 1 if is successor\n        assert(self.isSuccessor()) # should be a successor ordinal\n        self.s.pop()\n\n    def expand(self,n): # [n] operation on limit ordinals\n        assert(not self.isZero() and not self.isSuccessor()) # should be a limit ordinal\n        # find the last element smaller than self.s[-1]\n        root = len(self.s) - 1\n        while self.s[root] >= self.s[-1]:\n            root -= 1\n            assert(root >= 0) # always have a parent unless self.s[-1] is 0\n        # Keep the good prefix; repeat the bad part exactly n times.\n        # In particular, [0] removes the whole bad part.\n        assert n >= 0\n        copy_part = self.s[root:-1]\n        self.s = self.s[:root] + copy_part * n\n\ndef HH(a, n) -> int: # Hardy hierarchy. HH(ω^a, n) is strictly equal to FGH(a, n)\n    if a.isZero():\n        return n\n    elif a.isSuccessor():\n        a.sub1()\n        return HH(a, n+1)\n    else:\n        a.expand(n)\n        return HH(a, n)\n\nn = 100\ninitial_ordinal=PrSS([i for i in range(n+1)]) # = ω^ω^ω...^ω = ε0[n]\nprint(HH(initial_ordinal, n)) # Notice that HH(ε0[n]) is strictly equal to FGH(ε0[n-1])"
  },
  "goodstein": {
    "title": "Goodstein 序列长度",
    "lang": "python",
    "source": "class PrSS: # Primitive sequence system, can express ordinals < ε0\n    def __init__(self, seq): # seq: integer list\n        self.s = seq\n\n    def isZero(self): # 0, is empty\n        return len(self.s) == 0\n\n    def isSuccessor(self): # successor ordinals, last element is 0\n        return self.s[-1] == 0\n\n    def sub1(self): # subtract 1 if is successor\n        assert(self.isSuccessor()) # should be a successor ordinal\n        self.s.pop()\n\n    def expand(self,n): # [n] operation on limit ordinals\n        assert(not self.isZero() and not self.isSuccessor()) # should be a limit ordinal\n        # find the last element smaller than self.s[-1]\n        root = len(self.s) - 1\n        while self.s[root] >= self.s[-1]:\n            root -= 1\n            assert(root >= 0) # always have a parent unless self.s[-1] is 0\n        # Keep the good prefix; repeat the bad part exactly n times.\n        # In particular, [0] removes the whole bad part.\n        assert n >= 0\n        copy_part = self.s[root:-1]\n        self.s = self.s[:root] + copy_part * n\n\ndef HH(a, n) -> int: # Hardy hierarchy. HH(ω^a, n) is strictly equal to FGH(a, n)\n    if a.isZero():\n        return n\n    elif a.isSuccessor():\n        a.sub1()\n        return HH(a, n+1)\n    else:\n        a.expand(n)\n        return HH(a, n)\n\nn = 100\ninitial_ordinal=PrSS([i for i in range(n+1)]) # = ω^ω^ω...^ω = ε0[n]\ng = HH(initial_ordinal, 3) - 3 # g = Goodstein(2↑↑n)\nprint(g)"
  },
  "fusible": {
    "title": "伪燃烧数",
    "lang": "python",
    "source": "from fractions import Fraction\n\n\ndef f(x):\n    x = Fraction(x)\n    if(x < 0):\n        return -x\n    else:\n        return f(x-f(x-1))/2"
  },
  "tree3": {
    "title": "三标号 TREE 的理论穷举",
    "lang": "python",
    "source": "from functools import cache\nfrom itertools import permutations, product\n\n\n# 一棵树的规范表示为：\n#     (根标号, 已排序的子树元组)\n# 对子树排序会消除兄弟节点的次序。\n\ndef valid_parent_array(parent):\n    \"\"\"判断 parent[1:] 是否描述了一棵以顶点 0 为根的树。\"\"\"\n    for start in range(1, len(parent)):\n        seen = set()\n        vertex = start\n\n        while vertex != 0:\n            if vertex in seen:\n                return False\n            seen.add(vertex)\n            vertex = parent[vertex]\n\n    return True\n\n\ndef canonical_tree(parent, labels):\n    \"\"\"丢弃顶点编号，返回无序根树的规范表示。\"\"\"\n    children = [[] for _ in parent]\n\n    for vertex in range(1, len(parent)):\n        children[parent[vertex]].append(vertex)\n\n    def build(vertex):\n        return (\n            labels[vertex],\n            tuple(sorted(build(child) for child in children[vertex])),\n        )\n\n    return build(0)\n\n\n@cache\ndef trees_of_size(number_of_labels, size):\n    \"\"\"枚举恰有 size 个顶点的全部非空无序带标号根树。\"\"\"\n    result = set()\n\n    # 顶点 0 是根；其他每个顶点都选择一个父节点。\n    for tail in product(range(size), repeat=size - 1):\n        parent = (-1,) + tail\n\n        if not valid_parent_array(parent):\n            continue\n\n        # 标号可以任意选择并重复。\n        for labels in product(range(number_of_labels), repeat=size):\n            result.add(canonical_tree(parent, labels))\n\n    return tuple(sorted(result))\n\n\n@cache\ndef embeds(source, target):\n    \"\"\"判断是否存在保标号、保下确界的同胚嵌入。\"\"\"\n    source_label, source_children = source\n    target_label, target_children = target\n\n    # dive：源树的根映射到目标树根的下方。\n    if any(embeds(source, child) for child in target_children):\n        return True\n\n    # couple：两棵树的根相配。\n    if source_label != target_label:\n        return False\n\n    if len(source_children) > len(target_children):\n        return False\n\n    # 把源分支单射地分配给目标分支。\n    return any(\n        all(\n            embeds(source_child, target_children[target_index])\n            for source_child, target_index\n            in zip(source_children, target_indices)\n        )\n        for target_indices in permutations(\n            range(len(target_children)),\n            len(source_children),\n        )\n    )\n\n\ndef TREE(number_of_labels):\n    \"\"\"逐层枚举所有坏序列并返回 TREE(number_of_labels)。\"\"\"\n    if number_of_labels < 1:\n        raise ValueError(\"number_of_labels 必须是正整数\")\n\n    # frontier 包含长度恰为 depth 的全部合法序列。\n    frontier = {()}\n    depth = 0\n\n    while frontier:\n        index = depth + 1\n\n        # 第 index 棵树可以有 1 至 index 个顶点。\n        candidates = tuple(\n            tree\n            for size in range(1, index + 1)\n            for tree in trees_of_size(number_of_labels, size)\n        )\n\n        next_frontier = set()\n\n        for sequence in frontier:\n            for candidate in candidates:\n                # 只禁止较早的树嵌入较晚的树。\n                if all(\n                    not embeds(earlier, candidate)\n                    for earlier in sequence\n                ):\n                    next_frontier.add(sequence + (candidate,))\n\n        # 长度 depth 可行，而长度 depth + 1 不可行。\n        if not next_frontier:\n            return depth\n\n        frontier = next_frontier\n        depth += 1\n\n\nassert TREE(1) == 1\nassert TREE(2) == 3\n\nprint(TREE(3))"
  },
  "srd-golf": {
    "title": "SRD 大数高尔夫（226 字符）",
    "lang": "javascript",
    "source": "for(a=[[],[0]],n=9;a[1];a.pop(),n++)for(i=n;i--&&(c=a[l=a.length-1])>\"\";p=c.at(-1),d=l-p,a.push(...a.slice(-d).map(b=>b.flatMap((x,j)=>Array(j-p?1:d+1).fill(x<p?x:x+d)))),c.pop(),c.push(...a[p].slice(c.length)));console.log(n)"
  },
  "srd-ref": {
    "title": "SRD 可读参考实现",
    "lang": "javascript",
    "source": "'use strict';\n\n// Readable reference for the golfing entry. The displayed program is a\n// standalone script, not a call to this helper. Do not run the seed-9 entry:\n// only small, explicitly bounded cases are suitable for a real JS engine.\n// Rules: see the definition linked in the SRD entry.\n// Graphs here omit the implicit empty root, as in the author implementation.\nfunction expand(graph, index) {\n    if (!Number.isSafeInteger(index) || index < 0) {\n        throw new RangeError('Expected a nonnegative safe integer');\n    }\n    const result = graph.map((column) => column.slice());\n    if (!result.length || !index || !result.at(-1).length) {\n        result.pop();\n        return result;\n    }\n    for (let reflection = 0; reflection < index; reflection += 1) {\n        const last = result.at(-1);\n        const parent = last.at(-1);\n        const span = result.length - parent;\n        const parentColumn = parent ? result[parent - 1] : [];\n        const copies = result.slice(parent).map((column) => {\n            const moved = column.map((value) => value >= parent ? value + span : value);\n            const inserted = moved.length > parent ? Array(span).fill(moved[parent]) : [];\n            return moved.slice(0, parent).concat(inserted, moved.slice(parent));\n        });\n        result[result.length - 1] = last.slice(0, -1).concat(parentColumn.slice(last.length - 1));\n        result.push(...copies);\n    }\n    result.pop();\n    return result;\n}\n\nfunction countdown(graph, initialIndex, maxSteps = 1000) {\n    let current = graph;\n    let index = initialIndex;\n    let steps = 0;\n    while (current.length) {\n        if (steps++ >= maxSteps) throw new RangeError('Small-case test budget exceeded');\n        current = expand(current, index);\n        index += 1;\n    }\n    return index;\n}\n\nmodule.exports = { expand, countdown };"
  },
  "ols": {
    "title": "Offset Laver Scan（缓存表项，Python 3.9+）",
    "lang": "python",
    "source": "from functools import cache\nfrom itertools import count\n\n\ndef OLS(n):\n    for s in count(n + 1):\n        m = 2**s\n\n        @cache\n        def star(a, b):\n            if not a or not b:\n                return b\n            return star(star(a, b - 1), (a + 1) % m)\n\n        w = [3, 3, 2**n]\n        while w[-1] and w[-1] % 2 == 0:\n            for i in range(len(w) - 1):\n                a = w[i]\n                r = star(a, a - 2)\n                w[i:] = [star(r, u) for u in w[i:]]\n            w[-1:] = w[-2], w[-1] // 2\n        if w[-1]:\n            return s\n"
  },
  "laver": {
    "title": "递归求 q(n)",
    "lang": "python",
    "source": "from itertools import count\n\ndef entry(size, row, col):\n    if row == 0 or col == 0:\n        return col\n    left = entry(size, row, col - 1)\n    return entry(size, left, (row + 1) % size)\n\ndef q(n):\n    if n == 0:\n        return 0\n    for k in count(n):\n        if entry(1 << k, 1, 1 << (n - 1)) != 0:\n            return k\n\nprint(q(int(input(\"n = \"))))"
  }
};
