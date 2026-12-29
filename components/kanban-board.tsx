"use client";

import { useEffect, useState } from "react";
import { moveTask, type Task, type TaskStatus } from "../lib/task";
import TaskBoard from "./task-board";
import AddTaskForm from "./add-task-form";

interface KanbanBoardProps {
  initialTasks: Task[];
}

const TASKS_STORAGE_KEY = "taskpilot.tasks";

function isStoredTask(value: unknown): value is Task {
  if (!value || typeof value !== "object") {
    return false;
  }

  const task = value as Partial<Task>;
  return (
    typeof task.id === "string" &&
    typeof task.title === "string" &&
    typeof task.createdAt === "string" &&
    (task.status === "todo" ||
      task.status === "doing" ||
      task.status === "done")
  );
}

export default function KanbanBoard({ initialTasks }: KanbanBoardProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const hydrationTimer = window.setTimeout(() => {
      try {
        const storedTasks = window.localStorage.getItem(TASKS_STORAGE_KEY);

        if (storedTasks) {
          const parsedTasks: unknown = JSON.parse(storedTasks);
          if (Array.isArray(parsedTasks) && parsedTasks.every(isStoredTask)) {
            setTasks(parsedTasks);
          }
        }
      } catch (error) {
        console.error("读取任务失败：", error);
      } finally {
        setIsHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(hydrationTimer);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    try {
      window.localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error("保存任务失败：", error);
    }
  }, [isHydrated, tasks]);

  const handleAdd = (title: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      status: "todo",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  const handleDelete = (id: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== id));
  };

  const handleMove = (id: string, newStatus: TaskStatus) => {
    setTasks((prevTasks) => moveTask(prevTasks, id, newStatus));
  };

  return (
    <div>
      <AddTaskForm onAdd={handleAdd} />
      <TaskBoard tasks={tasks} onDelete={handleDelete} onMove={handleMove} />
    </div>
  );
}
