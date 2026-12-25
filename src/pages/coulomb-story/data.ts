/**
 * 《库仑定律》整关的文字与结构。
 * 文字来源：《物理学史》（第 2 版）第 3 章 3.3（书 p.91–98），
 * 按《逐页分镜与文字定稿》排。
 */

export const STEPS = ['提出问题', '做出猜想', '实施实验', '分析推导', '得出结论'] as const

export interface Person {
  id: string
  zh: string
  en: string
  life: string
  /** 人物页角标：年份 · 地方 */
  tag: string
  /** 亮起的步骤 */
  steps: string[]
  /** 贡献条目 */
  items: string[]
}

export const PEOPLE: Record<string, Person> = {
  newton: {
    id: 'newton',
    zh: '艾萨克·牛顿',
    en: 'Isaac Newton',
    life: '1642—1727',
    tag: '1687 · 英国',
    steps: ['分析推导', '得出结论'],
    items: [
      '提出万有引力定律：两物之间的引力，与距离的平方成反比',
      '证明：均匀球壳内部，各方向的引力互相抵消（球壳定理）',
    ],
  },
  aepinus: {
    id: 'aepinus',
    zh: '弗朗茨·乌尔里希·特奥多尔·爱皮努斯',
    en: 'F. U. T. Aepinus',
    life: '1724—1802 · 柏林科学院院士',
    tag: '1759 · 柏林',
    steps: ['做出猜想'],
    items: [
      '提出假设：电荷之间的斥力和吸力，随带电体之间距离的减小而增大',
      '用这个假设解释静电感应现象',
    ],
  },
  bernoulli: {
    id: 'bernoulli',
    zh: '丹尼尔·伯努利',
    en: 'Daniel Bernoulli',
    life: '1700—1782',
    tag: '1760',
    steps: ['做出猜想'],
    items: ['猜测：电力也会跟万有引力一样，服从平方反比定律'],
  },
  franklin: {
    id: 'franklin',
    zh: '本杰明·富兰克林',
    en: 'Benjamin Franklin',
    life: '1706—1790',
    tag: '1755 · 费城',
    steps: ['提出问题'],
    items: ['做了空罐实验：带电银罐里的小球，碰底取出后不带电', '把实验经过写进给兰宁的信'],
  },
  priestley: {
    id: 'priestley',
    zh: '约瑟夫·普利斯特利',
    en: 'Joseph Priestley',
    life: '1733—1804 · 化学家',
    tag: '1767 · 英国',
    steps: ['提出问题', '做出猜想', '分析推导'],
    items: [
      '重做空罐实验',
      '援引牛顿的球壳定理，推断电的吸引与万有引力服从同一定律——距离的平方反比',
      '写进 1767 年的《电学的历史和现状及其原始实验》',
    ],
  },
  robison: {
    id: 'robison',
    zh: '约翰·罗比逊',
    en: 'John Robison',
    life: '1739—1805',
    tag: '1769 · 苏格兰',
    steps: ['实施实验', '分析推导'],
    items: [
      '做转臂装置实验，测同号电荷的斥力',
      '得出公式 f ∝ 1 / r^(2+δ)，δ = 0.06（指数 2.06）',
      '认为偏差来自实验误差，结论仍取平方反比',
    ],
  },
  cavendish: {
    id: 'cavendish',
    zh: '亨利·卡文迪什',
    en: 'Henry Cavendish',
    life: '1731—1810',
    tag: '1773 · 英国',
    steps: ['实施实验', '分析推导'],
    items: ['做同心球壳实验：外壳带电，内球测不到电', '确定电力服从平方反比定律，指数偏差不超过 0.02'],
  },
  coulomb: {
    id: 'coulomb',
    zh: '夏尔-奥古斯坦·德·库仑',
    en: 'Charles-Augustin de Coulomb',
    life: '1736—1806',
    tag: '1785 / 1787 · 巴黎',
    steps: ['做出猜想', '实施实验', '分析推导', '得出结论'],
    items: ['做电扭秤实验，测同号电荷的斥力', '做电摆实验，测异号电荷的吸力', '得出库仑定律：电力与距离的平方成反比'],
  },
  poisson: {
    id: 'poisson',
    zh: '西梅翁·德尼·泊松',
    en: 'Siméon Denis Poisson',
    life: '1781—1840',
    tag: '1813 · 巴黎',
    steps: ['分析推导', '得出结论'],
    items: [
      '用数学严格证明：处于静电平衡的导体内部，任何带电粒子所受的力为零',
      '用势函数 V 解静电问题，把拉普拉斯方程推广为泊松方程',
    ],
  },
  green: {
    id: 'green',
    zh: '乔治·格林',
    en: 'George Green',
    life: '1793—1841',
    tag: '1828',
    steps: ['分析推导'],
    items: ['提出格林定理'],
  },
  gauss: {
    id: 'gauss',
    zh: '卡尔·弗里德里希·高斯',
    en: 'Carl Friedrich Gauss',
    life: '1777—1855',
    tag: '1839',
    steps: ['分析推导', '得出结论'],
    items: [
      '出版《与距离平方成反比的吸引力和推斥力的普遍理论》，阐明势理论原理，含高斯定理',
      '用库仑定律本身定义“电量”的单位',
    ],
  },
}

