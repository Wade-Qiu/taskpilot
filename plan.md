# TaskPilot 学习计划(1 个月)

> 每周约 20 小时。目标:掌握现代前端基础,并亲手编写 Agent 和 Skill。
> 仓库:https://github.com/Wade-Qiu/taskpilot

## 一、项目概述

**TaskPilot** 是一个 AI 任务看板:
- 三列看板(待办 / 进行中 / 已完成),支持新增、删除、移动、拖拽
- 任务表单校验、本地持久化,之后接入数据库
- 右侧 AI 助手栏:通过工具调用创建、移动、拆分任务,渲染成 UI 组件
- 运行期 Skill 加载,以及图表和周报生成

### 技术栈
| 类别 | 选型 |
|---|---|
| 框架 | Next.js(App Router)+ TypeScript |
| 样式 | Tailwind CSS + shadcn/ui |
| 状态 / 数据 | 先用 React state,再引入 Zustand、TanStack Query |
| 表单 | react-hook-form + zod |
| 拖拽 / 图表 | dnd-kit / Recharts |
| AI | Vercel AI SDK(以 ai-sdk.dev 最新文档为准) |
| 存储 | localStorage → SQLite 或 Supabase |
| 开发辅助 | Github Copilot |

## 二、学习进度总览

- [x] Day 0:环境准备(Next.js、shadcn、Git 初始化)
- [~] Day 1:TypeScript 基础(练习已完成,**待收尾**:见下方"待办")
- [~] Day 2:组件和 props(已开始,练习进行中)
- [x] Day 3:state 和列表交互
- [x] Day 4:表单、事件、useEffect、localStorage
- [x] Day 5:Next.js 路由和 Tailwind 布局
- [x] Day 6:shadcn/ui 整合
- [~] Day 7:第一个 Skill + LLM 基础 + 复盘（文档已准备，待实际试用和独立自测）
- [ ] 第 2 周 ~ 第 4 周(见下文)

## 三、第 1 周:前端基础 + 第一个 Skill(20h)

| 日期 | 主题 | 产出 |
|---|---|---|
| Day 0 | 环境准备 | 项目可运行,Git 初始化 ✅ |
| Day 1 | TypeScript:类型、interface、联合类型、null 处理、泛型、数组方法、async/await | `playground/day1.ts` 练习,`tsc --noEmit` 通过 |
| Day 2 | 组件、props、列表 key、条件渲染 | `lib/task.ts`、`TaskCard`、`TaskColumn`、`TaskBoard` |
| Day 3 | useState、不可变更新、新增任务 | 可新增任务的看板 |
| Day 4 | 受控输入、事件、useEffect、localStorage | 删除、移动、刷新后数据保留 |
| Day 5 | App Router、Server/Client Component、Tailwind 三列布局 | 看板布局完成 |
| Day 6 | shadcn/ui 组件替换、空状态 | 界面整理 |
| Day 7 | 写 `java-to-react-mentor` Skill、LLM 基础、复盘 | Skill 草稿,复盘笔记,无 AI 小测验 |

**第 1 周验收**
- [ ] 看板三列,能新增、删除、移动任务
- [ ] 刷新页面后数据还在
- [ ] 使用 shadcn 组件
- [ ] 不看资料能写出带 state 的列表组件
- [ ] 第一个 Skill 已写好并试用

## 四、第 2 周:完整前端应用(20h)

- 拖拽(dnd-kit)、筛选、排序
- 表单:react-hook-form + zod 校验
- 状态管理:Zustand;服务端数据用 TanStack Query
- Route Handler 做数据接口(对应 Java 的 Controller)
- 编写 `taskpilot-conventions`、`component-scaffold` Skill

**验收**:关闭浏览器再打开数据还在;表单有校验;拖拽正常。

## 五、第 3 周:AI 核心(20h)

- Vercel AI SDK:`streamText`、`useChat`,做流式聊天侧边栏
- 结构化输出(zod schema):"一句话生成任务卡片"
- Tool Calling:`createTask`、`moveTask`、`listTasks`
- Agent 循环:多步调用工具直到完成目标
- Generative UI:工具结果渲染成任务卡片组件
- 删除任务前的人工审批

