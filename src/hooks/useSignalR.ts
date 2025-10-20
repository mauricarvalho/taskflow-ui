import { useEffect } from "react";
import * as signalR from "@microsoft/signalr";
import toast from "react-hot-toast";
import { type TaskItem } from "../api/taskService";

export function useSignalR(onTaskChanged: (type: string, payload: any) => void) {
  useEffect(() => {
    // define an inner async function (so useEffect stays sync)
    const connect = async () => {
      const connection = new signalR.HubConnectionBuilder()
        .withUrl("http://localhost:5128/hubs/tasks")
        .withAutomaticReconnect()
        .configureLogging(signalR.LogLevel.Information)
        .build();

      connection.on("TaskCreated", (task: TaskItem) => {
        toast.success(`Task created: ${task.title}`);
        onTaskChanged("created", task);
      });

      connection.on("TaskUpdated", (task: TaskItem) => {
        toast(`Task updated: ${task.title}`, { icon: "🟡" });
        onTaskChanged("updated", task);
      });

      connection.on("TaskDeleted", (id: string) => {
        toast.error("Task deleted");
        onTaskChanged("deleted", id);
      });

      try {
        await connection.start();
        console.log("✅ Connected to SignalR hub");
      } catch (err) {
        console.error("❌ SignalR connection error:", err);
      }

      // return cleanup to stop connection on unmount
      return () => {
        connection.stop();
        console.log("🛑 SignalR disconnected");
      };
    };

    // call the async function
    const cleanupPromise = connect();

    // ensure cleanup works if component unmounts before connection resolves
    return () => {
      cleanupPromise.then((cleanup) => cleanup && cleanup());
    };
  }, [onTaskChanged]);
}
