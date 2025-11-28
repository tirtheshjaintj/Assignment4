import React, { useCallback } from "react";
import type { Task } from "../types";
import { useTasks } from "../context/TaskContext";
import { motion } from "framer-motion";
import { FiTrash2, FiCheckCircle, FiCircle } from "react-icons/fi";

type Props = { task: Task; index: number };

export const TaskItem: React.FC<Props> = React.memo(({ task }) => {
    const { toggleTask, deleteTask } = useTasks();

    const onToggle = useCallback(() => toggleTask(task.id), [toggleTask, task.id]);
    const onDelete = useCallback(() => deleteTask(task.id), [deleteTask, task.id]);

    return (
        <motion.li
            layout
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className={`
                flex items-center justify-between p-4 rounded-2xl cursor-pointer
                backdrop-blur-xl border transition-all
                
                ${task.completed
                    ? "bg-green-100/40 dark:bg-white/5 border-green-400/40 shadow-green-500/10"
                    : "bg-white/60 dark:bg-white/10 border-gray-300/40 dark:border-white/10 shadow-cyan-500/10"
                }
            `}
        >
            {/* Left Section */}
            <div
                onClick={onToggle}
                className="flex items-center gap-3 select-none"
            >
                {/* Animated Check Icon */}
                {task.completed ? (
                    <motion.div
                        initial={{ scale: 0.6 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        className="text-green-500 dark:text-green-400"
                    >
                        <FiCheckCircle size={22} />
                    </motion.div>
                ) : (
                    <FiCircle
                        size={22}
                        className="text-gray-600 dark:text-white/50"
                    />
                )}

                {/* Task Text */}
                <span
                    className={`
                        text-sm 
                        ${task.completed ? "line-through text-gray-600 dark:text-gray-400" : "text-gray-900 dark:text-white"}
                    `}
                >
                    {task.text}
                </span>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-4">
                {/* Time */}
                <small className="text-xs text-gray-700 dark:text-gray-300">
                    {new Date(task.createdAt).toLocaleTimeString()}
                </small>

                {/* Delete Button */}
                <button
                    onClick={onDelete}
                    aria-label="Delete task"
                    className="text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 transition"
                >
                    <FiTrash2 size={18} />
                </button>
            </div>
        </motion.li>
    );
});