/** 时间轴十一站（按出场顺序） */
export const STATIONS: { year: string; name: string }[] = [
  { year: '1687', name: '牛顿' },
  { year: '1759', name: '爱皮努斯' },
  { year: '1760', name: '伯努利' },
  { year: '1755', name: '富兰克林' },
  { year: '1767', name: '普利斯特利' },
  { year: '1769', name: '罗比逊' },
  { year: '1773', name: '卡文迪什' },
  { year: '1785–1787', name: '库仑' },
  { year: '1813', name: '泊松' },
  { year: '1828', name: '格林' },
  { year: '1839', name: '高斯' },
]

/** 建楼八层（1F 在下） */
export const FLOORS: { n: number; who: string; text: string }[] = [
  { n: 1, who: '伯努利 1760', text: '电力 ? 1/r²' },
  { n: 2, who: '普利斯特利 1767', text: '电力 ∝ 1/r²（推断，未测）' },
  { n: 3, who: '罗比逊 1769', text: '斥力 ∝ 1/r²（测了，未发表）' },
  { n: 4, who: '卡文迪什 1773', text: '电力 ∝ 1/r²（≤0.02，未发表）' },
  { n: 5, who: '库仑 1785', text: '斥力 ∝ 1/r²（扭秤，发表）' },
  { n: 6, who: '库仑 1787', text: '吸力 ∝ 1/r²（电摆，发表）' },
  { n: 7, who: '库仑 1785–87', text: 'F ∝ q₁q₂（照万有引力假设，未测）' },
  { n: 8, who: '高斯 1839', text: '电量单位由库仑定律定义 → F = k · q₁q₂ / r²' },
]

/* ── 推导卡 / 旁记卡 ───────────────────── */
export interface Card {
  id: string
  kind: 'deriv' | 'note'
  title: string
  lines: string[]
  foot?: string
}

