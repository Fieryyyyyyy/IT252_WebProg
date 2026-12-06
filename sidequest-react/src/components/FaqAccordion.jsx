import { useState } from "react";

export default function FaqAccordion({ title, items, fullWidth = false }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`flex justify-end ${fullWidth ? "w-full" : "pt-4"}`}>
      <div
        className={`${
          fullWidth ? "w-full" : "w-full max-w-md"
        } card-glass rounded-2xl border border-slate-200/80 dark:border-slate-700/80 shadow-sm overflow-hidden`}
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-full p-4 flex items-center justify-between font-bold text-sm text-slate-800 dark:text-white bg-slate-50/50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <span className="flex items-center gap-2">
            <i className="fa-solid fa-circle-question text-[#c1a99f]"></i>
            {title}
          </span>
          <i
            className={`fa-solid fa-chevron-down text-xs transition-transform duration-200 ${
              isOpen ? "rotate-180" : ""
            }`}
          ></i>
        </button>

        {isOpen && (
          <div className="p-4 space-y-2 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800">
            {items.map((item) => (
              <div key={item.question} className="space-y-1">
                <p className="font-bold text-slate-800 dark:text-white">
                  {item.question}
                </p>
                <p>{item.answer}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}