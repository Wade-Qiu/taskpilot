import type { Task, TaskStatus } from "../lib/task";
import { groupByStatus } from "../lib/task";
import TaskColumn from "./task-column";

interface TaskBoardProps {
  tasks: Task[];
}

const columnConfig: { status: TaskStatus; title: string }[] = [
  { status: "todo", title: "待办" },
  { status: "doing", title: "进行中" },
  { status: "done", title: "已完成" },
];

export default function TaskBoard({ tasks }: TaskBoardProps) {
  const groupedTasks = groupByStatus(tasks);

  return (
    <div className="flex gap-4 overflow-x-auto p-4">
      {columnConfig.map((column) => (
        <TaskColumn
          key={column.status}
          title={column.title}
          tasks={groupedTasks[column.status]}
        />
      ))}
    </div>
  );
}
