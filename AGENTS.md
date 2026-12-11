<!-- RDFZ lesson integration -->
# 格物课件的平台接入

本仓库保留 class 模式，采用 service 配方。实际入口为 index.html、friction/index.html、coulomb/index.html，均需要 Vite 编译；首页仍使用 legacy 教学子页，不能仅发布旧静态目录。build 依次运行已安装的 Vite、scripts/copy-legacy.mjs 和 scripts/build-server.mjs，避免嵌套 pnpm run 触发 pnpm@9.15.0 下载。packageManager、所有依赖声明及锁文件不变。产物为 dist/web 与 dist/server/index.mjs；现有 esbuild 构建器将实际导入的官方 rdfz-runtime/server.cjs 打包进服务入口，发布后不依赖 node_modules。GET /api/health 在身份及业务初始化前直接返回，不写盘、不抢数据锁。本候选只做源码检查，未执行构建、测试或冷启动，完整产物由平台验证。

## 教师入口

普通课件页 /lesson/<id>（含预览）只提供学生或匿名视图，不会注入 context.teacher。教师查看全班结果与判分必须从平台的「查看作答/结果」入口 /lesson/<id>/results 打开，按班选定后挂载 /_teacher/<classId>/，共享模式挂载 /_teacher/_shared/。class 模式要求学校已建班并设置本课件使用班级。当前课件没有教师后台、服务端作答记录或判分功能，不新增后台或虚构结果。未来教师业务必须校验当前请求的 context.teacher，严禁添加学号或手机号白名单、学生端调试按钮。

## 学生登录与数据边界

legacy/shared/identity.js 提供 requestLogin()、confirmIdentity() 和 isCurrent()，随 legacy 资源发布，并由 React 的 src/shared/api.ts 导入打包。页面启动仅读取课件服务端 api/session，不自动弹登录框，不阻塞事件绑定、翻页、实验或匿名教学。模块在异步读取前监听宿主消息，同时校验 event.source 和 event.origin，按身份字段值去重；首次快照同步会话，重复快照不重置页面。切换学生、班级、分组或退出时取消旧请求、失效旧身份并重新确认会话，不刷新 iframe。

模型输入附近保留明确的「学生登录」按钮。只有用户点击按钮或主动追问但身份未确认时，才在当前 frameElement 派发 rdfz:lesson-identity。收到消息、读取会话、取消登录和本机进度保存均不触发登录。取消后仍可匿名浏览与使用离线引导；登录后由学生重新发起追问，不自动提交之前的输入。

未来主动操作可调用 requestLogin()；读取或重新确认身份示例为 const identity = await confirmIdentity()。异步业务结束前用 isCurrent(identity.generation) 检查身份是否仍有效，网络请求使用 identity.signal。宿主快照不能替代服务端授权；服务端每次请求以 context.student 为准。

localStorage 进度、提示记录、本机草稿和下载报告保持原用途，不上传，不宣称已同步。匿名本地草稿与未来登录记录隔离，不自动认领。当前服务不持久化个人记录。未来新增按身份提交业务时，服务端必须校验身份、角色、所有者，并在业务请求内使用 context.dataScope.dataRoot 隔离文件、附件、缓存和任务。旧数据保留原访问边界，不按姓名或邮箱自动映射到平台身份。

## 平台模型与并发锁

实际模型入口为 server/src/index.ts 的 POST api/chat，保留 server/src/prompts.ts 中的时代提示词与库仑回应模式，通过当前请求的 runtimeServices.chatCompletion({messages, timeoutMs, signal}) 调用，读取结果 .content。无需配置 API Key，不指定供应商模型名或 temperature。匿名请求无模型权限，在调用前返回 401。前端 src/shared/api.ts 与 legacy/shared/ai.js 使用同一会话和模型接口，保留离线反馈及错误处理。服务端不缓存请求身份，不复用已结束请求的 runtimeServices。

后续业务应从当前 startLessonApplication 回调传入 runtimeServices，例如 const result = await runtimeServices.chatCompletion({messages: [{role: 'user', content: '请追问这个实验假设'}], timeoutMs: 20000, signal: request.signal})，读取 result.content。图像输入为 {type:'image', image:{data,mimeType}}；流式业务使用当前请求的 chatCompletionStream。

严禁在 withStoreWriteLock 写锁回调内执行模型、lookupStudent 或其他网络调用。应先读取快照，在锁外完成模型或网络请求，再短暂加写锁，根据最新记录合并写回。存储、初始化 promise、缓存和任务按 dataRoot 隔离，共享实例不得缓存初始化请求的学生或教师。健康检查不能初始化存储或抢锁。

## 挂载与资源

构建基址读取 NEXT_PUBLIC_BASE_PATH，产物资源使用相对 URL，API 与素材地址根据实际发布模块位置推导，保留教师和班级挂载前缀。根 HTML 在解析相对资源前设置基址，覆盖挂载根无尾斜杠。legacy 子页返回已发布的首页；链接修复在 DOM 已就绪时也会立即执行。原 copy-legacy.mjs 保留现有复制范围，继续排除退役首页及包含旧凭据界面的已迁移页面，不通过构建补丁改写业务源码。

源码未包含的 legacy assets/anim 视频没有补造；原交互、图片及外部模拟链接保留。外部嵌入的可用性取决于对应站点。README 的旧供应商环境变量及健康路径说明不作为本平台接入配置，以本文为准。
