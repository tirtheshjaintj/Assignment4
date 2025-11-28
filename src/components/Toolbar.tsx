import React from "react";
import { useTasks } from "../context/TaskContext";
import { motion } from "framer-motion";
import { FiSun, FiMoon } from "react-icons/fi";

export const Toolbar: React.FC<{ theme: string; setTheme: (t: string) => void }> = ({ theme, setTheme }) => {
    const { filter, setFilter, clearCompleted, tasks } = useTasks();
    const pending = tasks.filter(t => !t.completed).length;

    return (
        <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-between gap-4 p-4
                       bg-white/10 dark:bg-black/25 backdrop-blur-xl
                       border border-white/20 dark:border-white/10
                       shadow-lg rounded-3xl"
        >
            {/* Filters */}
            <div className="flex flex-wrap gap-3">
                {[
                    { key: "all", label: "All" },
                    { key: "pending", label: "Pending" },
                    { key: "completed", label: "Completed" },
                ].map((btn: any) => (
                    <button
                        key={btn.key}
                        onClick={() => setFilter(btn.key)}
                        className={`
                            px-5 py-2 rounded-2xl font-medium transition-all duration-300
                            ${filter === btn.key
                                ? "bg-indigo-500 text-white shadow-md scale-105"
                                : "bg-white/20 dark:bg-black/20 text-gray-800 dark:text-gray-200 hover:bg-white/30 dark:hover:bg-black/30"
                            }
                        `}
                    >
                        {btn.label}
                    </button>
                ))}
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-3 flex-wrap">
                <span className="text-sm text-gray-600 dark:text-gray-300">{pending} pending</span>

                <button
                    onClick={clearCompleted}
                    className="px-4 py-2 rounded-2xl bg-red-500/60 hover:bg-red-500/80
                               text-white font-medium transition-all shadow-sm"
                >
                    Clear done
                </button>

                <button
                    onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                    className="p-2 rounded-2xl bg-white/20 hover:bg-white/30 dark:bg-black/20 dark:hover:bg-black/30
                               transition-all shadow-sm flex items-center justify-center"
                >
                    {theme === "dark" ? <FiSun size={18} /> : <FiMoon size={18} />}
                </button>
            </div>
        </motion.div>
    );
};
