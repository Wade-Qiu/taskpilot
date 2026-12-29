# TaskPilot Day 4:表单、事件、useEffect 与 localStorage

## 1. 本次实现目标

Day 4 在已有看板基础上完成：

- 新增任务
- 删除任务
- 使用下拉框移动任务状态
- 刷新页面后保留任务
- 对读取到的缓存数据进行基本校验

当前数据流：

```text
localStorage
    ↓ useEffect 读取
KanbanBoard 的 tasks state
    ↓ props
TaskBoard → TaskColumn → TaskCard
    ↑ 回调函数
删除 / 移动事件
    ↑
不可变更新 tasks
```

## 2. 受控组件与表单事件

相关文件：[components/add-task-form.tsx](components/add-task-form.tsx)

```tsx
const [title, setTitle] = useState("");

<input
  value={title}
  onChange={(event) => setTitle(event.target.value)}
/>
```

`title` 同时是状态和输入框的值，所以这是一个受控组件：

- 用户输入后触发 `onChange`
- `event.target.value` 保存到 `title`
- React 根据 `title` 更新输入框
- 提交时读取最新的 `title`

可以和 Java 表单模型类类比：

```text
React 状态 title  ≈ 表单绑定对象中的 title 字段
setTitle(...)     ≈ Setter 方法
onChange          ≈ 表单字段变化监听
onSubmit          ≈ 表单提交处理器
```

提交时先阻止浏览器刷新页面：

```tsx
event.preventDefault();
```

随后裁剪空格并检查空值：

```tsx
const trimmedTitle = title.trim();
if (!trimmedTitle) {
  return;
}
```

这一类校验应该尽量写在提交处理函数中，因为它发生在用户提交动作之后。

## 3. useState 保存需要变化的数据

相关文件：[components/kanban-board.tsx](components/kanban-board.tsx)

```tsx
const [tasks, setTasks] = useState<Task[]>(initialTasks);
```

`useState` 包含两部分：

- `tasks`：当前读取到的值
- `setTasks`：触发重新渲染并更新值的函数

React 中调用 `setTasks` 后，不应直接修改旧的 `tasks` 数组，而应创建一个新数组或新对象。

对应不可变操作：

```tsx
setTasks((prevTasks) => [...prevTasks, newTask]);
setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
```

这和直接修改数组并不相同：

| 操作 | 原数组 | 新数组 | 是否触发重新渲染 |
|---|---|---|---|
| `[...prevTasks, newTask]` | 不变 | 新数组 | 是 |
| `prevTasks.filter(...)` | 不变 | 新数组 | 是 |
| `prevTasks.push(newTask)` | 被修改 | 原数组引用不变 | 不应直接用于渲染 state |

这里使用函数式更新：

```tsx
setTasks((prevTasks) => [...prevTasks, newTask]);
```

它比直接使用 `tasks` 更可靠，因为更新时使用的是 React 提供的最新状态，不容易受到连续更新或旧闭包影响。

## 4. props 向下传递、回调向上传递

数据和回调沿组件树传递：

```text
KanbanBoard
  data: tasks
  callbacks: handleAdd / handleDelete / handleMove
      ↓
TaskBoard
      ↓
TaskColumn
      ↓
TaskCard
```

`TaskCard` 不直接修改 `tasks`。它只调用父组件传入的回调：

```tsx
onDelete(task.id);
onMove(task.id, newStatus);
```

真正的状态修改发生在 `KanbanBoard` 中：

```tsx
const handleDelete = (id: string) => {
  setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
};
```

这是单向数据流：

- Props：父组件向下提供数据
- Callback：子组件向上报告用户操作
- State：拥有数据的组件负责修改数据

可类比 Java 分层：

```text
TaskCard   ≈ View / 按钮事件
TaskColumn ≈ 展示和转发 View
KanbanBoard ≈ Controller + 当前业务状态
```

## 5. 不可变更新与移动任务

相关文件：[lib/task.ts](lib/task.ts)

移动任务使用 `moveTask`：

```tsx
export function moveTask(
  tasks: Task[],
  id: string,
  newStatus: TaskStatus,
): Task[] {
  return tasks.map((task) => {
    if (task.id === id) {
      return {
        ...task,
        status: newStatus,
      };
    }
    return task;
  });
}
```

重要知识点：

- `map` 不修改原数组
- 匹配到目标任务时创建新对象
- 未匹配的任务继续返回原对象
- `status` 更新后会进入另一个状态分组

这体现了 React 常用的不变性模式：

```text
原任务数组：保持不变
目标任务对象：创建新对象
其他任务对象：可以复用
新任务数组：包含新任务对象和复用对象
```

## 6. useEffect 负责同步 React 与外部系统

相关文件：[components/kanban-board.tsx](components/kanban-board.tsx)

