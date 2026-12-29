# 第 1 周 Day 7：LLM 基础、Copilot Skill 与复盘

## 1. 本次学习目标

- 创建一个仓库级 Copilot Agent Skill：`java-to-react-mentor`
- 理解 LLM、Token、上下文窗口、Temperature 和幻觉
- 区分开发期 Skill、模型、Tool、Agent 与 MCP
- 留下个人复盘和不看 AI 的自测题

## 2. Agent Skill 是什么

本项目的 Skill 位于：

`.github/skills/java-to-react-mentor/SKILL.md`

它是给 GitHub Copilot 使用的一组按需加载的任务说明，不是 TaskPilot 应用运行时的 Skill，也不是模型本身。

Copilot 官方的仓库级 Skill 结构：

```text
.github/skills/
└── java-to-react-mentor/
    └── SKILL.md
```

最小 YAML frontmatter：

```yaml
---
name: java-to-react-mentor
description: Teach React, TypeScript, and Next.js concepts to a learner with Java experience...
---
```

字段作用：

- `name`：Skill 的唯一标识，使用小写字母和连字符，通常与目录名相同
- `description`：告诉 Copilot Skill 的用途和适用时机；它会影响 Copilot 是否选择加载该 Skill
- 正文：Skill 被选中后提供的详细工作流程和约束

这是一种渐进式披露：

```text
先看到 Skill 名称与 description
  → 判断当前任务是否适用
  → 需要时加载 SKILL.md 正文
  → 按正文的步骤处理具体请求
```

创建文件本身不等于验证了当前 VS Code 会话已经发现它。应在 Copilot Agent Mode 中用下面的测试请求确认是否触发：

> 请用 Java 类比解释 `TaskCard` 如何通过 `onDelete` 通知状态拥有者删除任务，并指出类比不准确的地方。

观察 Copilot 是否能：

1. 用中文解释 props、callback 和 state owner
2. 追踪子组件到父组件的数据/事件流
3. 说明回调不是 Java setter，子组件并不直接修改父组件 state
4. 基于实际项目代码，不编造组件行为

如果没有触发，检查 Skill 的目录、文件名、frontmatter、description 是否清楚，并在新的 Agent Mode 对话中再试。

### 本 Skill 的模拟失败案例

测试中需要警惕这种错误解释：

> `onDelete` 就像 Java 的 setter，子组件通过它修改父组件的数据。

修正方向是：`onDelete` 是父组件传下来的函数回调。子组件调用它来报告事件；父组件因为拥有任务 state，才执行 `filter` 等不可变更新。Skill 中已经加入这条失败案例和复核规则。

## 3. LLM 基础概念

### LLM 与生成

LLM（Large Language Model，大语言模型）根据输入上下文计算下一个 Token 的概率分布，再按生成策略逐步产生后续 Token。它可以生成自然语言、代码或结构化文本，但“流畅”不代表“事实正确”。

简化流程：

```text
输入消息
  → tokenizer 转成 Token
  → 模型根据上下文计算下一个 Token 的分布
  → 选择一个 Token
  → 把它追加到上下文并继续
  → 遇到停止条件后结束
```

### Token

Token 是模型处理文本的基本单位。它可能对应一个词、词的一部分、标点或其他片段，并不等于一个完整单词。

Token 数会影响：

- 请求和回复的长度
- 模型可处理的上下文容量
- 延迟和费用（取决于具体模型和服务）

不要用字符数或单词数精确推算 Token 数；不同语言、文本和 tokenizer 的切分方式不同。

### 上下文窗口

上下文窗口是一次模型调用可处理的 Token 容量。系统说明、用户消息、先前对话、工具结果和模型输出都可能占用容量。

上下文越长不一定越好：相关指令可能被噪音淹没，重要信息也可能因容量限制而无法全部保留。应提供完成任务所需、且可靠的上下文。

### Temperature

Temperature 是影响生成采样分布的参数。较低的值通常让输出更集中、重复性更高；较高的值通常带来更多变化。

它不能：

- 保证回答正确
- 替代来源核实
- 可靠地把错误答案“调成正确”

确切效果还取决于模型和服务实现。对需要稳定格式或事实核验的任务，不应只靠调低 Temperature。

### 幻觉与验证

幻觉是模型生成了听起来合理、但无充分依据或事实错误的内容。模型可能混淆版本、编造 API 或把推测说成事实。

