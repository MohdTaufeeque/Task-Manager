import { Link } from "react-router-dom";

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task-item">
      <div className="task-main">
        <input
          type="checkbox"
          checked={task.done}
          onChange={onToggle}
          aria-label={`Toggle ${task.title}`}
        />
        <Link to={`/task/${task.id}`} className="task-title">
          <span className={task.done ? "done" : ""}>{task.title}</span>
        </Link>
      </div>
      <div className="task-actions">
        <button onClick={onToggle}>{task.done ? "Undo" : "Done"}</button>
        <button onClick={onDelete} className="danger">Delete</button>
      </div>
    </li>
  );
}
