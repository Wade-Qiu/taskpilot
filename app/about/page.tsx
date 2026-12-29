import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "项目介绍",
  description: "了解 TaskPilot 的学习目标与当前技术实践。",
};

export default function AboutPage() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-2xl font-bold text-gray-900">关于 TaskPilot</h1>
      <p className="mt-3 leading-7 text-gray-700">
        TaskPilot 是一个用于练习现代前端开发与 AI 应用的任务看板项目。
        当前阶段使用 React 状态管理任务，并通过浏览器本地存储保留数据。
      </p>

      <section className="mt-8 rounded-xl border border-gray-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-gray-900">当前学习内容</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-gray-700">
          <li>Next.js App Router 的文件路由与共享布局</li>
          <li>Server Component 与 Client Component 的职责边界</li>
          <li>Tailwind CSS 响应式网格布局</li>
        </ul>
      </section>
    </article>
  );
}
