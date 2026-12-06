import { BADGES, MILESTONES, SHOP_REWARDS } from "../data/sidequestData";
import FaqAccordion from "./FaqAccordion";

const REWARDS_FAQ = [
  {
    question: "How do I spend Quest Coins?",
    answer:
      "Purchase items in the Self-Care Shop using your accumulated coin balance.",
  },
  {
    question: "How do I change my badge?",
    answer:
      "Click 'Equip' under any unlocked badge card to display it on your sidebar profile.",
  },
];

export default function RewardsView({
  xp,
  qc,
  equippedBadge,
  onEquipBadge,
  claimedRewards,
  onBuyReward,
}) {
  const level = 12 + Math.floor(xp / 1000);
  const currentLevelXp = xp % 1000;
  const xpPercent = Math.min(100, (currentLevelXp / 1000) * 100);

  return (
    <section className="space-y-6">
      <div className="card-glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm flex flex-wrap items-center justify-between gap-6">
        <div>
          <h3 className="font-bold text-lg text-slate-800 dark:text-white">
            Your Achievement Hub
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-300">
            Track your overall experience points, Quest Coins, and focus streak.
          </p>
        </div>

        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-3 bg-brandWarning/30 px-5 py-3 rounded-2xl border border-brandWarning">
            <i className="fa-solid fa-star text-amber-500 text-xl"></i>
            <div>
              <div className="flex items-center justify-between gap-4 text-xs font-bold">
                <span className="dark:text-white">Level {level}</span>
                <span className="text-slate-500 dark:text-slate-300">
                  {currentLevelXp} / 1000 XP
                </span>
              </div>
              <div className="w-36 bg-slate-200 dark:bg-slate-700 rounded-full h-2 mt-1.5 overflow-hidden">
                <div
                  className="bg-amber-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${xpPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-amber-100/60 px-5 py-3 rounded-2xl border border-amber-300">
            <i className="fa-solid fa-coins text-amber-600 text-xl"></i>
            <div>
              <p className="text-xs text-slate-500 font-semibold">
                Wallet Balance
              </p>
              <p className="text-sm font-bold text-amber-700">{qc} QC</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-brandSuccess/30 px-5 py-3 rounded-2xl border border-brandSuccess">
            <i className="fa-solid fa-fire text-emerald-600 text-xl"></i>
            <div>
              <p className="text-xs text-slate-500 font-semibold">Streak</p>
              <p className="text-sm font-bold text-slate-800 dark:text-white">
                7 Days Active
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-6">
          <div className="card-glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/80">
            <div className="mb-4">
              <h3 className="font-bold text-slate-800 dark:text-white text-lg">
                Badges
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-300">
                Equip earned badges to display them on your user profile.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {BADGES.map((badge) => {
                const isEquipped = equippedBadge.id === badge.id;
                return (
                  <div
                    key={badge.id}
                    className={`p-4 border rounded-xl flex flex-col justify-between gap-3 ${badge.cardClass}`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl ${badge.bgClass} text-white flex items-center justify-center text-lg font-bold shrink-0`}
                      >
                        <i className={`fa-solid ${badge.icon}`}></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white text-sm">
                          {badge.name}
                        </h4>
                        <p className="text-[10px] text-slate-500 dark:text-slate-300">
                          {badge.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onEquipBadge(badge)}
                      className={`w-full py-1.5 font-bold text-xs rounded-lg transition ${
                        isEquipped
                          ? "bg-[#1b2535] text-white hover:bg-slate-800"
                          : "bg-slate-100 dark:bg-slate-700 dark:text-slate-200 text-slate-700 hover:bg-slate-200"
                      }`}
                    >
                      {isEquipped ? "Equipped" : "Equip"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card-glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/80">
            <h3 className="font-bold text-slate-800 dark:text-white text-lg mb-4">
              Milestones & Achievements
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MILESTONES.map((milestone) => (
                <div
                  key={milestone.id}
                  className="p-4 bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center gap-3 opacity-70"
                >
                  <div className="w-12 h-12 rounded-xl bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center text-xl font-bold shrink-0">
                    <i className={`fa-solid ${milestone.icon}`}></i>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 dark:text-white text-sm">
                      {milestone.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-300">
                      {milestone.description}
                    </p>
                    <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 mt-2">
                      <div
                        className="bg-brandAccent1 h-1.5 rounded-full"
                        style={{ width: `${milestone.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card-glass p-6 rounded-2xl border border-slate-200/80 dark:border-slate-700/80 h-fit">
            <div className="flex items-center justify-between mb-1">
              <h3 className="font-bold text-slate-800 dark:text-white text-lg flex items-center gap-2">
                <i className="fa-solid fa-store text-amber-600"></i> Self-Care
                Shop
              </h3>
              <span className="text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-0.5 rounded-full">
                {qc} QC
              </span>
            </div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-300 mb-4">
              Turn your daily progress into real-life personal rewards!
            </p>

            <div className="space-y-3">
              {SHOP_REWARDS.map((reward) => {
                const isClaimed = claimedRewards.includes(reward.id);
                return (
                  <div
                    key={reward.id}
                    className="p-4 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between"
                  >
                    <div>
                      <p className="font-bold text-xs text-slate-800 dark:text-white">
                        {reward.title}
                      </p>
                      <p className="text-xs text-amber-600 font-bold mt-0.5">
                        <i className="fa-solid fa-coins mr-1"></i>
                        {reward.cost} QC
                      </p>
                    </div>
                    <button
                      type="button"
                      disabled={isClaimed}
                      onClick={() => onBuyReward(reward)}
                      className={`px-4 py-1.5 font-bold text-xs rounded-lg transition ${
                        isClaimed
                          ? "bg-slate-200 text-slate-500 opacity-60 cursor-not-allowed"
                          : "bg-brandSuccess hover:opacity-90 text-slate-800 shadow-sm"
                      }`}
                    >
                      {isClaimed ? "Claimed" : "Buy"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <FaqAccordion title="Rewards FAQ" items={REWARDS_FAQ} fullWidth />
        </div>
      </div>
    </section>
  );
}