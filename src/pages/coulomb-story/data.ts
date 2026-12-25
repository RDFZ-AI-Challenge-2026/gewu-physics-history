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
  /** 按钮上的一行小字，勾人点开（不剧透全篇） */
  hint?: string
  lines: string[]
  foot?: string
}

export const CARDS: Record<string, Card> = {
  D1: {
    id: 'D1',
    kind: 'deriv',
    title: '为什么是平方？',
    hint: '向外均匀摊开，球面按 r² 长',
    lines: [
      '设在 O 的一点向四面八方均匀发出东西，总量 `Φ` 不变。',
      '以 O 为心、半径 r 作球面：面积 `S(r) = 4πr²`。均匀摊开，每单位面积分到 `Φ / (4πr²)`。',
      '半径换成 R（例如 2r）：`S(R) = 4πR²`，是原来的 `(R/r)²` 倍；每单位面积分到的变成 `Φ / (4πR²)`。',
      '在距离 r 处放一个同样大小的小块，它截到的量 `∝ 1/r²`——距离翻倍，只剩四分之一。',
      '牛顿的万有引力、光的照度、热流都按这个“向外均匀摊开”的模型走，所以 `F ∝ 1/r²`。',
    ],
    foot: '平方来自三维空间里球面积 ∝ r²（书 p.91 脚注：光照度、水花、热传导同理）。',
  },
  D2: {
    id: 'D2',
    kind: 'deriv',
    title: '壳里的力，为什么抵消了？',
    hint: '对顶的两块小面，受力为什么相等',
    lines: [
      '均匀球壳的面密度处处相同。壳内任取一点 P。',
      '过 P 作一个很窄的对顶双锥，两侧在壳上截出两块小面 `A₁`、`A₂`。它们对 P 张的立体角相同，记作 `dΩ`。',
      '同一个立体角下，面积与距离的平方成正比：`A₁ : A₂ = r₁² : r₂²`，即 `A₁ / r₁² = A₂ / r₂² = dΩ`。',
      '把每块小面看作点“小块”。按平方反比，它对 P 的力大小 `∝ A / r²`；代入 `A ∝ r²·dΩ`，得 `∝ dΩ`——与 r 无关。',
      '两块在同一直线上、方向相反，大小又相等 ⇒ 两边抵消。',
      '对整个球壳都这样两两配对 ⇒ 壳内任一点的合力为零。',
    ],
    foot: '牛顿《原理》第一编第 12 章几何证明的现代写法；同样适用于按平方反比的电力：均匀带电球壳内部场强为零。',
  },
  D3: {
    id: 'D3',
    kind: 'deriv',
    title: '角度怎么成了力的刻度？',
    hint: '力矩一平衡，角度就能读出 F',
    lines: [
      '斥力 F 垂直作用在横杆端，到悬轴的距离为 L ⇒ 对悬轴的力矩 `M_F = F · L`。',
      '银丝被扭过 θ 角，产生回复力矩 `M_θ = κ · θ`；κ 是扭转系数，由银丝的粗细、长短、材料决定（库仑另行标定过）。',
      '拧顶钮把横杆转回原位，横杆静止 ⇒ 两力矩平衡：`F · L = κ · θ`，所以 `F = (κ / L) · θ`。L、κ 不变 ⇒ `F ∝ θ`：角度就是力的刻度。',
      '三组读数：距离 `r = 36、18、8.5` 格（≈ 4 : 2 : 1）；拧回角 `θ = 36、144、576` 格，比值 `1 : 4 : 16`。',
      'r 减半时 F 变 4 倍（`4 = 2²`）；r 减到 1/4 时 F 变 16 倍（`16 = 4²`）⇒ `F ∝ 1/r²`，指数是 2。',
    ],
    foot: 'κ 由库仑另行用扭摆标定（书 p.96–97）。',
  },
  D4: {
    id: 'D4',
    kind: 'deriv',
    title: '这一行公式怎么拼出来？',
    hint: '两块证据，拼成一行公式',
    lines: [
      '对 r 的部分：扭秤（1785）测同号斥力、电摆（1787）测异号吸力，都得 `F ∝ 1/r²`。',
      '对电荷量的部分：库仑照万有引力 `F = G·m₁m₂ / r²` 的形式类比，假定 `F ∝ q₁q₂`。他在论文里写“假说的前一部分无需证明”——这一部分没有测（书 p.97）。',
      '两部分相乘：`F ∝ q₁q₂ / r²`。写成等式补一个常数：`F = k · q₁q₂ / r²`，k 取决于单位制。',
      '高斯（1839）反过来用这条定律定“电量”的单位：两个等量电荷相距 1 单位长度、彼此作用 1 单位力，各算 1 单位电量（这样在 CGS 制里 k = 1；SI 里 `k = 1/(4πε₀) ≈ 9.0×10⁹ N·m²/C²`）。',
    ],
    foot: '书 p.98：高斯用库仑定律本身定义电量的单位。',
  },
  D5: {
    id: 'D5',
    kind: 'deriv',
    title: '电摆的周期，为什么能当尺子？',
    hint: '电摆的周期，为什么量得出吸力',
    lines: [
      '地面单摆：摆长 `L`，重力给加速度 `g = GM / R²`（M、R 为地球质量与半径）。小角度摆动周期 `T = 2π√(L/g) = 2πR√(L/GM)`，对固定的 L、M，`T ∝ R`。',
      '换成电吸力：设小球受的吸力 `F = C / r^(2+δ)`（δ 是偏离平方的指数），加速度 `a = F/m ∝ r^-(2+δ)`。同一根摆，`T = 2π√(L/a) ∝ r^(1+δ/2)`。',
      '若 δ = 0（平方反比）：`T ∝ r`——距离拉成 3 : 6 : 8，周期也该是 3 : 6 : 8。',
      '实测周期 20 : 41 : 60，化成 3 起是 3 : 6.15 : 9，略偏大。库仑查到是漏电：电荷减少 → 吸力变弱 → 周期变长；修正后与 3 : 6 : 9 基本相符。',
      '反过来读：`T ∝ r^(1+δ/2)` ⇒ `δ = 2 ( d ln T / d ln r − 1 )`。周期的对数对距离的对数画图，斜率减 1 再乘 2，就是指数偏离平方多少。',
    ],
    foot: '书 p.97：电摆原理与万有引力作用下的单摆相似；三次测量 3 : 6 : 8 → 20 : 41 : 60。',
  },
  B1: {
    id: 'B1',
    kind: 'note',
    title: '富兰克林：他在电学里早就出名了',
    hint: '放风筝引过闪电的人，被这只罐子难住了',
    lines: [
      '在做这只银罐之前，富兰克林在电学圈里已经很有名了。他把风筝放到雷雨天里，把天上的电引到地上，证明闪电和摩擦起电是一回事；他还发明了避雷针，琢磨出电荷不会凭空多出来、也不会凭空消失。',
      '可罐子里那颗不带电的小球，他当时没弄明白。',
    ],
  },
  B2: {
    id: 'B2',
    kind: 'note',
    title: '罗比逊：压到 1822 年的稿子',
    hint: '量完了没发表，稿子一压几十年',
    lines: [
      '量是量完了。罗比逊把稿子收进了抽屉，一放几十年。这中间，卡文迪什 1773 年也量完了，库仑 1785 年发了两篇论文。等到 1822 年罗比逊的论文终于印出来，库仑的工作早已得到公认。',
      '同一个答案，晚说了一步，就成了别人脚注里的一行。',
    ],
  },
  B3: {
    id: 'B3',
    kind: 'note',
    title: '卡文迪什：他为什么去做这个实验',
    hint: '从牛顿、米切尔那儿接过来的念头',
    lines: [
      '这得从牛顿说起。牛顿把重力、磁力、电力都当成能在一定距离上作用的“长程力”，还想找出电和磁的规律：磁力实验不够准，带电纸片的运动又太乱，都没做成。他另猜过一种“短程力”，说它管着光与物质的拉扯、物体粘在一起这一类事，也始终没找到规律。',
      '米切尔是卡文迪什的老师，也是他为数不多的朋友。米切尔研究磁，1751 年就写下：磁极之间的力按距离的平方减小；他还劝卡文迪什去量万有引力。两人有个共同的念头：把牛顿的引力从天上的星，一路推到地上的磁和电。卡文迪什的球壳实验，就是顺着这条路做的。',
    ],
  },
  B4: {
    id: 'B4',
    kind: 'note',
    title: '卡文迪什：没发表的稿子',
    hint: '手稿捂了一百多年，麦克斯韦替他出版',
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
  station: number
  person: string
  kicker: string
  /** 这一页在量什么 / 要弄清什么 */
  question?: string
  /** 题干前的角标，默认「要弄清」；实验页用「实验目的 / 实验现象 / 数据分析与结论」等 */
  questionLabel?: string
  lead?: string
  formula?: string
  body?: string[]
  /** 紧跟 formulaBlock 之后的正文 */
  after?: string[]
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
  /** 实验操作步骤（每步后用 **粗体** 写明这一步为了测什么） */
  steps?: string[]
  /** 实验现象 */
  phenomenon?: string
  /** 数据分析及结论（段落） */
  analysis?: string[]
  /** 小型示意图 */
  chart?: 'robison' | 'torsion'
  /** 第二张小图（放在表格/主图之后） */
  chart2?: 'exponent' | 'pendulum' | 'zero'
  /** 单独一行的公式块 */
  formulaBlock?: string
  /** 紧跟 lead 的一行小公式（导语之后、表格之前） */
  leadFormula?: string
  /** 单独一块的提醒/局限（有底色的框） */
  caveat?: string
  /** 结果方框：实验现象的关键结论（小球 → 不带电）。与 phenomenon 同时给时，phenomenon 作为观察句放进同一块 */
  verdict?: { k: string; v: string }[]
  /** 两格对比方框：两条路 / 换仪器 */
  compare?: { tag: string; text: string; pick?: boolean; mark?: string }[]
  /** 竖排流程方框：推断链 */
  chain?: { tag: string; text: string }[]
}

/** 稿纸页：字直接写在旧纸上（1759 / 1760 / 论文背后） */
export interface SheetPage {
  kind: 'sheet'
  station: number
  person: string
  kicker: string
  lead?: string
  body: string[]
  closing?: string
  note?: string
  formula?: string
  tools?: string[]
  floor?: number
  /** 豆包草稿纸/旧书画面（没有就退回暖纸卡片） */
  media?: string
  /** book = 摊开的旧书（s-aepinus）；paper = 稿纸（s-paper） */
  variant?: 'book' | 'paper'
}

export type Page =
  | { kind: 'cover' }
  | { kind: 'daily' }
  | { kind: 'intro' }
  | { kind: 'transition'; from: number; to: number; line?: string }
  | { kind: 'person'; person: string; station: number }
  | ExpoPage
  | SheetPage
  | { kind: 'summary' }
  | { kind: 'lineup' }
  | { kind: 'match' }
  | { kind: 'sources' }

export const PAGES: Page[] = [
  { kind: 'cover' },
  { kind: 'daily' },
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
    kind: 'sheet',
    station: 1,
    person: 'aepinus',
    kicker: '1759 · 柏林',
    media: 's-aepinus',
    variant: 'book',
    body: [
      '1759 年，爱皮努斯在书里提出：电荷之间的斥力和吸力，随带电体之间的距离减小而增大。',
      '他用这个假设解释静电感应。**没有实际测量过作用力——这只是一个猜测。**',
    ],
  },

  /* 伯努利 */
  { kind: 'transition', from: 1, to: 2 },
  { kind: 'person', person: 'bernoulli', station: 2 },
  {
    kind: 'sheet',
    station: 2,
    person: 'bernoulli',
    kicker: '1760',
    media: 's-paper',
    variant: 'paper',
    formula: 'F ∝ 1/r² ？',
    body: [
      '1760 年，D. 伯努利先猜了一句：电力会不会也跟万有引力一样，服从平方反比定律？',
      '只是猜，没有量。',
    ],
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
    questionLabel: '',
    question: '往带电的银罐里放一只小球，它出来时带不带电？',
    lead: '让小球碰一下罐底，再提出来看。',
    steps: [
      '带电的银罐架在绝缘支架上，丝线吊着木球——**先备好一只带电的罐和一只小球**。',
      '把木球伸进罐里，碰一下罐底——**让球和带电的罐接触**。',
      '把球提出来，看它带不带电——**看电荷有没有留在球上**。',
    ],
    verdict: [
      { k: '小球', v: '不带电' },
      { k: '罐外壁', v: '倒带电' },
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
    question: '空罐里的小球为什么没有电？',
    lead: '牛顿证明过：均匀球壳内任一点，受壳上各处的力两两抵消。',
    body: [
      '普利斯特利想：要是电荷之间的力也按距离的平方反比，带电的罐对它里面的小球，也该“抵消为零”——富兰克林看到的小球不带电，正好对上了。',
    ],
    quote:
      '电的吸引与万有引力服从同一定律，即与距离的平方成反比；因为很容易证明：假如地球是一个球壳，壳内的物体受到一边的吸引，决不会大于另一边的吸引。',
    quoteSource: '——《电学的历史和现状及其原始实验》1767',
    scene: 'priestley',
    tools: ['D2'],
    floor: 2,
  },

  /* 罗比逊（过场 → 人物 → 目的与步骤 → 现象与记录 → 数据分析 → 结论与局限） */
  {
    kind: 'transition',
    from: 4,
    to: 5,
    line: '普利斯特利把推断写进了书里，一搁十八年。头一个等不及的，是爱皮努斯那本拉丁文旧书的读者。',
  },
  { kind: 'person', person: 'robison', station: 5 },
  {
    kind: 'expo',
    station: 5,
    person: 'robison',
    kicker: '转臂装置 · 1769',
    questionLabel: '实验目的',
    question: '量同号电荷的斥力 f，随距离 r 怎么变。',
    lead: '用一根可调配重的横杆，把“力”换成“配重的位置”来读。',
    steps: [
      '给 A、B 充同号电，把 B 放到离 A 距离 r 处——**两球相斥，横杆被推开**。',
      '沿杆挪动配重，直到横杆停在某个角度——**让重力矩把电力矩平衡掉**。',
      '由配重的重量、位置和横杆角度，算出这一点的斥力 f——**重力矩 = 电力矩**。',
      '换一个 r 重做——**看 f 随 r 怎么变**；这样的测量，他做了数百次。',
    ],
    scene: 'arm',
    tools: ['B2'],
  },
  {
    kind: 'expo',
    station: 5,
    person: 'robison',
    kicker: '实验现象与记录 · 1769',
    questionLabel: '实验现象',
    question: '换不同的距离 r，横杆停在哪里？',
    phenomenon: '换一个 r，横杆就停到另一个角度。',
    lead: '把每次的 (r, f) 记下来，再拟合指数。',
    table: {
      head: ['', '拟合结果'],
      rows: [
        { label: '测量次数', cells: ['数百次'] },
        { label: '指数 n', cells: ['2.06'], accent: true },
        { label: '偏离平方 δ = n − 2', cells: ['0.06'] },
      ],
    },
    scene: 'arm',
  },
  {
    kind: 'expo',
    station: 5,
    person: 'robison',
    kicker: '数据分析 · 1769',
    questionLabel: '数据分析',
    question: '把 (r, f) 画进双对数图，指数是多少？',
    lead: '斜率 −2.06：比平方多出 0.06。',
    leadFormula: 'f = C · r⁻ⁿ    →    lg f = lg C − n · lg r',
    chart: 'robison',
    analysis: ['他把 0.06 算作实验误差，结论仍取 n = 2。'],
    scene: 'arm',
  },
  {
    kind: 'expo',
    station: 5,
    person: 'robison',
    kicker: '结论与局限 · 1769',
    questionLabel: '结论与局限',
    question: '斥力和吸力，都量准了吗？',
    lead: '同号斥力偏大 0.06；异号吸力，据说是另一个数。',
    chart2: 'exponent',
    analysis: ['异号吸力：他的装置难以胜任，也没留下明确记录；有资料说指数略小于 2。'],
    caveat:
      '**为什么站不住脚**：一高一低取平均，等于把两头的偏差一起抹掉；两个方向没有各自量准，就不能算平方反比的证明。',
    scene: 'arm',
    floor: 3,
  },

  /* 卡文迪什（过场 → 人物 → 目的与步骤 → 现象与结果 → 分析与结论） */
  { kind: 'transition', from: 5, to: 6 },
  { kind: 'person', person: 'cavendish', station: 6 },
  {
    kind: 'expo',
    station: 6,
    person: 'cavendish',
    kicker: '同心球壳 · 1773',
    questionLabel: '实验目的',
    question: '给外壳带电，看罩在里面的小球会不会带电。',
    lead: '两只金属半球拼成壳，罩住小球；带电后再打开，看内球。',
    steps: [
      '两只半球拼成一只大金属壳，里面用绝缘杆托一只小金属球——**做出一只“壳”和一个“内球”**。',
      '用导线给外壳带电，然后撤走导线——**让电荷只留在壳上**。',
      '把两个半球向两边打开——**让验电器能碰到内球**。',
      '用验电器碰一下里面的小球——**看箔片张不张开，就知道内球带不带电**。',
    ],
    scene: 'shell',
  },
  {
    kind: 'expo',
    station: 6,
    person: 'cavendish',
    kicker: '实验现象与结果 · 1773',
    questionLabel: '实验现象',
    question: '内球带没带电？',
    phenomenon: '打开外壳，用验电器碰内球，箔片不张开；反复做，结果都一样。',
    verdict: [
      { k: '内球', v: '不带电' },
      { k: '指数偏差', v: '≤ 0.02' },
    ],
    scene: 'shell',
    floor: 4,
  },
  {
    kind: 'expo',
    station: 6,
    person: 'cavendish',
    kicker: '数据分析与结论 · 1773',
    questionLabel: '数据分析与结论',
    question: '为什么“测不到电”能说明平方反比？',
    lead: '若电力不是平方反比，壳里的小球就会带电。',
    chart2: 'zero',
    closing: '实测内球总是不带电：偏差就被卡在 0.02 以内。',
    scene: 'shell',
  },
  {
    kind: 'expo',
    station: 6,
    person: 'cavendish',
    kicker: '为什么算数 · 1773',
    questionLabel: '关键',
    question: '同样的结果，为什么他算数？',
    lead: '他把“直接测两球之间的力”，换成了“看壳里有没有电”。',
    compare: [
      { tag: '路子一 · 直接量', text: '拿仪器直接量两球之间的力。' },
      {
        tag: '路子二 · 间接看',
        text: '借牛顿的万有引力定律，看带电外壳里的内球受不受力。',
        pick: true,
        mark: '卡文迪什选了这条',
      },
    ],
    keyPoint: '**关键**：示零法只分“有电”“没电”，不读具体数值——比直接读数灵敏得多。',
    scene: 'shell',
    tools: ['D2', 'B3', 'B4'],
  },

  /* 库仑 */
  { kind: 'transition', from: 6, to: 7 },
  { kind: 'person', person: 'coulomb', station: 7 },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '电扭秤 · 1785',
    questionLabel: '实验目的',
    question: '量同号电荷的斥力 F，随距离 r 怎么变。',
    lead: '用“把横杆拧回原位要拧多少度”，来量斥力的大小。',
    steps: [
      '横杆一端装带电小球 A，缸外托杆上放同号电的小球 B，让它靠近到距离 r——**让 A 受到斥力**。',
      '斥力把横杆推开一个角度——**偏得越大，斥力越大**。',
      '拧顶上的旋钮，把横杆反着拧回原位——刻度环转过多少格，记作“拧回角 θ”——**这个角度就是力的刻度**。',
      '换一个 r 重做，记下 r 和 θ——**看两者之间是什么关系**。',
    ],
    note: '刻度环 360 格，读数都用“格”；玻璃缸径、高各 30 厘米。',
    scene: 'torsion',
  },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '实验现象与记录 · 1785',
    questionLabel: '实验现象',
    question: '距离越近，横杆被推得越偏吗？',
    phenomenon: '距离越近，横杆被推得越偏；要拧回原位，拧过的角度也越大。',
    table: {
      head: ['', '第 1 次', '第 2 次', '第 3 次'],
      rows: [
        { label: '距离 r（格）', cells: ['36', '18', '8.5'] },
        { label: '拧回角 θ（格）', cells: ['36', '144', '576'] },
        { label: '相对力 F', cells: ['1', '4', '16'], accent: true },
      ],
      caption: '距离 4 : 2 : 1 → 相对力 1 : 4 : 16。',
    },
    scene: 'torsion',
  },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '数据分析与结论 · 1785',
    questionLabel: '数据分析与结论',
    question: '距离减半，力变成几倍？',
    lead: '距离减半，拧回角变成 4 倍。',
    chart: 'torsion',
    analysis: ['4 = 2²，16 = 4²——指数是 2，`F ∝ 1/r²`。'],
    scene: 'torsion',
    tools: ['D3'],
    floor: 5,
  },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '换一件仪器 · 1787',
    questionLabel: '遇到的问题',
    question: '异号电荷的吸力，为什么不接着用扭秤？',
    lead: '两球一靠近，不是被推开，是直接吸到一起。',
    compare: [
      {
        tag: '1787 · 扭秤卡住了',
        text: '量等量异号电荷的吸力时，横杆一松就晃个不停，读不出稳定的偏角。',
      },
      {
        tag: '换一件仪器',
        text: '扭秤这条路走不通。不看偏多少，看它摆多快。',
        pick: true,
        mark: '换成了电摆',
      },
    ],
    scene: 'torsionfail',
  },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '电摆 · 1787',
    questionLabel: '实验目的',
    question: '扭秤量不了吸力，改量摆动周期 T，看它与距离 r 的关系。',
    lead: '把电吸力当地面重力：引力按平方反比时，地面单摆 T ∝ r；若吸力也是平方反比，电摆 T 也该 ∝ r。',
    steps: [
      '细线吊一只带电小球，旁边固定一只带异号电的金属球，相距 r——**给小球一个吸力**。',
      '把小球拉远一点再放手，让它左右摆动——**让它摆起来**。',
      '量出一次来回的时间，就是周期 T——**T 里藏着吸力的大小**。',
      '换 r = 3、6、8 各量一次——**看 T 是否与 r 成正比**。',
    ],
    formulaBlock:
      '地面：g = GM/r²，T = 2π√(L/g) = 2πr·√(L/GM) ⇒ T ∝ r\n电摆：a = F/m，T = 2π√(L/a) ⇒ T ∝ r（若 F ∝ 1/r²）',
    scene: 'pendulum',
    tools: ['D5'],
  },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '实验现象与记录 · 1787',
    questionLabel: '实验现象',
    question: '换三个距离，周期各是多少？',
    phenomenon: '距离越远，摆得越慢。',
    table: {
      head: ['', '第 1 次', '第 2 次', '第 3 次'],
      rows: [
        { label: '距离 r', cells: ['3', '6', '8'] },
        { label: '周期 T', cells: ['20', '41', '60'], accent: true },
        { label: '化成 3 起', cells: ['3', '6.15', '9'] },
      ],
    },
    chart2: 'pendulum',
    scene: 'pendulum',
  },
  {
    kind: 'expo',
    station: 7,
    person: 'coulomb',
    kicker: '数据分析与结论 · 1787',
    questionLabel: '数据分析与结论',
    question: '周期和距离成正比吗？',
    lead: '周期和距离对不齐——差在哪儿？',
    chain: [
      { tag: '应有', text: '`T ∝ r`：距离 3 : 6 : 8，周期也该 3 : 6 : 8' },
      { tag: '实测', text: '20 : 41 : 60 → 化成 3 : 6.15 : 9，偏大' },
      { tag: '查出', text: '漏电：电荷慢慢漏掉，吸力变弱，周期变长' },
      { tag: '修正', text: '扣掉漏电的影响，与正比相符' },
    ],
    closing: '结论：异号电荷的吸力，同样与距离的平方成反比。',
    scene: 'pendulum',
    floor: 6,
  },
  {
    kind: 'sheet',
    station: 7,
    person: 'coulomb',
    kicker: '论文背后 · 1785–1787',
    media: 's-paper',
    variant: 'paper',
    lead: '库仑不是从白纸开始的。',
    body: [
      '**平方反比先在他心里，他才照着去量。** 仪器精度有限，指数偏了 0.04，他也照实发表——要是心里没先存着“平方”，他为什么不写成 `1/r^2.04`，或 `1/r^2.5`？',
      '**“斥力与距离平方成反比”是他量出来的；“力跟两个电荷量的乘积成正比”，他没测**——只写了一句“假说的前一部分无需证明”，照着万有引力补上的。',
    ],
    closing: '没有类比，不知道往哪儿量；没有测量，猜对了也不算数。',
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
    question: '格林定理在讲什么？',
    body: [
      '1828 年，格林自费出版《论数学分析在电磁理论中的应用》，提出格林定理：**把一块区域内部的积分，换成沿它边界的积分**。',
      '取两个函数 φ、ψ，区域 V，边界曲面 S，n 是外法线：',
    ],
    formulaBlock: '∭_V ( φ∇²ψ − ψ∇²φ ) dV\n       = ∯_S ( φ ∂ψ/∂n − ψ ∂φ/∂n ) dS',
    after: [
      '取 ψ = 1，右边第一项为零，式子就变成 `∭_V ∇²φ dV = ∯_S ∂φ/∂n dS`——高斯定理的形式。',
      '所以只要知道边界上的值和法向导数，区域里面的情形就能定出来。静电学里导体边界的问题，从此有了统一的算法。',
    ],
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
    lead: '1839 年，高斯在这本书里讲清了势理论的原理，其中有高斯定理。',
    formula: 'F = k · q₁q₂ / r²',
    body: [
      '他还拿库仑定律本身给“电量”定单位：两个单位电荷、相距单位长度、彼此作用一单位力，就各算一单位电荷。',
    ],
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
