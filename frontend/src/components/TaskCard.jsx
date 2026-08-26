function TaskCard({ task, onEdit, onDelete, onToggleComplete }) {
    return (
        <div className={`task-card ${task.isCompleted ? "task-completed" : ""}`}>
            {task.isCompleted && <span className="completed-stamp">Done</span>}

            <div className="task-card-header">
                <input
                    type="checkbox"
                    checked={task.isCompleted}
                    onChange={() => onToggleComplete(task)}
                    aria-label="Mark task complete"
                />
                <h3>{task.title}</h3>
            </div>

            <p className="task-description">{task.description}</p>

            <p className="task-due">
                <strong>Due:</strong>{" "}
                {new Date(task.dueDate).toLocaleDateString()}
            </p>

            <div className="task-actions">
                <button className="btn btn-edit" onClick={() => onEdit(task)}>
                    Edit
                </button>
                <button className="btn btn-delete" onClick={() => onDelete(task._id)}>
                    Delete
                </button>
            </div>
        </div>
    );
}

export default TaskCard;