`useEffect` 不负责普通的事件逻辑，也不应该只是因为某个状态变化就随意调用。

本项目中它用于同步浏览器的 `localStorage`：

```tsx
useEffect(() => {
  // 从 localStorage 读取任务
}, []);

useEffect(() => {
  // 任务变化后写入 localStorage
}, [isHydrated, tasks]);
```

依赖数组决定 effect 何时执行：

| 写法 | 执行时机 |
|---|---|
| `[]` | 组件首次挂载后执行一次 |
| `[tasks]` | 首次挂载及 `tasks`变化后执行 |
| `[isHydrated, tasks]` | 任一依赖变化后执行 |
| 无依赖数组 | 每次渲染后都执行 |

## 7. 为什么读取数据时要异步延迟

本项目使用了一个短定时器读取缓存：

```tsx
const hydrationTimer = window.setTimeout(() => {
  // 读取 localStorage
  setTasks(parsedTasks);
  setIsHydrated(true);
}, 0);

return () => window.clearTimeout(hydrationTimer);
```

它解决的是副作用后立即同步调用 `setState` 可能触发级联渲染的问题。

同时增加了 `isHydrated` 状态，防止首次保存覆盖刚读取出的缓存：

```text
首次挂载
  → 标记尚未水合
  → effect 不执行保存
  → 定时读取 localStorage
  → 更新 tasks
  → isHydrated 设置为 true
  → 保存 effect 开始同步最新状态
```

术语解释：

- Hydration：服务端或初始 HTML 已经存在后，客户端代码接管交互和状态
- Effect：组件渲染之外需要执行的同步或订阅操作
- Cleanup：组件卸载或 effect 重跑前执行的清理动作

## 8. localStorage 是浏览器 API

读取示例：

```tsx
window.localStorage.getItem("taskpilot.tasks");
```

写入示例：

```tsx
window.localStorage.setItem(
  "taskpilot.tasks",
  JSON.stringify(tasks),
);
```

特点：

- 只在浏览器中可用
- 数据以字符串形式保存
- 刷新浏览器后仍保留
- 同源页面可以共享
- 不适合保存密码、令牌等敏感信息

因为对象不能直接存入 `localStorage`，所以使用 JSON：

```text
Task[] → JSON.stringify → 字符串 → localStorage
localStorage 字符串 → JSON.parse → unknown
unknown → 类型校验 → Task[]
```

## 9. 缓存数据校验

`localStorage` 中的数据可能过期、损坏或由旧版本写入，因此不能直接假设类型正确。

本项目使用守卫函数：

```tsx
function isStoredTask(value: unknown): value is Task {
  // 检查对象、id、title、createdAt 和 status
}
```

这里的 `value is Task` 是 TypeScript 的类型谓词：

- 如果函数返回 `true`
- TypeScript 可以把 `value` 收窄为 `Task`
- 后续代码就能安全访问任务字段

校验不是 React 特有技术，而是边界防御：

```text
浏览器缓存、接口数据、用户输入都属于不可信边界
内部 state 可以尽量保持强类型
```

## 10. 事件、状态和副作用的责任划分

| 内容 | 使用位置 | 是否产生副作用 |
|---|---|---|
| `onChange` | 表单输入 | 更新状态 |
| `onSubmit` | 表单提交 | 校验并新增任务 |
| `onClick` | 删除按钮 | 更新任务数组 |
| `onChange` select | 状态下拉框 | 更新任务状态 |
| `useEffect` | 浏览器缓存同步 | 读取或写入外部存储 |

基本原则：

```text
事件处理动作：立即处理用户操作
useState：保存组件需要渲染的数据
useEffect：同步外部系统或执行生命周期操作
props callbacks：让子组件通知父组件
不可变更新：保留 React 状态更新语义
```

## 11. Day 4 自检题

回答以下问题，可以确认是否真正理解本次内容：

1. 为什么新增任务使用函数式更新而不是直接 `tasks.push(...)`？
2. 受控输入中，数据发生变化的完整流程是什么？
3. 为什么删除任务使用 `filter` 而不是 `splice`？
4. `moveTask` 为什么会同时保证原数组不变？
5. `useEffect` 的依赖数组会怎样影响执行？
6. 为什么保存缓存前需要 `isHydrated`？
7. `localStorage` 保存和读取时为什么要使用 JSON？
8. `TaskCard` 如何通知父组件删除任务？
9. `unknown` 类型的数据为什么不能直接当成 `Task[]` 使用？
10. Java 中哪个概念最接近 props 和回调？

## 12. 验证清单

- 新增任务后出现在待办列
- 删除任务后对应卡片消失
- 修改状态下拉框后任务移动到对应列
- 刷新页面后任务仍然存在
- 清空浏览器缓存后恢复为初始示例任务
- `npx tsc --noEmit` 通过
- `npm run lint` 无新增错误
- `npm run build` 通过
