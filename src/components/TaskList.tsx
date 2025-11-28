import React, { useMemo } from "react";
import { useTasks } from "../context/TaskContext";
import { TaskItem } from "./TaskItem";
import { motion } from "framer-motion";
import { FiInbox, FiPlusCircle } from "react-icons/fi";

export const TaskList: React.FC = () => {
    const { tasks, filter } = useTasks();

    const filtered = useMemo(() => {
        if (filter === "all") return tasks;
        if (filter === "completed") return tasks.filter(t => t.completed);
        return tasks.filter(t => !t.completed);
    }, [tasks, filter]);

    return (
        <motion.ul
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 w-full max-w-4xl mx-auto p-6 
                       bg-white/10 dark:bg-black/10 
                       backdrop-blur-xl rounded-2xl shadow-xl 
                       border border-white/20 dark:border-white/10"
        >
            {filtered.length === 0 ? (
                <li className="flex flex-col items-center justify-center p-8 text-center text-gray-400 dark:text-gray-300">
                    <FiInbox size={40} className="mb-3 animate-bounce text-gray-300 dark:text-gray-400" />
                    <p className="text-lg font-medium mb-1">No tasks yet</p>
                    <p className="text-sm text-gray-400 dark:text-gray-400">Add new tasks to get started <FiPlusCircle className="inline ml-1" /></p>
                </li>
            ) : (
                filtered.map((task, idx) => (
                    <TaskItem key={task.id} task={task} index={idx} />
                ))
            )}
        </motion.ul>
    );
};
