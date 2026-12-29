import KanbanBoard from "../components/kanban-board";
import type { Task } from "../lib/task";

const sampleTasks: Task[] = [
  {
    id: "1",
    title: "学习 TypeScript 类型",
    status: "todo",
    createdAt: "2026-12-25",
    priority: "high",
    assignee: {
      name: "Wade",
      email: "wade@example.com",
    },
  },
  {
    id: "2",
    title: "实现 TaskCard",
    status: "todo",
    createdAt: "2026-12-25",
    priority: "medium",
  },
  {
    id: "3",
    title: "实现 TaskColumn",
    status: "doing",
    createdAt: "2026-12-25",
    priority: "high",
    assignee: {
      name: "Qiu",
    },
  },
  {
    id: "4",
    title: "实现 TaskBoard",
    status: "doing",
    createdAt: "2026-12-25",
    priority: "low",
  },
  {
    id: "5",
    title: "完成分组练习",
    status: "done",
    createdAt: "2026-12-25",
    priority: "medium",
    assignee: {
      name: "Wade",
    },
  },
  {
    id: "6",
    title: "预习 React 状态管理",
    status: "done",
    createdAt: "2026-12-25",
  },
];

export default function Home() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">任务看板</h1>
        <p className="mt-1 text-sm text-gray-600">
          管理任务状态；新增和更新会保存在当前浏览器中。
        </p>
      </div>
      <KanbanBoard initialTasks={sampleTasks} />
    </div>
  );
}