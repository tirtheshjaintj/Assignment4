import React, { createContext, useContext, useCallback, useMemo } from "react";
import type { Task } from "../types";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { nanoid } from "nanoid";

type Filter = "all" | "completed" | "pending";

type TaskContextType = {
    tasks: Task[];
    addTask: (text: string) => void;
    toggleTask: (id: string) => void;
    deleteTask: (id: string) => void;
    reorderTasks: (sourceIdx: number, destIdx: number) => void;
    filter: Filter;
    setFilter: (f: Filter) => void;
    clearCompleted: () => void;
};

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTasks = () => {
    const ctx = useContext(TaskContext);
    if (!ctx) throw new Error("useTasks must be used inside TaskProvider");
    return ctx;
};

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [tasks, setTasks] = useLocalStorage<Task[]>("tasks_v1", []);
    const [filter, setFilter] = useLocalStorage<Filter>("tasks_filter_v1", "all");

    const addTask = useCallback((text: string) => {
        const newTask: Task = { id: nanoid(), text, completed: false, createdAt: Date.now() };
        setTasks(prev => [newTask, ...prev]);
    }, [setTasks]);

    const toggleTask = useCallback((id: string) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    }, [setTasks]);

    const deleteTask = useCallback((id: string) => {
        setTasks(prev => prev.filter(t => t.id !== id));
    }, [setTasks]);

    const reorderTasks = useCallback((sourceIdx: number, destIdx: number) => {
        setTasks(prev => {
            const copy = Array.from(prev);
            const [moved] = copy.splice(sourceIdx, 1);
            copy.splice(destIdx, 0, moved);
            return copy;
        });
    }, [setTasks]);

    const clearCompleted = useCallback(() => {
        setTasks(prev => prev.filter(t => !t.completed));
    }, [setTasks]);

    const value = useMemo(() => ({
        tasks, addTask, toggleTask, deleteTask, reorderTasks, filter, setFilter, clearCompleted
    }), [tasks, addTask, toggleTask, deleteTask, reorderTasks, filter, setFilter, clearCompleted]);

    return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};
