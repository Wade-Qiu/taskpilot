# TaskPilot Day 5:App Router、Server/Client Component 与 Tailwind 布局

## 1. 本次目标

- 使用 App Router 文件结构创建第二个页面 `/about`
- 在根布局中添加所有路由共享的导航和页面容器
- 用 Next.js `Link` 在页面间导航
- 保持页面为 Server Components，把交互留在 Client Component
- 用 Tailwind CSS 创建桌面三列、窄屏单列的看板

## 2. App Router 文件系统路由

相关文件：

- 首页：[app/page.tsx](app/page.tsx) 对应 `/`
- 项目介绍：[app/about/page.tsx](app/about/page.tsx) 对应 `/about`
- 根布局：[app/layout.tsx](app/layout.tsx) 包裹所有路由

App Router 的路由由 `app/` 下的文件夹和特殊文件共同决定：

```text
app/
├── layout.tsx       → 所有页面共享的根布局
├── page.tsx         → /
└── about/
    └── page.tsx     → /about
```

文件夹表示 URL 路径片段；`page.tsx` 让对应路径成为可访问页面。仅创建普通文件夹还不会自动暴露页面。

和 Java Web 的类比：

```text
app/about/page.tsx ≈ 一个处理 /about 的页面 Controller + View
app/layout.tsx     ≈ 所有页面共用的模板/装饰器
```

这个类比只帮助理解职责，不代表 Next.js 页面就是传统 Java Controller。

## 3. Layout 和 Page 的职责

`layout.tsx` 放多个页面共享的 UI，例如导航、页头和整体容器。Next.js 在路由切换时可以保留共享布局，而只替换当前页面内容。

在根布局中：

```tsx
<header>
  <nav>...</nav>
</header>
<main>{children}</main>
```

`children` 是当前 URL 匹配到的页面内容。访问 `/` 时，它是首页；访问 `/about` 时，它是项目介绍页面。

区分二者：

- **Layout**：跨页面共享的框架
- **Page**：某个具体路由的内容

不要把仅供单个页面使用的内容全部塞进根布局，否则布局会变得难以维护。

## 4. 使用 `Link` 导航

根布局使用 Next.js 的链接组件：

```tsx
import Link from "next/link";

<Link href="/about">项目介绍</Link>
```

`Link` 是 Next.js 对链接导航的封装，支持客户端导航和框架的导航优化。它仍然表达“前往某个 URL”的语义，因此应优先用于普通页面链接。

`useRouter` 更适合代码驱动导航，例如提交完成后跳转；不要为了静态导航按钮而引入客户端状态或路由 Hook。

## 5. Server Component 与 Client Component 的边界

在 App Router 中，页面和布局默认是 Server Components。下面这些文件没有写 `"use client"`，所以默认在服务端组件边界中：

- [app/page.tsx](app/page.tsx)
- [app/about/page.tsx](app/about/page.tsx)
- [app/layout.tsx](app/layout.tsx)

首页把普通任务数据传给客户端看板：

```tsx
<KanbanBoard initialTasks={sampleTasks} />
```

`KanbanBoard` 已声明 `"use client"`，因为它需要 `useState`、`useEffect`、事件回调和 `localStorage`。

数据边界：

```text
Server Component: 生成页面内容和初始任务数据
       ↓ 可序列化 props
Client Component: 接收初始数据，处理交互和浏览器 API
```

这样无需把整个页面都变成 Client Component，可以减少客户端 JavaScript，并把浏览器专属能力限制在需要它的区域。

判断标准：

| 需求 | 常见选择 |
|---|---|
| 只展示静态内容 | Server Component |
| 读取数据库或服务端秘密 | Server Component |
| `useState`、`useEffect`、事件处理 | Client Component |
| `window`、`localStorage` 等浏览器 API | Client Component |

`"use client"` 建立的是客户端模块边界；从该入口导入的组件也会进入客户端模块图。应该把边界放在真正需要交互的较小组件，而不是无差别放到根布局。

## 6. Metadata

根布局提供网站默认标题和标题模板：

```tsx
export const metadata: Metadata = {
  title: {
    default: "TaskPilot",
    template: "%s | TaskPilot",
  },
};
```

