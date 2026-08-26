import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import TaskSkeleton from "../components/TaskSkeleton";
import Notification from "../components/Notification";

function Dashboard() {
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingTask, setEditingTask] = useState(null);
    const [error, setError] = useState("");

    const showError = (message) => setError(message);

    // GET TASKS
    const fetchTasks = async () => {
        try {
            setLoading(true);
            const response = await api.get("/tasks");

            // TEMP: artificial delay to screenshot the loading skeleton (Figure 7)
            // REMOVE THIS LINE before final commit/submission
            await new Promise((resolve) => setTimeout(resolve, 2000));

            setTasks(response.data.data);
        } catch (err) {
            showError(
                err.response?.data?.message || "Failed to load tasks. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // CREATE TASK
    const createTask = async (taskData) => {
        try {
            const response = await api.post("/tasks", taskData);
            setTasks([response.data.data, ...tasks]);
        } catch (err) {
            showError(
                err.response?.data?.message || "Failed to create task. Please try again."
            );
        }
    };

    // UPDATE TASK (edit form)
    const updateTask = async (taskData) => {
        try {
            const response = await api.put(`/tasks/${editingTask._id}`, taskData);
            setTasks(
                tasks.map((task) =>
                    task._id === editingTask._id ? response.data.data : task
                )
            );
            setEditingTask(null);
        } catch (err) {
            showError(
                err.response?.data?.message || "Failed to update task. Please try again."
            );
        }
    };

    // TOGGLE isCompleted DIRECTLY FROM THE CARD
    const toggleComplete = async (task) => {
        try {
            const response = await api.put(`/tasks/${task._id}`, {
                isCompleted: !task.isCompleted
            });
            setTasks(
                tasks.map((t) => (t._id === task._id ? response.data.data : t))
            );
        } catch (err) {
            showError(
                err.response?.data?.message || "Failed to update task status."
            );
        }
    };

    // DELETE TASK — only remove from state after server confirms
    const deleteTask = async (id) => {
        const confirmed = window.confirm("Delete task?");
        if (!confirmed) return;

        try {
            await api.delete(`/tasks/${id}`);
            setTasks(tasks.filter((task) => task._id !== id));
        } catch (err) {
            showError(
                err.response?.data?.message || "Failed to delete task. Please try again."
            );
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <div className="dashboard">
            <Notification
                message={error}
                type="error"
                onClose={() => setError("")}
            />

            <div className="dashboard-header">
                <h1>Welcome, {user?.name}</h1>
                <button className="btn btn-logout" onClick={handleLogout}>
                    Logout
                </button>
            </div>

            <TaskForm
                editingTask={editingTask}
                onSubmit={editingTask ? updateTask : createTask}
                onCancelEdit={() => setEditingTask(null)}
            />

            <h2>Tasks</h2>

            {loading ? (
                <TaskSkeleton count={4} />
            ) : tasks.length === 0 ? (
                <p className="empty-state">No tasks yet — add one above.</p>
            ) : (
                <div className="task-grid">
                    {tasks.map((task) => (
                        <TaskCard
                            key={task._id}
                            task={task}
                            onEdit={setEditingTask}
                            onDelete={deleteTask}
                            onToggleComplete={toggleComplete}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Dashboard;