export default function Header({ title, activeTab, onOpenAddModal }) {
  const showAddButton =
    activeTab === "daily-tasks" || activeTab === "projects-tasks";
  const addLabel =
    activeTab === "projects-tasks" ? "Add Project Task" : "Add Daily Task";

  return (
    <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-700/80 px-8 py-4 sticky top-0 z-10 shadow-sm flex items-center justify-between transition-colors">
      <div>
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          {title}
        </h2>
      </div>

      {showAddButton && (
        <button
          type="button"
          onClick={onOpenAddModal}
          className="px-4 py-2 bg-[#1b2535] hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow transition flex items-center gap-2"
        >
          <i className="fa-solid fa-plus text-[#c0d5b9]"></i>
          <span>{addLabel}</span>
        </button>
      )}
    </header>
  );
}