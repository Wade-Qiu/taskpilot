import type { Task, TaskStatus } from "../lib/task";
import { groupByStatus } from "../lib/task";
import TaskColumn from "./task-column";

interface TaskBoardProps {
  tasks: Task[];
  onDelete: (id: string) => void;
  onMove: (id: string, newStatus: TaskStatus) => void;
}

const columnConfig: { status: TaskStatus; title: string }[] = [
  { status: "todo", title: "待办" },
  { status: "doing", title: "进行中" },
  { status: "done", title: "已完成" },
];

export default function TaskBoard({ tasks, onDelete, onMove }: TaskBoardProps) {
  const groupedTasks = groupByStatus(tasks);

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {columnConfig.map((column) => (
        <TaskColumn
          key={column.status}
          title={column.title}
          tasks={groupedTasks[column.status]}
          onDelete={onDelete}
          onMove={onMove}
        />
      ))}
    </div>
  );
}
