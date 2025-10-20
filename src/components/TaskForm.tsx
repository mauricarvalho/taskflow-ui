import React, { useState } from "react";
import { taskService, type TaskItem } from "../api/taskService";

interface TaskFormProps {
  onCreated: (task: TaskItem) => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({ onCreated }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = await taskService.create({ title, isCompleted: false });
    setTitle("");
    onCreated(newTask);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        placeholder="Add a new task..."
        className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring focus:ring-blue-200 outline-none"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all"
      >
        Add
      </button>
    </form>
  );
};
