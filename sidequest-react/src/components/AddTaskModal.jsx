import { useState } from "react";

export default function AddTaskModal({ isOpen, category, onClose, onAddTask }) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium Priority");
  const [schedule, setSchedule] = useState("");
  const [xp, setXp] = useState(50);
  const [qc, setQc] = useState(100);
  const [purpose, setPurpose] = useState("");
  const [consequence, setConsequence] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const isProject = category === "Project Task";

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    onAddTask({
      title: title.trim(),
      priority,
      schedule:
        schedule.trim() ||
        (isProject ? "Due Soon" : "Scheduled for Today"),
      category,
      xp,
      qc,
      purpose:
        purpose.trim() || "Supports ongoing goals and consistency.",
      consequence:
        consequence.trim() ||
        "Delaying this task disrupts project workflow.",
    });

    setTitle("");
    setPriority("Medium Priority");
    setSchedule("");
    setXp(50);
    setQc(100);
    setPurpose("");
    setConsequence("");
    setError("");
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100 dark:border-slate-700">
        <div className="bg-[#1b2535] text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#c1a99f] flex items-center justify-center text-white">
              <i className="fa-solid fa-plus text-lg"></i>
            </div>
            <div>
              <h3 className="text-lg font-bold">
                {isProject ? "Add New Project Task" : "Add New Daily Task"}
              </h3>
              <p className="text-xs text-slate-400">
                {isProject
                  ? "Create a deliverable for your long-term project"
                  : "Create a task for your daily schedule"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white transition text-lg"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {error && (
            <p className="text-brandDanger font-bold bg-brandDanger/10 px-3 py-2 rounded-lg">
              {error}
            </p>
          )}

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
              {isProject ? "Project Task Title" : "Task / Habit Name"}
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                isProject
                  ? "e.g., Design UI Mockups for Dashboard"
                  : "e.g., Read 20 Pages of Non-Fiction"
              }
              className="w-full text-xs p-3 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:outline-none focus:border-[#c1a99f]"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
                Priority Level
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="w-full text-xs p-3 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:outline-none focus:border-[#c1a99f]"
              >
                <option value="High Priority">High Priority</option>
                <option value="Medium Priority">Medium Priority</option>
                <option value="Routine">Routine</option>
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
                Schedule / Deadline
              </label>
              <input
                type="text"
                value={schedule}
                onChange={(e) => setSchedule(e.target.value)}
                placeholder={
                  isProject ? "e.g., Due next Friday" : "e.g., Scheduled for 8:00 PM"
                }
                className="w-full text-xs p-3 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:outline-none focus:border-[#c1a99f]"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
              Task Rewards
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-2.5 border border-slate-200 dark:border-slate-600 dark:bg-slate-700/60 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-bold text-amber-500">
                  <i className="fa-solid fa-star text-sm"></i>
                  <span className="text-xs text-slate-700 dark:text-slate-200">
                    XP
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-600">
                  <button
                    type="button"
                    onClick={() => setXp((prev) => Math.max(0, prev - 10))}
                    className="w-6 h-6 flex items-center justify-center bg-white dark:bg-slate-700 rounded text-slate-700 dark:text-slate-200 hover:bg-slate-200 font-bold"
                  >
                    <i className="fa-solid fa-minus text-[10px]"></i>
                  </button>
                  <input
                    type="number"
                    value={xp}
                    readOnly
                    className="w-10 text-center text-xs font-bold bg-transparent text-slate-800 dark:text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setXp((prev) => prev + 10)}
                    className="w-6 h-6 flex items-center justify-center bg-white dark:bg-slate-700 rounded text-slate-700 dark:text-slate-200 hover:bg-slate-200 font-bold"
                  >
                    <i className="fa-solid fa-plus text-[10px]"></i>
                  </button>
                </div>
              </div>

              <div className="p-2.5 border border-slate-200 dark:border-slate-600 dark:bg-slate-700/60 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-1.5 font-bold text-amber-600">
                  <i className="fa-solid fa-coins text-sm"></i>
                  <span className="text-xs text-slate-700 dark:text-slate-200">
                    QC
                  </span>
                </div>
                <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-600">
                  <button
                    type="button"
                    onClick={() => setQc((prev) => Math.max(0, prev - 25))}
                    className="w-6 h-6 flex items-center justify-center bg-white dark:bg-slate-700 rounded text-slate-700 dark:text-slate-200 hover:bg-slate-200 font-bold"
                  >
                    <i className="fa-solid fa-minus text-[10px]"></i>
                  </button>
                  <input
                    type="number"
                    value={qc}
                    readOnly
                    className="w-10 text-center text-xs font-bold bg-transparent text-slate-800 dark:text-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setQc((prev) => prev + 25)}
                    className="w-6 h-6 flex items-center justify-center bg-white dark:bg-slate-700 rounded text-slate-700 dark:text-slate-200 hover:bg-slate-200 font-bold"
                  >
                    <i className="fa-solid fa-plus text-[10px]"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
              Task Purpose
            </label>
            <textarea
              rows="2"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="Why are you completing this task..."
              className="w-full text-xs p-3 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:outline-none focus:border-[#c1a99f]"
            ></textarea>
          </div>

          <div>
            <label className="block font-bold text-slate-700 dark:text-slate-200 mb-1">
              Consequence (If skipped/delayed)
            </label>
            <textarea
              rows="2"
              value={consequence}
              onChange={(e) => setConsequence(e.target.value)}
              placeholder="What happens if you delay it..."
              className="w-full text-xs p-3 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-700 dark:text-white focus:outline-none focus:border-[#c1a99f]"
            ></textarea>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 -mx-6 -mb-6 p-4 mt-6 border-t border-slate-100 dark:border-slate-700 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-600 dark:text-slate-300 hover:text-slate-800 text-xs font-bold transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#c1a99f] hover:bg-slate-700 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2"
            >
              <i className="fa-solid fa-check"></i>
              <span>Save Task</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}