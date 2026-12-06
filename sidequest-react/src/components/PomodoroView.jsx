import { useEffect, useState } from "react";
import FaqAccordion from "./FaqAccordion";

const MODES = {
  pomodoro: { label: "Pomodoro (25m)", seconds: 25 * 60 },
  shortBreak: { label: "Short Break (5m)", seconds: 5 * 60 },
  longBreak: { label: "Long Break (15m)", seconds: 15 * 60 },
};

const POMODORO_FAQ = [
  {
    question: "What is the Pomodoro Technique?",
    answer:
      "It's a time management method where you break work into 25-minute chunks separated by short breaks.",
  },
  {
    question: "Do I earn rewards from this?",
    answer:
      "No, this timer is designed purely for focused time tracking without any built-in rewards or currency changes.",
  },
];

export default function PomodoroView() {
  const [mode, setMode] = useState("pomodoro");
  const [remainingSeconds, setRemainingSeconds] = useState(
    MODES.pomodoro.seconds
  );
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          alert("Timer finished!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  function handleSelectMode(nextMode) {
    setIsRunning(false);
    setMode(nextMode);
    setRemainingSeconds(MODES[nextMode].seconds);
  }

  function handleReset() {
    setIsRunning(false);
    setRemainingSeconds(MODES[mode].seconds);
  }

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;
  const formattedTime = `${String(minutes).padStart(2, "0")}:${String(
    seconds
  ).padStart(2, "0")}`;

  return (
    <section className="space-y-6 max-w-2xl mx-auto">
      <div className="card-glass p-8 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm text-center space-y-6">
        <div>
          <h3 className="font-bold text-slate-800 dark:text-white text-2xl">
            Focus Timer
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-300 mt-1">
            Boost your productivity using structured work and break intervals.
          </p>
        </div>

        <div className="flex justify-center gap-2 flex-wrap">
          {Object.entries(MODES).map(([key, config]) => (
            <button
              key={key}
              type="button"
              onClick={() => handleSelectMode(key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
                mode === key
                  ? "bg-[#1b2535] text-white"
                  : "bg-slate-100 dark:bg-slate-700 dark:text-slate-200 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {config.label}
            </button>
          ))}
        </div>

        <div className="py-8">
          <div className="text-7xl font-black tracking-wider font-mono text-slate-800 dark:text-white">
            {formattedTime}
          </div>
        </div>

        <div className="flex justify-center items-center gap-4">
          <button
            type="button"
            onClick={() => setIsRunning(true)}
            className="px-8 py-3 bg-[#c1a99f] hover:bg-slate-700 text-white font-bold text-sm rounded-xl shadow transition flex items-center gap-2"
          >
            <i className="fa-solid fa-play"></i> Start
          </button>
          <button
            type="button"
            onClick={() => setIsRunning(false)}
            className="px-8 py-3 bg-slate-200 dark:bg-slate-700 dark:text-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-sm rounded-xl shadow transition flex items-center gap-2"
          >
            <i className="fa-solid fa-pause"></i> Pause
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-3 bg-slate-100 dark:bg-slate-600 dark:text-slate-200 hover:bg-slate-200 text-slate-600 font-bold text-sm rounded-xl shadow transition"
            title="Reset Timer"
          >
            <i className="fa-solid fa-rotate-right"></i>
          </button>
        </div>
      </div>

      <FaqAccordion
        title="Pomodoro Timer FAQ"
        items={POMODORO_FAQ}
        fullWidth
      />
    </section>
  );
}