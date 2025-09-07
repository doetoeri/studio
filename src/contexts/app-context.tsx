"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import type { User, Task, TimerState, Role, TimerPhase } from '@/lib/types';
import { initialUsers, initialTasks, TIMER_CONFIG } from '@/lib/data';

interface AppContextType {
  currentUser: User;
  users: User[];
  tasks: Task[];
  timer: TimerState;
  timerConfig: typeof TIMER_CONFIG;
  setCurrentUser: (user: User) => void;
  updateUserRole: (userId: number, role: Role) => void;
  toggleTask: (taskId: string) => void;
  setTasks: (tasks: Task[]) => void;
  updateTaskAllowedRoles: (taskId: string, roles: Role[]) => void;
  resetAllTasks: () => void;
  setTimer: React.Dispatch<React.SetStateAction<TimerState>>;
  setTimerConfig: (config: typeof TIMER_CONFIG) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // For simplicity, we'll set the first user as the current user.
  // In a real app, this would come from an authentication flow.
  const [currentUser, setCurrentUser] = useState<User>(initialUsers[0]);
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [timerConfig, setTimerConfig] = useState(TIMER_CONFIG);

  const [timer, setTimer] = useState<TimerState>({
    phase: 'Paused',
    timeRemaining: timerConfig.experiment,
    totalTime: timerConfig.experiment,
    isRunning: false,
  });

  const updateUserRole = (userId: number, role: Role) => {
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === userId ? { ...user, role } : user
      )
    );
    if(currentUser.id === userId) {
      setCurrentUser(prev => ({ ...prev, role }));
    }
  };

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
    setTasks(initialTasks.map(t => ({...t, isCompleted: false})));
  };

  const value = {
    currentUser,
    setCurrentUser,
    users,
    updateUserRole,
    tasks,
    setTasks,
    toggleTask,
    updateTaskAllowedRoles,
    resetAllTasks,
    timer,
    setTimer,
    timerConfig,
    setTimerConfig,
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
