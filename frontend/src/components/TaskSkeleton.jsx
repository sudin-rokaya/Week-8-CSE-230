function TaskSkeleton({ count = 4 }) {
    return (
        <div className="task-grid">
            {Array.from({ length: count }).map((_, i) => (
                <div className="task-card skeleton-card" key={i}>
                    <div className="skeleton-line skeleton-title" />
                    <div className="skeleton-line skeleton-text" />
                    <div className="skeleton-line skeleton-text short" />
                    <div className="skeleton-line skeleton-date" />
                </div>
            ))}
        </div>
    );
}

export default TaskSkeleton;