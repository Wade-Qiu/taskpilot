import { resolve } from "path";

console.log("hello ts");
const title: string = "写周报";   // 显式标注
const count = 3;                   // 自动推断为 number
let done = false;                  // boolean
const ids = ["a", "b"];  // 数组,也可以写 Array<string>
console.log(ids);

type TaskStatus = "todo" | "doing" | "done";
type Priority = "low" | "medium" | "high";

interface Assignee {
    name: string;
    email?: string;
}

interface Task {
    id: string;
    title: string;
    status: TaskStatus;
    createAt: string;
    priority?: Priority;
    assignee?: Assignee;
}

function groupByStatus(tasks: Task[]): Record<TaskStatus, Task[]> {
    const result: Record<TaskStatus, Task[]> = {
        todo: [],
        doing: [],
        done: []
    }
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
                    createAt: "2026-12-17"
                },
                 {
                    id: "2",
                    title: "learn AI",
                    status: "doing",
                    createAt: "2026-12-17"
                },
                 {
                    id: "3",
                    title: "learn day1",
                    status: "done",
                    createAt: "2026-12-17"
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

main();