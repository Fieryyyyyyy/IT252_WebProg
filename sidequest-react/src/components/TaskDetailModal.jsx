function getModalBadgeClass(priority) {
  if (priority === "High Priority") return "bg-brandDanger text-white";
  if (priority === "Routine") return "bg-brandSuccess text-slate-800";
  if (priority === "Completed") return "bg-slate-200 text-slate-600";
  return "bg-brandWarning text-slate-800";
}

export default function TaskDetailModal({ task, onClose, onCompleteTask }) {
  if (!task) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100 dark:border-slate-700">
        <div className="bg-brandDark text-white p-6 flex items-start justify-between">
          <div>
            <span
              className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${getModalBadgeClass(
                task.priority
              )}`}
            >
              {task.priority}
            </span>
            <h3 className="text-xl font-bold mt-2">{task.title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Category: {task.category || "General Task"}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition text-lg"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div className="p-6 space-y-4 text-sm">
          <div className="p-4 bg-brandSuccess/20 border border-brandSuccess/50 rounded-xl flex items-start gap-3">
            <div className="p-2 bg-brandSuccess rounded-lg text-slate-800 font-bold">
              <i className="fa-solid fa-heart-pulse"></i>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 dark:text-white">
                Task Purpose
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                {task.purpose}
              </p>
            </div>
          </div>

          <div className="p-4 bg-brandDanger/10 border border-brandDanger/30 rounded-xl flex items-start gap-3">
            <div className="p-2 bg-brandDanger text-white rounded-lg font-bold">
              <i className="fa-solid fa-triangle-exclamation"></i>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 dark:text-white">
                Consequence (If Skipped)
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-relaxed">
                {task.consequence}
              </p>
            </div>
          </div>

          <div className="p-4 bg-brandWarning/40 border border-brandWarning rounded-xl flex items-start gap-3">
            <div className="p-2 bg-amber-500 text-white rounded-lg font-bold">
              <i className="fa-solid fa-gift"></i>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 dark:text-white">
                Completion Reward
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 font-semibold">
                +{task.xp} XP &bull; +{task.qc} QC &bull; Streak Preserved
              </p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900 px-6 py-4 border-t border-slate-100 dark:border-slate-700 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-slate-800 text-xs font-bold transition"
          >
            Close
          </button>
          <button
            type="button"
            disabled={task.completed}
            onClick={() => {
              onCompleteTask(task.id);
              onClose();
            }}
            className={`px-5 py-2.5 bg-brandAccent1 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2 ${
              task.completed
                ? "opacity-50 cursor-not-allowed"
                : "hover:bg-slate-700"
            }`}
          >
            <i className="fa-solid fa-check"></i>
            <span>
              {task.completed ? "Task Already Completed" : "Mark as Completed"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}