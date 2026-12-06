export default function Sidebar({
  activeTab,
  onSelectTab,
  dailyPendingCount,
  projectPendingCount,
  equippedBadge,
}) {
  const navItems = [
    {
      id: "daily-tasks",
      label: "Daily Tasks",
      icon: "fa-list-check",
      badge: dailyPendingCount,
    },
    {
      id: "projects-tasks",
      label: "Projects & Tasks",
      icon: "fa-diagram-project",
      badge: projectPendingCount,
    },
    {
      id: "pomodoro-timer",
      label: "Pomodoro Timer",
      icon: "fa-stopwatch",
    },
    {
      id: "rewards-progress",
      label: "Rewards & Progress",
      icon: "fa-trophy",
      dot: true,
    },
    {
      id: "settings-admin",
      label: "Settings & Prefs",
      icon: "fa-sliders",
    },
  ];

  return (
    <aside className="w-64 bg-[#1b2535] text-slate-200 flex flex-col justify-between p-4 shadow-xl z-20 shrink-0">
      <div>
        <div className="flex items-center gap-3 px-2 py-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-[#c1a99f] flex items-center justify-center text-white text-xl shadow-sm">
            <i className="fa-regular fa-compass text-2xl"></i>
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight text-white">
              SideQuest
            </h1>
            <span className="text-xs text-slate-400 font-medium">
              Personal Companion v2.5
            </span>
          </div>
        </div>

        <nav className="space-y-2">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? "bg-[#c1a99f] text-white shadow-sm"
                    : "text-slate-400 hover:bg-slate-800/60 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-3">
                  <i
                    className={`fa-solid ${item.icon} w-5 text-center text-base`}
                  ></i>
                  <span>{item.label}</span>
                </div>

                {item.badge !== undefined && (
                  <span
                    className={`text-xs px-2.5 py-0.5 rounded-full font-bold ${
                      isActive
                        ? "bg-white/30 text-white"
                        : "bg-white/20 text-slate-300"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}

                {item.dot && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#c0d5b9]"></span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="bg-[#1b2535] p-3 rounded-2xl border border-slate-700/60 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-[#b8c4ce] flex items-center justify-center font-bold text-slate-800">
              U
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#c0d5b9] border-2 border-[#1b2535] rounded-full"></div>
          </div>
          <div>
            <p className="text-sm font-bold text-white leading-none">User</p>
            <p className="text-[11px] text-slate-400 font-medium mt-1">
              {equippedBadge.name}
            </p>
          </div>
        </div>
        <div
          className={`w-8 h-8 rounded-lg ${equippedBadge.bgClass} text-white flex items-center justify-center text-sm font-bold shadow-sm`}
          title="Equipped Badge"
        >
          <i className={`fa-solid ${equippedBadge.icon}`}></i>
        </div>
      </div>
    </aside>
  );
}