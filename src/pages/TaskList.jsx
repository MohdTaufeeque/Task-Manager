import { useEffect, useState } from "react";
import TaskItem from "../components/TaskItem.jsx";

export default function TaskList() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem("tasks");
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDesc = description.trim();
    if (!trimmedTitle) {
      alert("Title cannot be empty.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: trimmedTitle,
      description: trimmedDesc || "No description",
      done: false,
    };

    setTasks((prev) => [newTask, ...prev]);
    setTitle("");
    setDescription("");
  };

  const toggleDone = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const total = tasks.length;
  const completed = tasks.filter((t) => t.done).length;

  return (
    <section className="task-list-container">
      <form className="add-form" onSubmit={addTask}>
        <input
          type="text"
          placeholder="Task title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Task description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <div className="stats">
        <span>Total: {total}</span>
        <span>Completed: {completed}</span>
      </div>

      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={() => toggleDone(task.id)}
            onDelete={() => deleteTask(task.id)}
          />
        ))}
        {tasks.length === 0 && <p>No tasks yet. Add one!</p>}
      </ul>
    </section>
  );
}
