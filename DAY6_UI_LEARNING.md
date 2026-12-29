# TaskPilot Day 6:shadcn/ui、Base UI 与空状态

## 1. 本次目标

- 在新增任务表单中使用项目的 `Input` 和 `Button` UI 组件
- 在任务卡片中使用带语义变体的删除按钮
- 将空列提示整理成可复用、可访问的 `EmptyState`
- 理解 shadcn 风格组件如何封装底层交互原语和 Tailwind 样式

## 2. shadcn/ui 是什么

shadcn/ui 的核心方式不是只安装一个黑盒组件库，而是把组件源代码添加到项目中，由项目自己维护和修改。

本项目使用 `components.json` 配置的 `base-nova` 风格和 Base UI 原语。当前已有的 [components/ui/button.tsx](components/ui/button.tsx) 展示了这个结构：

```text
Base UI Button 原语
       ↓
项目自己的 Button 包装器
       ↓
variant / size / Tailwind class
       ↓
业务表单和任务卡片
```

使用这种模式时：

- 底层原语负责基础交互行为和语义
- 本地 UI 组件统一视觉、变体和默认属性
- 业务组件组合 UI 组件实现具体功能
- 组件代码属于项目，可以直接检查和调整

不要把 shadcn 组件误解为“不能修改的第三方黑盒”。它们是项目代码的一部分，但应遵循统一的 API 和设计约定。

## 3. Button 的封装和变体

相关文件：

- [components/ui/button.tsx](components/ui/button.tsx)
- [components/add-task-form.tsx](components/add-task-form.tsx)
- [components/task-card.tsx](components/task-card.tsx)

表单提交：

```tsx
<Button type="submit" size="lg">
  添加
</Button>
```

删除操作：

```tsx
<Button
  type="button"
  variant="destructive"
  size="sm"
  onClick={() => onDelete(task.id)}
>
  删除
</Button>
```

Button 将底层原语的 props 和视觉配置统一起来：

- `type` 保留 HTML button 的行为，例如 submit 或 button
- `variant` 描述语义外观，例如 `default`、`destructive`
- `size` 控制尺寸，例如 `sm`、`lg`
- 所有业务操作仍然通过标准 React 事件回调执行

`destructive` 是视觉语义提示，不是删除确认或权限保护。真正的业务安全仍需在事件处理和数据层实现。

## 4. Input 包装器和受控表单

相关文件：[components/ui/input.tsx](components/ui/input.tsx)

本项目把 Base UI Input 原语包装成项目自己的 Input：

```tsx
<Input
  id="new-task-title"
  type="text"
  value={title}
  onChange={(event) => setTitle(event.target.value)}
  placeholder="输入新任务标题"
/>
```

Input 组件负责统一：

- 高度、圆角、边框和 placeholder 颜色
- 聚焦时的边框和 ring 样式
- disabled 和 aria-invalid 状态
- `data-slot="input"`，便于项目的样式或工具识别组件

而表单仍负责业务状态：

```text
用户输入
  → onChange
  → setTitle
  → title state 更新
  → value prop 更新输入框
```

UI 包装器没有接管表单状态，这就是“视觉封装”和“业务逻辑”分离。

表单还使用隐藏 label：

```tsx
<label htmlFor="new-task-title" className="sr-only">
  新任务标题
</label>
```

`sr-only` 将标签视觉隐藏但保留给屏幕阅读器，提升无障碍可理解性。Placeholder 是输入提示，不能完全代替 label。

## 5. 空状态与条件渲染

相关文件：

- [components/ui/empty-state.tsx](components/ui/empty-state.tsx)
- [components/task-column.tsx](components/task-column.tsx)

列组件根据任务数量选择渲染空状态或任务卡片：

```tsx
{tasks.length === 0 ? (
  <EmptyState
    title="暂无任务"
    description="添加任务或将其他任务移动到此列。"
  />
) : (
  <div>
    {tasks.map((task) => (
      <TaskCard key={task.id} task={task} />
    ))}
  </div>
)}
```

这个条件表达的是 UI 状态：

```text
tasks.length === 0 → 展示空状态
tasks.length > 0   → 展示卡片列表
```

`EmptyState` 接收标题和描述，通过 props 复用展示结构；它不保存业务状态，也不知道任务如何新增或移动。

`role="status"` 表示内容是状态信息，可供辅助技术识别；装饰性图标使用 `aria-hidden="true"`，避免屏幕阅读器重复朗读无意义图形。

## 6. 组件职责与 Java 类比

| 组件 | 职责 | Java 类比 |
|---|---|---|
| `Input` | 统一输入框视觉和底层属性 | 通用表单控件 / UI 基类 |
| `Button` | 统一按钮变体、尺寸和样式 | 通用按钮组件 |
| `EmptyState` | 展示无数据状态 | 可复用的空列表 View |
| `AddTaskForm` | 管理输入状态、校验和提交 | 带状态的表单 View/Controller |
| `TaskColumn` | 根据任务数量选择空状态或列表 | 组合多个 View 的页面组件 |

类比的重点是职责拆分，不是说 React 组件就是 Java 类。React 组件通常是函数，UI 根据 props 和 state 重新计算。

## 7. 常见误区

1. **把视觉 variant 当成业务安全。**  
   红色 `destructive` 按钮只是样式语义，不会自动确认删除、鉴权或回滚。

2. **在 Input UI 组件中保存具体表单的 title。**  
   UI 组件应负责输入框呈现；具体表单状态仍由 `AddTaskForm` 管理，才方便复用。

3. **用 placeholder 代替 label。**  
   Placeholder 输入内容后会消失，也不适合替代可访问名称。

4. **把空状态逻辑写成隐藏文字或空白区域。**  
   用户需要知道当前没有数据，以及接下来可以做什么。

5. **为每个按钮复制一整套 Tailwind 类。**  
   Button wrapper 用变体集中管理常见样式，业务调用点只表达用途。

6. **把 shadcn 组件当成完整 UI 框架。**  
   需要理解和维护项目里实际生成的组件代码、底层原语与 CSS 类。

## 8. 自检题

1. 为什么本项目的 Button 同时有 `variant`、`size` 和原生 `type`？
2. 点击 `variant="destructive"` 会自动执行确认或权限检查吗？
3. 为什么 Input UI 包装器不管理 `title` state？
4. `value` 和 `onChange` 如何构成受控输入？
5. 为什么屏幕阅读器需要 label，即使已经有 placeholder？
6. `tasks.length === 0` 时，React 是如何决定显示哪个分支的？
7. `EmptyState` 为什么只接收标题和描述，不负责新增任务？
8. `role="status"` 和 `aria-hidden="true"` 各自表达什么？

## 9. 验证清单

- 新增任务输入框使用统一 Input 样式
- 表单提交按钮使用 `Button`
- 删除按钮使用 `Button` 的 destructive 变体
- 空列显示图标、标题和操作提示
- 非空列仍展示所有任务卡片
- 输入、提交、删除行为保持不变
- `npx tsc --noEmit` 通过
- `npm run lint` 无新增错误
- `npm run build` 通过
