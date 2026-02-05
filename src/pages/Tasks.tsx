import API from "../services/api";
import { useEffect, useState } from "react";

interface Task {
  title: string;
  priority: string;
  status: string;
}

export default function Tasks() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    API.get("/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.error(err));
  }, []);

  const completed = tasks.filter((t) => t.status === "completed").length;
  const pending = tasks.length - completed;

  return (
    <div>
      <h2>Tasks Dashboard</h2>

      <div>
        <p>Total: {tasks.length}</p>
        <p>Completed: {completed}</p>
        <p>Pending: {pending}</p>
      </div>

      <div>
        {tasks.map((t, i) => (
          <div key={i}>
            {t.title} – {t.priority} – {t.status}
          </div>
        ))}
      </div>
    </div>
  );
}