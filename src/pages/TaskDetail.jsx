import { useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function TaskDetail() {
  const { id } = useParams();

  const [task] = useState(() => {
    try {
      const raw = localStorage.getItem("tasks");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.find((t) => String(t.id) === String(id)) || null;
      }
    } catch {
      return null;
    }
    return null;
  });

  if (!task) {
    return (
      <div>
        <h2>Task not found</h2>
        <Link to="/">Back</Link>
      </div>
    );
  }

  return (
    <article className="task-detail">
      <h2>
        {task.title} {task.done ? "✅" : ""}
      </h2>
      <p>{task.description}</p>
      <p><strong>ID:</strong> {task.id}</p>
      <p><strong>Status:</strong> {task.done ? "Completed" : "Pending"}</p>
      <Link to="/">← Back to list</Link>
    </article>
  );
}
