import React, { useState, useCallback } from "react";
import { useTasks } from "../context/TaskContext";
import { motion } from "framer-motion";
import { FiPlus } from "react-icons/fi";

export const AddTaskForm: React.FC = React.memo(() => {
    const { addTask } = useTasks();
    const [text, setText] = useState("");

    const onSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();
            const trimmed = text.trim();
            if (!trimmed) return;
            addTask(trimmed);
            setText("");
        },
        [text, addTask]
    );

    return (
        <motion.form
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 items-center w-full"
        >
            {/* Visible Glass Input */}
            <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a new task..."
                aria-label="New task"
                className="
                    flex-1 px-6 py-4 rounded-3xl 
                    bg-white/80 dark:bg-black/70
                    border border-gray-300 dark:border-gray-600
                    text-gray-900 dark:text-gray-100
                    placeholder-gray-500 dark:placeholder-gray-400
                    focus:outline-none focus:ring-2 focus:ring-cyan-400/70
                    shadow-md hover:shadow-lg transition-all
                "
            />

            {/* Premium Gradient Button */}
            <motion.button
                whileHover={{ scale: 1.06, y: -2 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                className="
                    px-7 py-4 rounded-3xl 
                    bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500
                    text-white font-semibold shadow-lg
                    shadow-cyan-500/30 dark:shadow-purple-500/30
                    hover:shadow-xl hover:shadow-purple-400/50
                    transition-all flex items-center gap-3 justify-center
                    w-full sm:w-auto
                "
            >
                <FiPlus size={20} />
                Add Task
            </motion.button>
        </motion.form>
    );
});
