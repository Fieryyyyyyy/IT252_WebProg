export const INITIAL_TASKS = [
  {
    id: 1,
    title: "30-Minute Daily Outdoor Workout",
    priority: "High Priority",
    schedule: "Scheduled for 7:30 AM • Fitness & Health",
    category: "Daily Habit",
    purpose:
      "Boosts cardiovascular health, elevates daily energy levels, and clears mental fatigue.",
    consequence: "Skipping physical activity causes lethargy and breaks your streak.",
    xp: 80,
    qc: 150,
    completed: false,
  },
  {
    id: 2,
    title: "Read 20 Pages of Non-Fiction",
    priority: "Medium Priority",
    schedule: "Scheduled for 2:00 PM • Mindset & Learning",
    category: "Daily Habit",
    purpose: "Expands knowledge, enhances focus, and fosters continuous growth.",
    consequence: "Inconsistency in reading delays your learning goals.",
    xp: 60,
    qc: 100,
    completed: false,
  },
  {
    id: 3,
    title: "Evening Mindful Reflection & Journaling",
    priority: "Routine",
    schedule: "Scheduled for 9:00 PM • Mindfulness",
    category: "Daily Habit",
    purpose: "Processes daily emotions and prepares your mind for restful sleep.",
    consequence: "Omitting reflection leads to accumulated daily stress.",
    xp: 40,
    qc: 50,
    completed: false,
  },
  {
    id: 4,
    title: "10-Minute Morning Meditation",
    priority: "Completed",
    schedule: "Finished at 6:45 AM • +50 XP & +100 QC Earned",
    category: "Daily Habit",
    purpose: "Establishes calm and intent for the rest of the day.",
    consequence: "Skipping meditation leaves you vulnerable to stress.",
    xp: 50,
    qc: 100,
    completed: true,
  },
  {
    id: 101,
    title: "Build SideQuest Web App v2.5",
    priority: "Medium Priority",
    schedule: "Due Friday • Frontend Development",
    category: "Project Task",
    purpose:
      "Deliver core modular updates, fix modal contexts, and polish UX counters.",
    consequence: "Delaying task creation flow creates user friction.",
    xp: 100,
    qc: 200,
    completed: false,
  },
];

export const BADGES = [
  {
    id: "streak-7",
    name: "7-Day Streak",
    description: "Consistent habit builder",
    icon: "fa-fire",
    bgClass: "bg-brandAccent1",
    cardClass: "bg-brandMuted/30 border-brandMuted",
  },
  {
    id: "early-riser",
    name: "Early Riser",
    description: "5 early morning tasks",
    icon: "fa-sun",
    bgClass: "bg-amber-500",
    cardClass:
      "bg-amber-50 dark:bg-amber-950/30 border-amber-200 dark:border-amber-800/50",
  },
  {
    id: "fitness-champ",
    name: "Fitness Champ",
    description: "10 active workouts",
    icon: "fa-dumbbell",
    bgClass: "bg-emerald-500",
    cardClass:
      "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/50",
  },
];

export const MILESTONES = [
  {
    id: "avid-reader",
    title: "Avid Reader",
    description: "Read 5 books in a single month",
    icon: "fa-book",
    progress: 40,
  },
  {
    id: "mindfulness-master",
    title: "Mindfulness Master",
    description: "Complete 30 daily meditation sessions",
    icon: "fa-spa",
    progress: 20,
  },
  {
    id: "centurion-lead",
    title: "Centurion Habit Lead",
    description: "Complete 100 total habit tasks",
    icon: "fa-crown",
    progress: 15,
  },
];

export const SHOP_REWARDS = [
  { id: "movie-night", title: "Guilt-Free Movie Night", cost: 300 },
  { id: "coffee-treat", title: "Fancy Coffee Treat", cost: 150 },
  { id: "gaming-pass", title: "1-Hour Gaming Pass", cost: 200 },
];