**验收**:在聊天框说"帮我计划下周的发布",AI 创建任务,看板实时更新。能解释一次工具调用的完整消息流转。

## 六、第 4 周:Skills、MCP 与打磨(20h)

- 在应用中实现 Skill 加载:扫描 `skills/` 目录,解析 frontmatter,注入系统提示词;提供 `loadSkill` 工具读取全文
- 编写运行期 Skill:`task-breakdown`、`weekly-report`、`priority-advisor`
- 图表页(Recharts)+ 流式生成周报
- MCP 入门:写一个最小 MCP Server(读写任务),用 AI SDK 连接
- 打磨:加载和错误状态、响应式、基础测试
- 部署到 Vercel,完善 README,录制演示

**验收**:输入"拆解这个目标",Agent 自动加载 `task-breakdown` 并按其规则输出。

## 七、Skill 清单

### 开发期 Skill(给 Github Copilot 用)
| Skill | 状态 | 说明 |
|---|---|---|
| `java-to-react-mentor` | 初稿完成，待试用 | Java 类比讲解前端 |
| `taskpilot-conventions` | 待开始 | 目录结构、命名、组件规范 |
| `component-scaffold` | 待开始 | 组件、类型、测试模板 |

### 运行期 Skill(给 TaskPilot Agent 用)
| Skill | 状态 | 说明 |
|---|---|---|
| `task-breakdown` | 待开始 | 任务拆解规则 |
| `weekly-report` | 待开始 | 周报模板 |
| `priority-advisor` | 待开始 | 优先级判断 |

**Skill 编写原则**
- `SKILL.md` 遵循 agentskills.io 规范,frontmatter 写 `name` 和 `description`
- `description` 要写清楚"什么时候用",这是 Agent 决定是否加载的依据
- 正文控制在 500 行以内
- 每个 Skill 都记录一个失败案例,并据此修改

## 八、待办(提醒用)

**Day 1 收尾(尚未确认)**
- [ ] 删除多余的 `import { resolve } from "path"`
- [ ] 修正拼写:`createAt` → `createdAt`,`Assigne`/`assigne` → `Assignee`/`assignee`
- [ ] 补充 `findById` 的调用示例
- [ ] 补充 `moveTask` 的不可变性验证(原数组不变、未修改对象引用相同)
- [ ] `let done` 改为 `const`
- [x] `npx tsc --noEmit` 无报错
- [ ] 提交并推送 "fix: day1 review feedback"

**Day 2 进行中**
- [ ] 抽出 `lib/task.ts`
- [ ] 完成 `TaskCard`、`TaskColumn`、`TaskBoard`
- [ ] `app/page.tsx` 渲染看板
- [ ] 回答思考题:数据应放哪个组件?`title` 用 `string` 还是 `TaskStatus`?
- [ ] 提交并推送,贴代码给 Github Copilot 审查

## 九、学习习惯

1. 每个功能先自己写骨架,卡住 15 分钟以上再问 AI。
2. 让 AI 解释代码,并要求用 Java 类比说明。
3. 每天结束前提交 Git,commit 信息简洁明确。
4. 样式问题先用 F12 检查元素,不要陷入调样式。
5. 每周日写 5 行复盘:学到什么、卡在哪、下周要问什么。
6. 每周末做一次无 AI 小测验,例如不看资料写计数器或待办列表。

## 十、关键概念自检(月末能回答)

- [ ] LLM、token、上下文窗口、temperature
- [ ] 结构化输出
- [ ] Tool Calling 的消息流转
- [ ] Agent = 模型 + 工具 + 循环 + 终止条件
- [ ] Skill 的渐进式披露
- [ ] MCP 与 Tool 的关系
- [ ] 人工审批与基本安全(提示词注入、最小权限)
- [ ] 幻觉与输出质量评估

## 十一、当前进度(每次更新)

- **当前阶段**:第 1 周 Day 7（待验证）
- **下一步**:在 Copilot Agent Mode 试用 `java-to-react-mentor`,完成无 AI 自测后复盘
- **最近更新**:已创建首个 Copilot Skill 初稿及 LLM 基础、自测学习文档