export const CARDS: Record<string, Card> = {
  D1: {
    id: 'D1',
    kind: 'deriv',
    title: '为什么是平方？',
    lines: [
      '一点向四面八方均匀发出东西，穿过半径 r 的球面，总量不变。',
      '球面面积 `S = 4πr²`；走到 2r 远，面积变成 4 倍。',
      '单位面积上分到的量 `∝ 1/S = 1/(4πr²)`——与 r² 成反比。',
    ],
    foot: '光照度、水花、热传导都是这个理（书 p.91 脚注）。',
  },
  D2: {
    id: 'D2',
    kind: 'deriv',
    title: '壳里的力，为什么抵消了？',
    lines: [
      '壳内任取一点 P，从 P 引一个很窄的“双锥”，两边在球壳上截出两块小面 `A₁`、`A₂`。',
      '同一个立体角，两块到 P 的距离是 `r₁`、`r₂`，面积比 `A₁ : A₂ = r₁² : r₂²`。',
      '力按平方反比，每块对 P 的力 `∝ A / r²`——两边正好相等，方向相反，抵消掉。',
      '绕 P 转一圈，所有方向都两两抵消：壳内合力为零。',
    ],
    foot: '牛顿在《原理》第一编第 12 章的几何证明，这是它的现代说法。',
  },
  D3: {
    id: 'D3',
    kind: 'deriv',
    title: '角度怎么成了力的刻度？',
    lines: [
      '横杆长 L 固定，两球的斥力 F 对银丝产生力矩 `M = F · L`。',
      '银丝被扭过 θ，回复力矩 `M = κ · θ`（κ 是银丝的扭转系数）。',
      '拧回原位时两力矩相等：`F · L = κ · θ`，得 `F = (κ / L) · θ`——L、κ 都不变，所以力 ∝ 扭转角。',
      '读数：距离 36 : 18 : 8.5（≈ 4 : 2 : 1），扭转角 36 : 144 : 576 = 1 : 4 : 16。距离每减半，力乘 4 → `F ∝ 1/r²`。',
    ],
    foot: 'κ 由库仑另行标定。',
  },
  D4: {
    id: 'D4',
    kind: 'deriv',
    title: '这一行公式怎么拼出来？',
    lines: [
      '`F ∝ 1/r²`：扭秤（1785）与电摆（1787）量出来的。',
      '`F ∝ q₁q₂`：库仑没测，照万有引力写下“假说的前一部分无需证明”。',
      '合起来：`F = k · q₁q₂ / r²`；k 是单位制给的常数（今天 SI 里 k = 1/(4πε₀)）。',
      '高斯 1839 反过来用库仑定律定义“电量”的单位，公式才写得完整（书 p.98）。',
    ],
  },
  B1: {
    id: 'B1',
    kind: 'note',
    title: '富兰克林：他在电学里早就出名了',
    lines: [
      '在做这只银罐之前，富兰克林在电学圈里已经很有名了。他把风筝放到雷雨天里，把天上的电引到地上，证明闪电和摩擦起电是一回事；他还发明了避雷针，琢磨出电荷不会凭空多出来、也不会凭空消失。',
      '可罐子里那颗不带电的小球，他当时没弄明白。',
    ],
  },
  B2: {
    id: 'B2',
    kind: 'note',
    title: '罗比逊：压到 1822 年的稿子',
    lines: [
      '量是量完了。罗比逊把稿子收进了抽屉，一放几十年。这中间，卡文迪什 1773 年也量完了，库仑 1785 年发了两篇论文。等到 1822 年罗比逊的论文终于印出来，库仑的工作早已得到公认。',
      '同一个答案，晚说了一步，就成了别人脚注里的一行。',
    ],
  },
  B3: {
    id: 'B3',
    kind: 'note',
    title: '卡文迪什：他为什么去做这个实验',
    lines: [
      '这得从牛顿说起。牛顿把重力、磁力、电力都当成能在一定距离上作用的“长程力”，还想找出电和磁的规律：磁力实验不够准，带电纸片的运动又太乱，都没做成。他另猜过一种“短程力”，说它管着光与物质的拉扯、物体粘在一起这一类事，也始终没找到规律。',
      '米切尔是卡文迪什的老师，也是他为数不多的朋友。米切尔研究磁，1751 年就写下：磁极之间的力按距离的平方减小；他还劝卡文迪什去量万有引力。两人有个共同的念头：把牛顿的引力从天上的星，一路推到地上的磁和电。卡文迪什的球壳实验，就是顺着这条路做的。',
    ],
  },
  B4: {
    id: 'B4',
    kind: 'note',
    title: '卡文迪什：没发表的稿子',
    lines: [
      '卡文迪什把球壳实验的结果和许多想法留在自己手里，一直没有公开发表。直到 19 世纪中叶，开尔文（W. 汤姆孙）翻到他的手稿，发现有圆盘与同半径圆球电荷的正确比值，才看出这些稿子的分量。经他催促，1879 年麦克斯韦把遗稿整理出版——离那次实验已经过去了一百多年。',
      '麦克斯韦说：这些手稿近二十捆，写得工工整整，可卡文迪什“把研究成果捂得太严实，以至于电学的历史失去了本来面目”。',
      '顺带一句：水是氢和氧合成的，是他发现的；电阻的活儿也比欧姆早了几十年；电容、介电常数、电位这些概念，他都有份。',
    ],
  },
}