降低风险的办法：

1. 提供可信的项目文件或文档上下文
2. 对版本敏感的行为查阅当前版本文档
3. 对代码执行类型检查、lint、测试或构建
4. 对关键事实要求来源或进行独立确认
5. 把模型输出当作候选答案，而不是自动的事实来源

## 4. Model、Tool、Agent、Skill、MCP 的区别

| 概念 | 作用 | TaskPilot 计划中的例子 |
|---|---|---|
| Model / LLM | 根据上下文生成内容或工具调用请求 | 后续接入的语言模型 |
| Tool | 执行一个明确的动作并返回结果 | `createTask`、`moveTask`、`listTasks` |
| Agent | 组织模型、工具和控制循环以完成目标 | 理解请求、调用任务工具、检查结果并结束 |
| Skill | 提供某类任务的专门说明、流程和参考内容 | 当前给 Copilot 的 `java-to-react-mentor` |
| MCP | 让支持 MCP 的客户端以统一协议连接工具/资源的方式 | 第四周计划中的任务 MCP Server |

典型 Tool Calling 循环：

```text
用户请求
  → 模型决定回复或请求调用某个 Tool
  → 应用检查并执行 Tool
  → Tool 结果返回给模型
  → 模型继续推理或给最终回复
  → 达到停止条件
```

关键安全点：模型提出调用不等于应用应该无条件执行。应用应限制 Tool 权限、校验参数，并在有风险的操作前要求用户确认。

当前的 `java-to-react-mentor` 是**开发期 Copilot Skill**；计划中的 `task-breakdown` 等才是未来供 TaskPilot Agent 使用的**运行期 Skill**。二者面向不同运行环境，不能因为都叫 Skill 就认为可以相互自动加载。

## 5. Java 类比

| AI 概念 | 可用类比 | 类比边界 |
|---|---|---|
| LLM | 根据输入生成候选结果的复杂服务 | 不是确定性的业务规则，也不保证结果正确 |
| Prompt/context | 一次调用的输入参数和可用材料 | 有 Token 容量限制，模型并不一定永久记住历史 |
| Tool | 被模型请求、由应用执行的函数/API | 模型通常提出调用意图，应用才有实际权限执行 |
| Agent loop | 编排器循环调用模型和服务 | 需要停止条件、权限检查和错误处理 |
| Skill | 专项工作说明/操作手册 | 它不是可执行的 Tool，也不自动赋予权限 |
| MCP | 标准化的工具连接协议 | 它不是模型，也不是 Agent 的完整逻辑 |

## 6. 个人复盘：请自己填写

建议用五行记录，不要由 AI 替你猜测学习感受：

1. 本周我能不看资料解释的 React/TypeScript 概念是：
2. 我目前最容易混淆的两个概念是：
3. 我在实现看板时遇到并解决的一个问题是：
4. 下周我最想补上的一个前端能力是：
5. 使用 Copilot 时，我会用什么办法验证它给的代码或结论：

## 7. 无 AI 自测题

先关闭 AI 辅助，尝试用自己的话回答；不会的题标记出来，不要先看搜索结果。

1. Token 为什么不等于单词？Token 数为什么会影响模型调用？
2. Temperature 会影响什么？它为什么不能保证答案正确？
3. Model、Tool 和 Agent 分别负责什么？
4. 用户说“帮我安排上线计划并创建任务”时，工具调用循环大致经过哪些步骤？
5. 为什么模型提出删除任务的 Tool Call 后，应用仍需做权限和参数校验？
6. 解释 `java-to-react-mentor` 为什么是开发期 Skill，而未来的 `task-breakdown` 是运行期 Skill。
7. 模型回答一个 Next.js API 时，怎样核实它是否适用于项目安装的版本？

### 自评方法

- 每题先不查资料写 2–4 句
- 给每个答案标记“确定 / 不确定 / 不会”
- 再查资料补充并写下错因
- 能解释过程和边界才算掌握，不以背出术语作为唯一标准

## 8. 资料来源

- [GitHub Copilot: Agent skills](https://docs.github.com/en/copilot/concepts/customizations/agent-skills)
- [GitHub Copilot: Adding agent skills](https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills)
- LLM 概念的本节内容用于入门建立心智模型；涉及具体模型、参数或生产行为时应查阅对应服务商的当前文档。
