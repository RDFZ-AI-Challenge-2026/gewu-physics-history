/**
 * 课程结构：板块 → 关卡
 * 第一页只让人选板块，第二页再落到具体关卡。
 * path 一律写站点内的相对路径（不带开头的 /），由页面按所在层级拼前缀，
 * 这样部署在子目录 /gewu-physics-history/ 下也不会错。
 */
export interface Chapter {
  code: string
  title: string
  desc: string
  path: string
  note?: string
}

export interface Board {
  key: string
  name: string
  en: string
  desc: string
  chapters: Chapter[]
}

export const BOARDS: Board[] = [
  {
    key: 'sound',
    name: '声',
    en: 'Sound',
    desc: '一根弦、一截空气柱，振动如何在介质里传开，人耳又怎样把它认成声音。',
    chapters: [],
  },
  {
    key: 'light',
    name: '光',
    en: 'Light',
    desc: '光是什么？粒子、波，还是两者都不是。人类为这个问题争论了两千多年。',
    chapters: [],
  },
  {
    key: 'electric',
    name: '电',
    en: 'Electricity',
    desc: '一块摩擦过的琥珀能吸起草屑。这条线从泰勒斯一直走到库仑，走了两千多年。',
    chapters: [
      {
        code: '电 01',
        title: '摩擦起电',
        desc: '琥珀与毛皮，两千年前的第一笔静电记录。五屏，从现象走到电荷。',
        path: 'friction/index.html',
      },
      {
        code: '电 04',
        title: '库仑定律',
        desc: '一条线追到底：电的力，为什么是平方反比。人物、过场、推导卡，自己翻。',
        path: 'coulomb-story/index.html',
        note: '新版',
      },
      {
        code: '电 04',
        title: '库仑定律 · 旧版',
        desc: '扭秤、平方反比，以及五个时代的接力。三十屏，带实验台。',
        path: 'coulomb/index.html',
        note: '旧版',
      },
    ],
  },
  {
    key: 'heat',
    name: '热',
    en: 'Heat',
    desc: '燃素、热质、热之运动——在能量概念出现之前，人们怎样解释冷与热。',
    chapters: [],
  },
  {
    key: 'mech',
    name: '力',
    en: 'Mechanics',
    desc: '重的东西真的落得更快吗？一块斜面、一只水钟，把这个问题问了三百年。',
    chapters: [
      {
        code: '力 02',
        title: '落体之争',
        desc: '伽利略、斜面、水钟，与一场四百年的争论。十三屏，含真物理实验台。',
        path: 'legacy/m2-fall.html',
        note: '旧版',
      },
      {
        code: '力 03',
        title: '惯性定律',
        desc: '手不推了，它为什么还在动？双斜面实验台 + PhET 对账，自己推出惯性。',
        path: 'inertia/index.html',
        note: '新版',
      },
    ],
  },
]

export function findBoard(key: string | null): Board {
  return BOARDS.find((b) => b.key === key) || BOARDS[2]
}
