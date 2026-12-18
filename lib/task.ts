export type TaskStatus = "todo" | "doing" | "done";
export type Priority = "low" | "medium" | "high";

export interface Assignee {
  name: string;
  email?: string;
}

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: string;
  priority?: Priority;
  assignee?: Assignee;
}

export function groupByStatus(tasks: Task[]): Record<TaskStatus, Task[]> {
  const result: Record<TaskStatus, Task[]> = { todo: [], doing: [], done: [] };
  for (const task of tasks) {
    result[task.status].push(task);
  }
  return result;
}

export function moveTask(tasks: Task[], id: string, newStatus: TaskStatus): Task[] {
    return tasks.map((task) => {

        if (task.id === id) {

            return {
                ...task,
                status: newStatus
            };
        }
        return task;
    })
}
