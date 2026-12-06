import FaqAccordion from "./FaqAccordion";

const SETTINGS_FAQ = [
  {
    question: "What does Dark Mode do?",
    answer:
      "It switches the interface color scheme to a dark slate background for low-light comfort.",
  },
  {
    question: "How does Hide Completed Tasks work?",
    answer:
      "When enabled, any task you check as completed is automatically hidden from active view.",
  },
];

export default function SettingsView({
  darkMode,
  onToggleDarkMode,
  hideCompleted,
  onToggleHideCompleted,
}) {
  return (
    <section className="space-y-4 max-w-3xl">
      <div className="card-glass p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 font-bold">
            <i className="fa-solid fa-moon text-lg"></i>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 dark:text-white text-sm">
              Dark Mode
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Switch to a dark color scheme for lower light environments.
            </p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={onToggleDarkMode}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#1b2535]"></div>
        </label>
      </div>

      <div className="card-glass p-5 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 font-bold">
            <i className="fa-solid fa-box-archive text-lg"></i>
          </div>
          <div>
            <h4 className="font-bold text-slate-800 dark:text-white text-sm">
              Hide Completed Tasks
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Automatically hide completed daily habits or project tasks from the
              workspace.
            </p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={hideCompleted}
            onChange={onToggleHideCompleted}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#c1a99f]"></div>
        </label>
      </div>

      <FaqAccordion title="Settings FAQ" items={SETTINGS_FAQ} fullWidth />
    </section>
  );
}