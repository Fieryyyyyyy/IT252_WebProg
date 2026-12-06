function getPriorityStyles(priority, completed) {
  if (completed) {
    return {
      border: "border-l-slate-300",
      badge: "bg-slate-200 text-slate-600",
      label: "Completed",
    };
  }
  if (priority === "High Priority") {
    return {
      border: "border-l-brandDanger",
      badge: "bg-brandDanger/20 text-brandDanger",
      label: priority,
    };
  }
  if (priority === "Routine") {
    return {
      border: "border-l-brandSuccess",
      badge: "bg-brandSuccess/40 text-slate-800",
      label: priority,
    };
  }
  return {
    border: "border-l-brandAccent1",
    badge: "bg-brandWarning text-slate-800",
    label: priority,
  };
}

export default function TaskCard({ task, onToggleComplete, onViewDetails }) {
  const { id, title, priority, schedule, completed } = task;
  const styles = getPriorityStyles(priority, completed);

  return (
    <div
      className={`card-glass rounded-xl border border-slate-200/80 dark:border-slate-700/80 p-5 shadow-sm hover:shadow-md transition flex items-center justify-between gap-4 border-l-4 ${
        styles.border
      } ${completed ? "opacity-75" : ""}`}
    >
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggleComplete(id)}
          className="w-5 h-5 rounded border-slate-300 text-brandAccent1 focus:ring-brandAccent1 cursor-pointer"
        />
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h5
              onClick={() => onViewDetails(task)}
              className={`font-bold text-base cursor-pointer hover:underline ${
                completed
                  ? "text-slate-500 dark:text-slate-400 line-through"
                  : "text-slate-800 dark:text-white"
              }`}
            >
              {title}
            </h5>
            <span
              className={`${styles.badge} font-bold text-xs px-2 py-0.5 rounded-full`}
            >
              {styles.label}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
            <i
              className={`${
                completed
                  ? "fa-regular fa-circle-check text-brandSuccess"
                  : "fa-regular fa-clock"
              } mr-1`}
            ></i>
            {schedule}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onViewDetails(task)}
        className="px-4 py-2 bg-slate-100 dark:bg-slate-700 dark:text-slate-200 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg transition flex items-center gap-1.5 shrink-0"
      >
        <i className="fa-solid fa-circle-info text-brandAccent1"></i> View Details
      </button>
    </div>
  );
}