/* ── 页面 ─────────────────────────────── */
export interface TableData {
  head: string[]
  rows: { label: string; cells: string[]; accent?: boolean }[]
  caption?: string
}

export interface ExpoPage {
  kind: 'expo'
  person: string
  kicker: string
  /** 这一页在量什么 / 要弄清什么 */
  question?: string
  lead?: string
  formula?: string
  body: string[]
  note?: string
  quote?: string
  quoteSource?: string
  keyPoint?: string
  closing?: string
  tools?: string[]
  floor?: number
  scene: string
  /** 若有豆包画面，优先用这个位（文件名见 media/README.md） */
  media?: string
  table?: TableData
  /** 正文后面的小标题（用于数据页） */
  tableLabel?: string
}

export type Page =
  | { kind: 'cover' }
  | { kind: 'intro' }
  | { kind: 'transition'; from: number; to: number; line?: string }
  | { kind: 'person'; person: string; station: number }
  | (ExpoPage & { station: number })
  | { kind: 'summary' }
  | { kind: 'lineup' }
  | { kind: 'match' }
  | { kind: 'sources' }

export const PAGES: Page[] = [
  { kind: 'cover' },
  { kind: 'intro' },

  /* 牛顿 */
  { kind: 'transition', from: -1, to: 0 },
  { kind: 'person', person: 'newton', station: 0 },
  {
    kind: 'expo',
    station: 0,
    person: 'newton',
    kicker: '万有引力 · 1687',
    lead: '1687 年，牛顿在《原理》里写下了万有引力的规矩：',
    formula: 'F = G · m₁·m₂ / r²',
    body: ['两样东西离得越远，互相拉的力就越小；距离翻一倍，力只剩四分之一。'],
    scene: 'newton',
    tools: ['D1'],
  },

  /* 爱皮努斯 */
  {
    kind: 'transition',
    from: 0,
    to: 1,
    line: '牛顿的力学成了样板。有人对着它起念头：电的力气，会不会也照着这个规矩来？',
  },
  { kind: 'person', person: 'aepinus', station: 1 },
  {
    kind: 'expo',
    station: 1,
    person: 'aepinus',
    kicker: '1759 · 柏林',
    question: '电荷之间的力，随距离怎么变？',
    body: [
      '1759 年，爱皮努斯在书里提出：电荷之间的斥力和吸力，随带电体之间的距离减小而增大。他用这个假设去解释静电感应现象。',
      '不过，他没有实际测量电荷之间的作用力——**这只是一个猜测**。',
    ],
    scene: 'book',
    media: 's-aepinus',
  },

  /* 伯努利 */
  { kind: 'transition', from: 1, to: 2 },
  { kind: 'person', person: 'bernoulli', station: 2 },
  {
    kind: 'expo',
    station: 2,
    person: 'bernoulli',
    kicker: '1760 · 一则猜测',
    question: '电的力，会不会跟引力同一个形状？',
    body: [
      '1760 年，D. 伯努利先猜了一句：电力会不会也跟万有引力一样，服从平方反比定律？',
      '只是猜，没有量。',
    ],
    scene: 'mould',
    floor: 1,
  },

  /* 富兰克林 */
  { kind: 'transition', from: 2, to: 3 },
  { kind: 'person', person: 'franklin', station: 3 },
  {
    kind: 'expo',
    station: 3,
    person: 'franklin',
    kicker: '空罐实验 · 1755',
    question: '带电的罐子里，有没有电？',
    lead: '碰一下罐底，再提出来——球上一点电也没有。',
    body: [
      '1755 年，富兰克林把一只带电的银罐架在绝缘支架上，用丝线吊着一个小木球，放进罐里。',
      '小木球碰到罐底，再提出来——球上一点电也没有。',
      '他自己也说不清。',
    ],
    scene: 'can',
    tools: ['B1'],
  },

  /* 普利斯特利 */
  {
    kind: 'transition',
    from: 3,
    to: 4,
    line: '富兰克林自己弄不明白，写信告诉了好朋友普利斯特利，请他一起来看看。',
  },
  { kind: 'person', person: 'priestley', station: 4 },
  {
    kind: 'expo',
    station: 4,
    person: 'priestley',
    kicker: '1767 · 推断',
    lead: '他把两件事扣在了一起：',
    quote:
      '电的吸引与万有引力服从同一定律，即与距离的平方成反比；因为很容易证明：假如地球是一个球壳，壳内的物体受到一边的吸引，决不会大于另一边的吸引。',
    quoteSource: '——《电学的历史和现状及其原始实验》1767',
    body: [],
    scene: 'priestley',
    tools: ['D2'],
    floor: 2,
  },

  /* 罗比逊 */
  { kind: 'transition', from: 4, to: 5 },
  { kind: 'person', person: 'robison', station: 5 },
  {
    kind: 'expo',
    station: 5,
    person: 'robison',
    kicker: '转臂装置 · 1769',
    question: '同号电荷的斥力，到底按 r 的几次方减小？',
    lead: '量了“数百次”，算出的指数是 2.06。',
    body: [
      '1769 年，罗比逊注意到爱皮努斯用拉丁文写的那本书，来了兴致，设计了一架转臂装置：横杆一头吊着带电小球，旁边的同号电球把它推开，杆就偏过一个角度；调节支架，让重力的力矩和电力的力矩扯平，从平衡的角度就能算出电力的大小。',
      '他量了“数百次”，结果彼此相符得“远远超过预期”。算出的公式是 `f ∝ 1/r^(2+δ)`，δ = 0.06，也就是指数 2.06。他认为这是实验误差，仍下结论：带电球的作用力正好等于球心之间距离的反平方。',
      '**局限**：实验结果只限于同号电的斥力；异号电的吸力，有说指数略小于 2、取平均才折回 2——书里说，依据不足。',
    ],
    scene: 'arm',
    tools: ['B2'],
    floor: 3,
  },

  /* 卡文迪什 */
  { kind: 'transition', from: 5, to: 6 },
  { kind: 'person', person: 'cavendish', station: 6 },
  {
    kind: 'expo',
    station: 6,
    person: 'cavendish',
    kicker: '同心球壳 · 1773',
    question: '给外壳充电，里面测得到电吗？',
    lead: '外壳带电，内球一点也没有。',
    body: [
      '两个同心的金属球壳：外球壳由两个半球拼成，里面用绝缘棒托着一只小球。给外壳带电，再打开壳，用木髓球验电器测里面的小球——没有电，电荷全跑到外表面去了。',
      '反复做，指数偏差不超过 0.02。',
    ],
    keyPoint:
      '关键：他手里有牛顿的万有引力定律。靠数学，把“直接测两球之间的力”换成“看壳里有没有电”——直接测量变间接测量，再加上示零法，判断有没有。',
    scene: 'shell',
    tools: ['B3', 'B4'],
    floor: 4,
  },

  /* 库仑 */
  { kind: 'transition', from: 6, to: 7 },
  { kind: 'person', person: 'coulomb', station: 7 },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '电扭秤 · 1785',
    question: '同号电荷的斥力 F，随距离 r 怎样变化？',
    lead: '拧回原位多少度，力就有多大。',
    body: [
      '1785 年，库仑的第一篇论文写了电扭秤：玻璃缸里垂下一根极细的银丝，丝下吊着一根横杆，杆头粘一只带电的小球。',
      '另一只同号电的小球一靠近，横杆就被推开；拧动顶上的旋钮，把横杆转回原位。',
    ],
    note: '玻璃缸直径与高各 12 英寸（30 厘米），顶上刻度环 360 格。读数用同一种单位“格”。',
    scene: 'torsion',
  },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '实验记录 · 1785',
    question: '把横杆拧回原位，要拧多少度？',
    lead: '距离减半，力大四倍。',
    table: {
      head: ['', '第 1 次', '第 2 次', '第 3 次'],
      rows: [
        { label: '距离 r（格）', cells: ['36', '18', '8.5'] },
        { label: '拧回角 θ（格）', cells: ['36', '144', '576'] },
        { label: '相对力 F', cells: ['1', '4', '16'], accent: true },
      ],
      caption: '距离 36 : 18 : 8.5 ≈ 4 : 2 : 1；拧回角 36 : 144 : 576 = 1 : 4 : 16。',
    },
    body: ['距离一次比一次近，差不多是减半再减半；要把横杆拧回原位，要拧的角度一次比一次大——正好 1 : 4 : 16。'],
    scene: 'torsion',
    tools: ['D3'],
    floor: 5,
  },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '电摆 · 1787',
    question: '吸力：扭秤用不了，换什么量？',
    lead: '吸力也落回了平方反比。',
    table: {
      head: ['', '第 1 次', '第 2 次', '第 3 次'],
      rows: [
        { label: '距离 r', cells: ['3', '6', '8'] },
        { label: '周期 T', cells: ['20', '41', '60'], accent: true },
      ],
      caption: '距离按 3 : 6 : 8 拉开，量出的周期 20 : 41 : 60，差不多就是 3 : 6 : 9。',
    },
    body: [
      '1787 年的第二篇论文里，库仑先说电扭秤的毛病：量等量异号电荷的吸引力时，两球一靠近就吸成一团，扭秤太灵敏，晃个不停，读不出稳定偏角。',
      '他改用电摆：一根丝线吊着小铜球，在固定的带电球旁摆，看它摆动的快慢。',
      '漏电让摆越摆越慢、周期偏大；修正之后，吸力也落在平方反比上。',
    ],
    scene: 'pendulum',
    floor: 6,
  },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '论文背后 · 1785–1787',
    question: '他是先看见答案，还是先量出答案？',
    lead: '库仑不是从白纸开始的。',
    body: [
      '**平方反比先在他心里，他才照着去量。** 仪器精度有限，结果偏了 0.04 个指数，他也照实发表——要是心里没先存着“平方”，他为什么不写成 `1/r^2.04`，或 `1/r^2.5`？',
      '**“斥力与距离平方成反比”是他量出来的；“力跟两个电荷量的乘积成正比”，他没测**——只写了一句“假说的前一部分无需证明”，照着万有引力补上的。',
    ],
    closing: '没有类比，不知道往哪儿量；没有测量，猜对了也不算数。',
    scene: 'paper',
    media: 's-paper',
    floor: 7,
  },

  /* 泊松 */
  { kind: 'transition', from: 7, to: 8, line: '库仑之后，人们沿着牛顿开的路继续走；接下来，数学接了手。' },
  { kind: 'person', person: 'poisson', station: 8 },
  {
    kind: 'expo',
    station: 8,
    person: 'poisson',
    kicker: '泊松 · 1813',
    question: '导体内部，带电粒子受不受力？',
    body: [
      '1813 年，泊松用数学严格证明了：处于静电平衡的导体内部，任何带电粒子所受的力都是零——不零的话，电荷还会在导体里头跑。',
      '引力与电力都守平方反比，他就照这套关系，拿一个函数 V 来解静电问题，把拉普拉斯方程推广成泊松方程。',
    ],
    scene: 'poisson',
  },

  /* 格林 */
  { kind: 'transition', from: 8, to: 9 },
  { kind: 'person', person: 'green', station: 9 },
  {
    kind: 'expo',
    station: 9,
    person: 'green',
    kicker: '格林 · 1828',
    body: ['1828 年，格林提出了格林定理。'],
    scene: 'green',
  },

  /* 高斯 */
  { kind: 'transition', from: 9, to: 10 },
  { kind: 'person', person: 'gauss', station: 10 },
  {
    kind: 'expo',
    station: 10,
    person: 'gauss',
    kicker: '高斯 · 1839',
    question: '这条定律，最后长成了什么样子？',
    body: [
      '1839 年，高斯在这本书里讲清了势理论的原理，其中有高斯定理。他还拿库仑定律本身给“电量”定单位：两个单位电荷、相距单位长度、彼此作用一单位力，就各算一单位电荷。',
    ],
    formula: 'F = k · q₁q₂ / r²',
    closing: '庞然一座楼，到这儿才封顶。',
    scene: 'gauss',
    tools: ['D4'],
    floor: 8,
  },

  /* 总束与尾声 */
  { kind: 'summary' },
  { kind: 'lineup' },
  { kind: 'match' },
  { kind: 'sources' },
]

