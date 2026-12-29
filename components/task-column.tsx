import type { Task, TaskStatus } from "../lib/task";
import TaskCard from "./task-card";

interface TaskColumnProps {
  title: string;
  tasks: Task[];
  onDelete: (id: string) => void;
  onMove: (id: string, newStatus: TaskStatus) => void;
}

export default function TaskColumn({
  title,
  tasks,
  onDelete,
  onMove,
}: TaskColumnProps) {
  return (
    <section className="flex w-full min-w-0 flex-col rounded-xl bg-gray-100 p-4">
      <h2 className="mb-3 text-lg font-bold text-gray-800">
        {title} ({tasks.length})
      </h2>

      {tasks.length === 0 ? (
        <p className="rounded-md border border-dashed border-gray-300 p-4 text-center text-sm text-gray-500">
          暂无任务
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onMove={onMove}
            />
          ))}
        </div>
      )}
    </section>
  );
}