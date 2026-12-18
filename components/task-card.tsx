import type { Task } from "../lib/task";

interface TaskCardProps {
    task: Task;
    onDelete?: (id: string) => void;
}

export default function TaskCard({ task, onDelete }: TaskCardProps) {
    return (
        <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <h3 className="text-base font-semibold text-gray-900">
        {task.title}
      </h3>

      <div className="mt-2 space-y-1 text-sm text-gray-600">
        <p>
          优先级：
          {task.priority ?? "无"}
        </p>

        <p>
          负责人：
          {task.assignee?.name ?? "未分配"}
        </p>
      </div>

      {onDelete && (
        <button
          type="button"
          onClick={() => onDelete(task.id)}
          className="mt-3 rounded-md bg-red-500 px-3 py-1 text-sm text-white hover:bg-red-600"
        >
          删除
        </button>
      )}
    </div>
    );
}