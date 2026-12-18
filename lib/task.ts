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
function findById<T extends {id: string}> (items: T[], id: string): T | undefined {
    return items.find((item) => item.id === id);
}

function getAssigneeName(task: Task): string {
    return task.assignee?.name?? "未分配";
}

function fakeFetchTasks(): Promise<Task[]> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                {
                    id: "1",
                    title: "learn type script",
                    status: "todo",
                    createdAt: "2026-12-17"
                },
                 {
                    id: "2",
                    title: "learn AI",
                    status: "doing",
                    createdAt: "2026-12-17"
                },
                 {
                    id: "3",
                    title: "learn day1",
                    status: "done",
                    createdAt: "2026-12-17"
                },
            ]);
        }, 500)
    });
}

async function main(): Promise<void> {
    try {
        const tasks = await fakeFetchTasks();
        const groupedTasks = groupByStatus(tasks);
        console.log("grouped result: ", groupedTasks)
        const countStatus = countByStatus(tasks);
        console.log("countStatus: ", countStatus)
        const movedTasks = moveTask(tasks, "1", "doing")
        console.log("movedTasks: ", movedTasks)

    } catch (error) {
        console.error("fakeFetchTasks error: ", error)
    }
    
}

function moveTask(tasks: Task[], id: string, newStatus: TaskStatus): Task[] {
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

function countByStatus(tasks: Task[]): Record<TaskStatus, number> {
    const result: Record<TaskStatus, number> = {
        todo: 0,
        doing: 0,
        done: 0,
    }

    for(const task of tasks) {
        result[task.status]++;
    }

    return result;
}