About 页面定义自己的 metadata：

```tsx
export const metadata: Metadata = {
  title: "项目介绍",
};
```

路由级标题会与根布局的模板组合，显示为“项目介绍 | TaskPilot”。Metadata 是 Next.js 的路由能力，不需要在组件内部直接手动修改 `<head>`。

## 7. Tailwind 响应式三列布局

看板使用：

```tsx
<div className="grid grid-cols-1 gap-4 md:grid-cols-3">
```

逐段理解：

- `grid`：启用 CSS Grid 布局
- `grid-cols-1`：默认一个网格列，适合较窄屏幕
- `md:grid-cols-3`：达到 Tailwind `md` 断点后切换成三列
- `gap-4`：设置列和行之间的间距

每个列组件使用 `w-full min-w-0`：

- `w-full`：填满当前网格单元
- `min-w-0`：允许网格子项缩小，避免最小内容宽度导致横向溢出

Tailwind 的断点前缀是移动优先的：

```text
grid-cols-1        → 所有尺寸的默认规则
md:grid-cols-3     → 中等及更宽视口覆盖为三列
```

CSS Grid 可以类比为先定义容器的行列规则，再让直接子元素参与网格排布。它和 Flexbox 都是布局工具，但 Grid 更适合同时控制二维行列结构；Flexbox 更适合单方向排列。

## 8. 常见误区

1. **把 `page.tsx` 当成唯一的路由定义。**  
   路径由文件夹结构和 `page.tsx` 的组合决定。

2. **为了能使用 `Link` 就给根布局加 `"use client"`。**  
   `next/link` 可以直接用于 Server Component，不需要将整个根布局变成客户端组件。

3. **在 Server Component 中使用浏览器 API。**  
   `localStorage`、`window` 只能在客户端运行，应留在交互组件及合适的 effect 中。

4. **把所有组件都标记成 `"use client"`。**  
   这会扩大客户端模块边界；静态页面内容通常保留为 Server Component。

5. **桌面三列固定宽度并在手机上强行横向滚动。**  
   响应式布局可以在较窄屏幕下改为单列，让内容自然适配屏幕。

6. **把 Tailwind 断点当成“只在某个宽度生效”。**  
   `md:` 代表在断点及更宽尺寸应用；默认类仍然适用于较窄尺寸。

## 9. Java 类比总结

| Next.js 概念 | 可用来理解的 Java 类比 |
|---|---|
| `app/about/page.tsx` | URL 对应的页面处理入口 |
| `app/layout.tsx` | 所有页面共用的模板 |
| Server Component | 服务端渲染的页面/组件逻辑 |
| Client Component | 需要浏览器交互的前端组件 |
| `Link` | 指向另一个路由的 HTML 链接，并附带框架导航能力 |
| Tailwind class | 在 JSX 元素上声明的样式工具类 |

类比帮助建立直觉；Next.js 的 RSC、路由和渲染行为仍应按 React/Next.js 自己的规则理解。

## 10. 自检题

1. 为什么 `app/about/page.tsx` 对应 `/about`？
2. 根布局的 `{children}` 在访问首页和 About 页时分别是什么？
3. 为什么根布局可以使用 `Link`，却不需要 `"use client"`？
4. 首页为什么可以是 Server Component，同时包含交互式看板？
5. `KanbanBoard` 为什么必须位于 Client Component 边界？
6. `grid-cols-1 md:grid-cols-3` 在窄屏和宽屏分别是什么布局？
7. 根 metadata 的 `template` 和 About 页 metadata 如何组合？
8. 哪些内容适合放共享布局，哪些内容应该留在具体页面？

## 11. 验证清单

- `/` 能打开任务看板
- `/about` 能打开项目介绍
- 两个路由都显示共用导航
- 点击导航后 URL 和页面内容正确变化
- 桌面宽度下看板显示三列
- 窄屏下看板退化为单列
- 页面标题分别包含默认站点名和 About 页面标题
- `npx tsc --noEmit` 通过
- `npm run lint` 无新增错误
- `npm run build` 能生成 `/` 和 `/about`
