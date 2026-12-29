"use client";

import { useState } from "react";
import type { Task } from "../lib/task";
import TaskBoard from "./task-board";
import AddTaskForm from "./add-task-form";

interface KanbanBoardProps {
  initialTasks: Task[];
}

export default function KanbanBoard({ initialTasks }: KanbanBoardProps) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const handleAdd = (title: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      status: "todo",
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

  return (
    <div>
      <AddTaskForm onAdd={handleAdd} />
      <TaskBoard tasks={tasks} />
    </div>
  );
}
