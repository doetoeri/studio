"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User, Task, TimerState, Role, TimerPhase, Message } from '@/lib/types';
import { initialUsers, initialTasks, TIMER_CONFIG } from '@/lib/data';

interface AppContextType {
  currentUser: User;
  users: User[];
  tasks: Task[];
  messages: Message[];
  timer: TimerState;
  timerConfig: typeof TIMER_CONFIG;
  setCurrentUser: (user: User) => void;
  toggleTask: (taskId: string) => void;
  setTasks: (tasks: Task[]) => void;
  updateTaskAllowedRoles: (taskId: string, roles: Role[]) => void;
  resetAllTasks: () => void;
  setTimer: React.Dispatch<React.SetStateAction<TimerState>>;
  setTimerConfig: (config: typeof TIMER_CONFIG) => void;
  addMessage: (text: string) => void;
  addTask: (task: Task) => void;
  completeTasksByTrigger: (triggerRole: Role) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(initialUsers[0]);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [messages, setMessages] = useState<Message[]>([]);
  const [timerConfig, setTimerConfig] = useState(TIMER_CONFIG);

  const [timer, setTimer] = useState<TimerState>({
    phase: 'Paused',
    timeRemaining: timerConfig.experiment,
    totalTime: timerConfig.experiment,
    isRunning: false,
  });

  const toggleTask = (taskId: string) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  };
  
  const updateTaskAllowedRoles = (taskId: string, roles: Role[]) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task.id === taskId ? { ...task, allowedRoles: roles } : task
      )
    );
  };

  const resetAllTasks = () => {
    setTasks(prevTasks => prevTasks.map(t => ({...t, isCompleted: t.id === 'reservation' ? t.isCompleted : false})));
  };

  const addMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now(),
      user: currentUser,
      text,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  };
  
  const addTask = (task: Task) => {
    setTasks(prevTasks => [...prevTasks, task]);
  };

  const completeTasksByTrigger = (triggerRole: Role) => {
    setTasks(prevTasks => 
        prevTasks.map(task => 
            task.triggerRole === triggerRole ? { ...task, isCompleted: true } : task
        )
    );
  }

  const value = {
    currentUser,
    setCurrentUser,
    users,
    tasks,
    setTasks,
    toggleTask,
    updateTaskAllowedRoles,
    resetAllTasks,
    messages,
    addMessage,
    timer,
    setTimer,
    timerConfig,
    setTimerConfig,
    addTask,
    completeTasksByTrigger
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
};
