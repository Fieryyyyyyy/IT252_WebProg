import { useEffect, useState } from "react";
import { BADGES, INITIAL_TASKS } from "./data/sidequestData";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import TaskCard from "./components/TaskCard";
import FaqAccordion from "./components/FaqAccordion";
import PomodoroView from "./components/PomodoroView";
import RewardsView from "./components/RewardsView";
import SettingsView from "./components/SettingsView";
import AddTaskModal from "./components/AddTaskModal";
import TaskDetailModal from "./components/TaskDetailModal";

const DAILY_FAQ = [
  {
    question: "How do I earn XP and Quest Coins?",
    answer:
      "Check off any daily task or click 'Mark as Completed' inside a task's detail modal to earn its listed XP and QC rewards.",
  },
  {
    question: "What happens if I miss a daily task?",
    answer:
      "You miss out on that task's XP and Quest Coins, and your active streak can be affected.",
  },
];

const PROJECTS_FAQ = [
  {
    question: "How are project tasks different from daily tasks?",
    answer:
      "Project tasks track larger milestones and deliverables rather than daily recurring habits.",
  },
];

const TAB_TITLES = {
  "daily-tasks": "Daily Tasks",
  "projects-tasks": "Projects & Tasks",
  "pomodoro-timer": "Pomodoro Timer",
  "rewards-progress": "Rewards & Progress",
  "settings-admin": "Settings & Prefs",
};

export default function App() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [activeTab, setActiveTab] = useState("daily-tasks");
  const [xp, setXp] = useState(450);
  const [qc, setQc] = useState(1250);
  const [equippedBadge, setEquippedBadge] = useState(BADGES[0]);
  const [claimedRewards, setClaimedRewards] = useState([]);
  const [darkMode, setDarkMode] = useState(false);
  const [hideCompleted, setHideCompleted] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addModalCategory, setAddModalCategory] = useState("Daily Habit");

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark", "dark-mode");
    } else {
      root.classList.remove("dark", "dark-mode");
    }
  }, [darkMode]);

  const selectedTask = tasks.find((t) => t.id === selectedTaskId) || null;

  const dailyTasks = tasks.filter((t) => t.category === "Daily Habit");
  const projectTasks = tasks.filter((t) => t.category === "Project Task");

  const dailyPendingCount = dailyTasks.filter((t) => !t.completed).length;
  const projectPendingCount = projectTasks.filter((t) => !t.completed).length;

  function handleToggleComplete(taskId) {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id !== taskId) return task;
        const nextCompleted = !task.completed;
        if (nextCompleted) {
          setXp((prevXp) => prevXp + task.xp);
          setQc((prevQc) => prevQc + task.qc);
        } else {
          setXp((prevXp) => Math.max(0, prevXp - task.xp));
          setQc((prevQc) => Math.max(0, prevQc - task.qc));
        }
        return { ...task, completed: nextCompleted };
      })
    );
  }

  function handleCompleteFromModal(taskId) {
    const target = tasks.find((t) => t.id === taskId);
    if (!target || target.completed) return;
    handleToggleComplete(taskId);
  }

  function handleOpenAddModal() {
    setAddModalCategory(
      activeTab === "projects-tasks" ? "Project Task" : "Daily Habit"
    );
    setIsAddModalOpen(true);
  }

  function handleAddTask(newTaskData) {
    const nextId =
      tasks.reduce((maxId, t) => Math.max(maxId, t.id), 0) + 1;
    const createdTask = {
      id: nextId,
      completed: false,
      ...newTaskData,
    };
    setTasks((prev) => [...prev, createdTask]);
  }

  function handleBuyReward(reward) {
    if (claimedRewards.includes(reward.id)) return;
    if (qc < reward.cost) {
      alert(
        `Not enough Quest Coins! You need ${reward.cost} QC, but you have ${qc} QC.`
      );
      return;
    }
    setQc((prevQc) => prevQc - reward.cost);
    setClaimedRewards((prev) => [...prev, reward.id]);
    alert(`Reward claimed: ${reward.title}! Enjoy your treat.`);
  }

  function renderTaskList(list) {
    const visibleTasks = hideCompleted
      ? list.filter((t) => !t.completed)
      : list;

    if (visibleTasks.length === 0) {
      return (
        <div className="card-glass rounded-xl border border-slate-200/80 dark:border-slate-700/80 p-6 text-center text-sm text-slate-500 dark:text-slate-300">
          No tasks to display right now.
        </div>
      );
    }

    return (
      <div className="space-y-3">
        {visibleTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onToggleComplete={handleToggleComplete}
            onViewDetails={(t) => setSelectedTaskId(t.id)}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen flex ${
        darkMode ? "dark vibrant-bg-dark text-slate-100" : "vibrant-bg text-slate-800"
      }`}
    >
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        dailyPendingCount={dailyPendingCount}
        projectPendingCount={projectPendingCount}
        equippedBadge={equippedBadge}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          title={TAB_TITLES[activeTab] || "SideQuest"}
          activeTab={activeTab}
          onOpenAddModal={handleOpenAddModal}
        />

        <main className="flex-1 p-8 overflow-y-auto custom-scrollbar space-y-6">
          {activeTab === "daily-tasks" && (
            <section className="space-y-4">
              {renderTaskList(dailyTasks)}
              <FaqAccordion title="Daily Tasks FAQ" items={DAILY_FAQ} />
            </section>
          )}

          {activeTab === "projects-tasks" && (
            <section className="space-y-4">
              {renderTaskList(projectTasks)}
              <FaqAccordion title="Projects FAQ" items={PROJECTS_FAQ} />
            </section>
          )}

          {activeTab === "pomodoro-timer" && <PomodoroView />}

          {activeTab === "rewards-progress" && (
            <RewardsView
              xp={xp}
              qc={qc}
              equippedBadge={equippedBadge}
              onEquipBadge={setEquippedBadge}
              claimedRewards={claimedRewards}
              onBuyReward={handleBuyReward}
            />
          )}

          {activeTab === "settings-admin" && (
            <SettingsView
              darkMode={darkMode}
              onToggleDarkMode={() => setDarkMode((prev) => !prev)}
              hideCompleted={hideCompleted}
              onToggleHideCompleted={() => setHideCompleted((prev) => !prev)}
            />
          )}
        </main>
      </div>

      <AddTaskModal
        isOpen={isAddModalOpen}
        category={addModalCategory}
        onClose={() => setIsAddModalOpen(false)}
        onAddTask={handleAddTask}
      />

      <TaskDetailModal
        task={selectedTask}
        onClose={() => setSelectedTaskId(null)}
        onCompleteTask={handleCompleteFromModal}
      />
    </div>
  );
}