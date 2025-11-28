import { useState, useEffect } from "react";
import { TaskProvider } from "./context/TaskContext";
import { AddTaskForm } from "./components/AddTaskForm";
import { TaskList } from "./components/TaskList";
import { Toolbar } from "./components/Toolbar";
import { motion } from "framer-motion";

export default function App() {
  const [theme, setTheme] = useState<string>(() => localStorage.getItem("theme_v1") || "light");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("theme_v1", theme);
  }, [theme]);

  return (
    <TaskProvider>
      <div className="relative min-h-screen w-full overflow-x-hidden ">

        {/* ---- Full Page Aurora Background ---- */}
        <div className="fixed inset-0 -z-30 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.5),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.45),transparent_45%)]"></div>

        {/* ---- Floating Blobs ---- */}
        <motion.div
          className="fixed top-[10%] left-[5%] w-[5vw] h-[5vw] bg-cyan-400/60 blur-3xl rounded-full -z-20"
          animate={{ x: [0, 60, -30, 0], y: [0, -50, 25, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="fixed bottom-[10%] right-[5%] w-[5vw] h-[5vw] bg-purple-500/60 blur-3xl rounded-full -z-20"
          animate={{ x: [0, -60, 30, 0], y: [0, 40, -25, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />


        {/* ---- Scrollable Content ---- */}
        <div className="relative z-10 min-h-screen w-full flex items-start justify-center p-6 sm:p-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-full max-w-6xl 
                 backdrop-blur-3xl bg-white/30 dark:bg-white/10
                 border border-white/20 dark:border-white/10
                 shadow-2xl rounded-3xl p-8"
          >
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-extrabold text-center"
            >
              Advanced Task Manager
            </motion.h1>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-6">
              <Toolbar theme={theme} setTheme={setTheme} />
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6">
              <AddTaskForm />
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-8">
              <TaskList />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </TaskProvider>
  );
}
