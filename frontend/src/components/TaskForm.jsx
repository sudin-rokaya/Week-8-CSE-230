import { useState, useEffect } from "react";

function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");

    useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description || "");
            setDueDate(editingTask.dueDate?.split("T")[0]);
        } else {
            setTitle("");
            setDescription("");
            setDueDate("");
        }
    }, [editingTask]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ title, description, dueDate });

        if (!editingTask) {
            setTitle("");
            setDescription("");
            setDueDate("");
        }
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <h2>{editingTask ? "Edit Task" : "Create Task"}</h2>

            <label htmlFor="task-title">Title</label>
            <input
                id="task-title"
                type="text"
                placeholder="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />

            <label htmlFor="task-description">Description</label>
            <textarea
                id="task-description"
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <label htmlFor="task-due">Due Date</label>
            <input
                id="task-due"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                required
            />

            <div className="task-form-actions">
                <button type="submit" className="btn btn-primary">
                    {editingTask ? "Update Task" : "Create Task"}
                </button>

                {editingTask && (
                    <button
                        type="button"
                        className="btn btn-cancel"
                        onClick={onCancelEdit}
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default TaskForm;