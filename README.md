# 格物 · 重走物理学史（Gewu: Retrace Physics History）

> 像富兰克林、法拉第一样思考：在一个个自然现象前提问、实验、验证，然后看看历史上的物理学家当年是怎么做的。

## 本地运行（工程说明）

需要 Node 20.19+ 或 22.12+，包管理用 pnpm 9（`corepack enable` 后可直接用 `pnpm`）。

```bash
pnpm install --frozen-lockfile   # 安装依赖
pnpm dev                         # 只起前端 http://localhost:5173（模型未接时走离线引导）
pnpm build                       # 一次构建：dist/web + dist/server
pnpm verify:package              # 验收：拷到临时目录、按平台模式启动、探活
```

> 接入 rdfz.ai 之后，后台入口改由平台 runtime（`rdfz-runtime/server.cjs`）托管：
> 它需要平台注入的 `RDFZ_LESSON_ID`、`RDFZ_APPLICATION_TOKEN`、`RDFZ_OPUS_ROOT`、
> `RDFZ_SCHOOL_DATA_ROOT`、`RDFZ_APPLICATION_HEALTH_PATH`，因此**不能在本地直接 `pnpm start`**
> （会报 `application_host_required`）。本地看页面用 `pnpm dev`，验证打包用 `pnpm verify:package`。

**构建产物**

| 目录 | 内容 | 用途 |
|---|---|---|
| `dist/web/` | `index.html`、`friction/`、`coulomb/`、`legacy/` | 纯静态，丢给任何静态服务器或平台即可 |
| `dist/server/index.mjs` | 单文件后台，无 node_modules 依赖 | 复制到任意装了 Node 20+ 的机器直接 `node` 运行 |

**打包验收**：`pnpm verify:package` 会把 `dist/web` 和 `dist/server` 拷到系统临时目录的
`public/`、`server/`，逐个检查符号链接，再启动后台探活。接入平台时它会：
① 按平台 runtime 所需环境变量启动；② 带 `x-rdfz-application-token` 请求
`/lesson-app/verify/api/health`；③ 再查首页与 `/chapters/index.html?b=electric`。
本项目没有 workspace 链接和原生模块，正常情况下输出“0 个链接、200”。

**后台接口**：接入平台后，健康检查路径是 `/lesson-app/<RDFZ_LESSON_ID>/api/health`
（平台 runtime 校验 `x-rdfz-application-token` 后返回 200）；`POST .../api/chat` 走平台模型服务。
模型 Key 由平台 runtime 提供，不再读 `.env` 里的 `MODEL_API_KEY`。
`.env.example` 是独立 Node 后台时期的文件，仅作历史记录，不要提交真 Key。
另外，平台 runtime **不做目录索引**：站内链接必须指到 `xxx/index.html`，不能写 `./chapters/`。

**部署基址**：平台构建会注入 `NEXT_PUBLIC_BASE_PATH`；本地与 GitHub Pages 默认 `base: './'`，
产物放任意子目录都能打开。

**发布到 GitHub Pages**：本仓库带了 `.github/workflows/deploy-pages.yml`，
push 到 `main` 后自动执行 `pnpm install --frozen-lockfile && pnpm build`，并把 `dist/web` 发布出去。
首次使用需在仓库 Settings → Pages → Source 里选 **GitHub Actions**（不要选分支目录）。
这一条是必须的：新工程根目录的 `index.html` 只是 Vite 入口，直接用分支目录发布会白屏。

**目录**

```
index.html  chapters/  friction/  coulomb/  coulomb-story/  inertia/   六个入口（多页构建，不依赖服务器 rewrite）
src/pages/                        页面组件
src/shared/                       配置、接口客户端、旧数据清理
server/src/                       平台 runtime 适配（health / chat）
rdfz-runtime/server.cjs           平台接入层（会话、模型服务、静态托管）
scripts/                          后台打包、legacy 拷贝、打包验收
legacy/                           旧版单文件页面 + 素材，迁移期间原样保留
```

## 改造进度