/* ── 尾声用 ───────────────────────────── */
export const LINEUP: { id: string; name: string; years: string; line: string }[] = [
  { id: 'newton', name: '牛顿', years: '1687', line: '写下万有引力定律' },
  { id: 'aepinus', name: '爱皮努斯', years: '1759', line: '猜：电的力随距离减小而增大' },
  { id: 'bernoulli', name: '丹尼尔·伯努利', years: '1760', line: '猜：电力服从平方反比' },
  { id: 'franklin', name: '富兰克林', years: '1755', line: '做空罐实验' },
  { id: 'priestley', name: '普利斯特利', years: '1767', line: '推断电的引力与万有引力同律' },
  { id: 'robison', name: '罗比逊', years: '1769', line: '转臂装置，指数 2.06' },
  { id: 'cavendish', name: '卡文迪什', years: '1773', line: '同心球壳，偏差 ≤ 0.02' },
  { id: 'coulomb', name: '库仑', years: '1785 / 1787', line: '电扭秤、电摆；得库仑定律' },
  { id: 'poisson', name: '泊松', years: '1813', line: '导体内部受力为零；泊松方程' },
  { id: 'green', name: '格林', years: '1828', line: '格林定理' },
  { id: 'gauss', name: '高斯', years: '1839', line: '高斯定理；定义电量单位' },
]

export const MATCH_LEFT = [
  { id: 'franklin', name: '富兰克林' },
  { id: 'priestley', name: '普利斯特利' },
  { id: 'robison', name: '罗比逊' },
  { id: 'cavendish', name: '卡文迪什' },
  { id: 'coulomb', name: '库仑' },
]

export const MATCH_RIGHT = [
  { id: 'robison', text: '转臂装置：测斥力，指数偏差 0.06' },
  { id: 'franklin', text: '空罐实验：银罐里的小球碰底取出，不带电' },
  { id: 'coulomb', text: '扭秤测斥力、电摆测吸力，两篇论文发表' },
  { id: 'priestley', text: '重做空罐，援引球壳定理，推断平方反比' },
  { id: 'cavendish', text: '同心球壳实验：偏差不到 0.02' },
]
