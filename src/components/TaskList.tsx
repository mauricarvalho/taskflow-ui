import React from "react";
import { taskService, type TaskItem } from "../api/taskService";

interface TaskListProps {
  tasks: TaskItem[];
  onUpdate: (task: TaskItem) => void;
  onDelete: (id: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onUpdate, onDelete }) => {
  const toggle = async (task: TaskItem) => {
    const updated = await taskService.update(task.id!, {
      ...task,
      isCompleted: !task.isCompleted,
    });
    onUpdate(updated);
  };

  const remove = async (id: string) => {
    await taskService.delete(id);
    onDelete(id);
  };

  if (!tasks.length)
    return <p className="text-gray-500 text-center">No tasks yet. Add one!</p>;

  return (
    <ul className="space-y-2">
      {tasks.map((task) => (
        <li
          key={task.id}
          className="flex items-center justify-between border border-gray-200 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-all"
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={task.isCompleted}
              onChange={() => toggle(task)}
              className="w-4 h-4 accent-blue-600"
            />
            <span
              className={
                task.isCompleted
                  ? "line-through text-gray-500"
                  : "text-gray-800 font-medium"
              }
            >
              {task.title}
            </span>
          </div>
          <button
            onClick={() => remove(task.id!)}
            className="text-red-500 hover:text-red-700"
          >
            🗑
          </button>
        </li>
      ))}
    </ul>
  );
};