- [x] 第一批：pnpm + Vite + React + TS + Tailwind 骨架，多入口，后台与健康检查
- [x] 第二批：摩擦起电页迁移（内容、动效、离线反馈、进度标记）
- [x] 第三批：库仑定律页迁移（30 屏状态拆分，点评改走后端，删除设置面板与旧 Key）
- [x] 第四批：落体关合规补丁（拆 Key 面板）+ 平台接入（rdfz.ai PR #2）
- [x] 力 03 惯性定律：新版 11 屏（双斜面实验台 + PhET 对账 + 报告），进度键 li03

## 一句话介绍

为一个初中到高中早期的学生，提供一个通过"亲手重走物理学史"来学习物理知识与研究方法的互动网页游戏。

## 我们要解决什么问题

用户不会"遇到困难后主动寻找物理学史游戏"，所以我们的使用理由来自三个具体情境：

- **考试情境（学生）**：初高中物理考试都会考物理学史（富兰克林雷电、伏打电堆、法拉第电磁感应……），学生目前只能死记硬背、容易混淆。走完我们的关卡后，史实变成自己亲历的过程，不需要背。
- **好奇情境（所有人）**：每个关卡以一个反直觉的自然现象开头（梳过头的梳子吸起纸屑、天上的雷电和琥珀吸草屑是同一种东西），先让人愣一下，再引导提问。用户不是带着问题来的，是被现象勾进来的。
- **课堂情境（物理教师）**：物理老师讲到静电、电磁感应等课题时，缺少"让学生先猜、再做、后验证"的课堂导入工具。我们的一关正好是一节 5~10 分钟的探究导入。

在此之上，产品要解决的核心问题是：学生学到的是"结论"，很少有机会体会结论**当年是怎么被提出和验证的**；而教科书式的物理学史（人名、年代、事件清单）记住了故事，没学到**研究的思想与方法**。

## 目标用户

- 初中生：覆盖初中物理知识点（难度标签：初中）
- 高中早期学生：衔接高中内容（难度标签：高中）
- 学有余力者：稍微超纲的延伸关卡（难度标签：延伸）

## 项目规划

- **长期目标**：全面覆盖初高中物理知识，按声、光、力、电等板块组织，以《义务教育物理课程标准》和《普通高中物理课程标准》为知识地图。
- **当前阶段（MVP）**：从**电学**板块切入，先做 2~3 关跑通完整游戏循环：
  1. 摩擦起电：琥珀吸引草屑之谜（泰勒斯 → 吉尔伯特，初中）
  2. 天上的雷电是不是电（富兰克林，初中）
  3. 磁能生电吗：电磁感应（法拉第，高中）
- 循环：呈现现象 → 引导提问 → 模拟实验 → 对照史料 → 下一问。

## AI 在项目中的作用

- **引导提问**：用户自由输入问题，由大语言模型判断其与历史上物理学家问题的接近程度，通过追问引导用户靠近关键问题。这一环节无法用写死的规则实现，是 AI 不可替代的部分。
- **内容组织**：基于权威史料（郭奕玲、沈慧君《物理学史》、人教版教材、原始文献等）组织科普讲解，史实数据由团队人工整理校对，AI 不凭"记忆"生成史实，以保证准确性。

## 调研与参考

- [PhET Interactive Simulations](https://phet.colorado.edu/)（科罗拉多大学开源物理模拟库，模拟部分计划复用，遵守其开源协议并注明出处）
- [physics-timeline-vue3](https://github.com/walkertop/physics-timeline-vue3)、[sci-timeline](https://github.com/ycy-0510/sci-timeline)、[PhysiXplore](https://github.com/onuryvn/physixplore)（物理学史呈现方式参考；均为"展示型"，本项目聚焦"参与型"的引导式玩法）

## 组员

- 张紫菱（组长）
- 刘楚妤

## 反馈

三条通道，按顺手选（别让反馈比试用还麻烦）：

1. **[Issues 提交反馈](../../issues/new?template=feedback.md)**（点击 "New issue" 中的 "用户反馈"）
2. **直接私聊**群里的任意组员

我们最想知道：哪个环节最吸引你？哪个环节你看不懂或想放弃？你最想玩哪个物理板块？
