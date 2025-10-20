import React, { useEffect, useState, useCallback } from "react";
import { Toaster } from "react-hot-toast";
import { taskService, type TaskItem } from "./api/taskService";
import { useSignalR } from "./hooks/useSignalR";
import { TaskForm } from "./components/TaskForm";
import { TaskList } from "./components/TaskList";

const App: React.FC = () => {
  const [tasks, setTasks] = useState<TaskItem[]>([]);

  useEffect(() => {
    taskService.getAll().then(setTasks);
  }, []);

  const onTaskChanged = useCallback((type: string, payload: any) => {
    if (type === "created") setTasks((prev) => [...prev, payload]);
    if (type === "updated")
      setTasks((prev) => prev.map((t) => (t.id === payload.id ? payload : t)));
    if (type === "deleted")
      setTasks((prev) => prev.filter((t) => t.id !== payload));
  }, []);

  useSignalR(onTaskChanged);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center py-10">
      <div className="bg-white w-full max-w-md rounded-xl shadow-lg p-6">
        <h1 className="text-3xl font-extrabold text-blue-600 flex items-center gap-2 mb-6">
          <span>📋</span> TaskFlow
        </h1>

        <TaskForm onCreated={() => {}} />

        <TaskList
          tasks={tasks}
          onUpdate={(t) => setTasks((p) => p.map((x) => (x.id === t.id ? t : x)))}
          onDelete={(id) => setTasks((p) => p.filter((t) => t.id !== id))}
        />
      </div>

      <Toaster position="bottom-right" />
    </div>
  );
};

export default App;
