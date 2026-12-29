<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

# TaskPilot AI 协作执行规则

以下规则适用于 GitHub Copilot 在本项目中执行后续学习任务。

## 一、任务执行流程

每次接到代码、学习或排查任务时，按以下顺序执行：

1. 阅读相关现有代码、配置和项目文档。
2. 明确本次任务对应的学习目标和验收标准。
3. 优先复用当前项目已有模式，不进行无关重构。
4. 如果涉及 Next.js 新版功能，先读取 `node_modules/next/dist/docs/` 中对应版本文档。
5. 完成代码前先说明需要涉及的知识点，再实现。
6. 完成实现后运行最小必要验证：
   - TypeScript：`npx tsc --noEmit`
   - ESLint：`npm run lint`
   - Next.js 页面或构建：`npm run build`
7. 验证通过后总结实现、知识点和仍可继续练习的内容。

不得只交付代码而不解释 React、TypeScript 或 Next.js 知识点。

## 二、学习解释要求

涉及以下内容时，需要在最终回复或根目录学习文档中解释：

- React 状态、props、事件、受控组件、客户端组件
- `useEffect`、生命周期和副作用
- 不可变更新、数组方法、闭包和状态依赖
- TypeScript 类型、联合类型、可选类型、类型守卫和泛型
- Next.js App Router 的 Server/Client Component 边界
- 浏览器 API、localStorage、JSON 和数据校验
- AI 与 Agent 相关内容中的输入、模型、工具调用和结构化输出

解释应优先采用：

```text
概念定义
→ 当前项目中的代码示例
→ 数据流或执行流程
→ 与 Java 的对比（如适用）
→ 一个可验证的理解题或练习
```

不要只说“这样更好”，要说明原因、适用场景和可能的错误。

## 三、文档沉淀规则

完成有学习价值的阶段任务后，在项目根目录生成或更新 Markdown 学习文档。

- React 阶段：更新或新增 `DAY*_REACT_LEARNING.md`
- Next.js 阶段：更新或新增 `DAY*_NEXTJS_LEARNING.md`
- AI 阶段：更新或新增 `WEEK*_AI_LEARNING.md`
- 通用执行规则：维护本文件
- 计划进度：同步更新 `plan.md`

文档至少包含：

- 本次目标
- 涉及知识点
- 当前项目中的代码示例
- 数据流或调用流程
- 与 Java 的类比（适用时）
- 常见错误
- 自检题
- 验证清单

## 四、代码修改规则

- 做外科式修改，不顺带修复无关问题
- 遵循现有目录、命名和组件模式
- 不直接修改 props 中的对象或 state 中的数组
- 保持类型安全，不使用 `as any`
- 状态拥有者应放在能同时提供数据和回调的最近父组件
- 浏览器 API 应放在 Client Component 或合适的 effect 中
- 不可信数据进入应用前要校验或收窄类型
- 事件回调应处理用户意图，副作用应放在明确位置
- 不用未知依赖猜测 API；优先核对项目当前版本文档

## 五、验证与完成标准

任务只有满足以下条件才视为完成：

- 预期功能或知识产出已落地
- 类型检查通过
- 相关构建或测试通过
- 最终回复说明修改了哪些文件
- 最终回复解释了重要知识点
- 若没有可运行界面或浏览器验证，明确说明未验证项
- 不把警告冒充成成功；记录真实剩余问题
