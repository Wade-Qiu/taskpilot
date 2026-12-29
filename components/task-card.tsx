import type { Task, TaskStatus } from "../lib/task";
import { Button } from "./ui/button";

interface TaskCardProps {
  task: Task;
  onDelete?: (id: string) => void;
  onMove?: (id: string, newStatus: TaskStatus) => void;
}

export default function TaskCard({ task, onDelete, onMove }: TaskCardProps) {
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

      <div className="mt-3 flex items-center gap-2">
        {onMove && (
          <select
            value={task.status}
            onChange={(event) =>
              onMove(task.id, event.target.value as TaskStatus)
            }
            aria-label={`移动任务：${task.title}`}
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm text-gray-700"
          >
            <option value="todo">待办</option>
            <option value="doing">进行中</option>
            <option value="done">已完成</option>
          </select>
        )}

        {onDelete && (
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => onDelete(task.id)}
          >
            删除
          </Button>
        )}
      </div>
    </div>
  );
}