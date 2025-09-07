"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { db } from '@/lib/firebase';
import { doc, onSnapshot, updateDoc, setDoc, getDoc, collection, query, orderBy, getDocs, addDoc } from "firebase/firestore";
import type { User, Task, TimerState, Role, TimerPhase, Message } from '@/lib/types';
import { initialUsers, initialTasks, TIMER_CONFIG } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

interface AppContextType {
  currentUser: User;
  users: User[];
  tasks: Task[];
  messages: Message[];
  timer: TimerState;
  timerConfig: typeof TIMER_CONFIG;
  setCurrentUser: (user: User) => void;
  toggleTask: (taskId: string) => void;
  updateTaskAllowedRoles: (taskId: string, roles: Role[]) => void;
  resetAllTasks: () => void;
  addMessage: (text: string) => void;
  addTask: (task: Task) => void;
  startPauseTimer: () => void;
  resetTimer: () => void;
  addAdditionalTime: () => void;
  saveTimerConfig: (newConfig: typeof TIMER_CONFIG) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const systemDocRef = doc(db, "system", "state");
const tasksCollectionRef = collection(db, "tasks");
const messagesCollectionRef = collection(db, "messages");

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User>(initialUsers[0]);
  const [users] = useState<User[]>(initialUsers);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [timerConfig, setTimerConfig] = useState(TIMER_CONFIG);
  const { toast } = useToast();

  const [timer, setTimer] = useState<TimerState>({
    phase: 'Paused',
    timeRemaining: timerConfig.experiment,
    totalTime: timerConfig.experiment,
    isRunning: false,
  });

  const completeTasksByTrigger = useCallback(async (triggerRole: Role) => {
    const q = query(tasksCollectionRef);
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach(async (docSnapshot) => {
        const task = { id: docSnapshot.id, ...docSnapshot.data() } as Task;
        if (task.triggerRole === triggerRole) {
            const taskDocRef = doc(db, "tasks", task.id);
            await updateDoc(taskDocRef, { isCompleted: true });
        }
    });
  }, []);

  const startNextPhase = useCallback(async (currentPhase: TimerPhase) => {
    const systemState = (await getDoc(systemDocRef)).data() as { timerConfig: typeof TIMER_CONFIG };
    const currentTimerConfig = systemState.timerConfig || TIMER_CONFIG;

    let nextPhase: TimerPhase = 'Experiment';
    let nextTime = currentTimerConfig.experiment;

    if (currentPhase === 'Experiment') {
      nextPhase = 'Preparation';
      nextTime = currentTimerConfig.preparation;
      await completeTasksByTrigger('보조 진행자');
      await completeTasksByTrigger('물 담당');
      toast({ title: "준비 시간 시작!", description: "준비 관련 업무가 자동으로 완료되었습니다." });
    } else if (currentPhase === 'Preparation') {
      nextPhase = 'Experiment';
      nextTime = currentTimerConfig.experiment;
      await completeTasksByTrigger('진행자');
      toast({ title: "실험 시간 시작!", description: "실험 시작 관련 업무가 자동으로 완료되었습니다." });
    } else if (currentPhase === 'Additional') {
        nextPhase = 'Experiment';
        nextTime = currentTimerConfig.experiment;
    } else if (currentPhase === 'Paused') {
        const lastPhase = timer.phase;
        nextPhase = lastPhase === 'Paused' ? 'Preparation' : lastPhase;
        const currentTimerState = (await getDoc(systemDocRef)).data()?.timer as TimerState;
        nextTime = currentTimerState.timeRemaining > 0 ? currentTimerState.timeRemaining : currentTimerConfig.preparation;
        if (nextPhase === 'Preparation') {
          await completeTasksByTrigger('보조 진행자');
          await completeTasksByTrigger('물 담당');
          toast({ title: "준비 시간 시작!", description: "준비 관련 업무가 자동으로 완료되었습니다." });
        }
    }
    
    await updateDoc(systemDocRef, {
      "timer.phase": nextPhase,
      "timer.timeRemaining": nextTime,
      "timer.totalTime": nextTime,
      "timer.isRunning": true
    });
  }, [timer.phase, completeTasksByTrigger, toast]);

  useEffect(() => {
    const initializeState = async () => {
      const docSnap = await getDoc(systemDocRef);
      if (!docSnap.exists()) {
        await setDoc(systemDocRef, {
          timer: {
            phase: 'Paused',
            timeRemaining: TIMER_CONFIG.experiment,
            totalTime: TIMER_CONFIG.experiment,
            isRunning: false,
          },
          timerConfig: TIMER_CONFIG
        });
        
        const tasksQuery = await getDocs(tasksCollectionRef);
        if (tasksQuery.empty) {
            initialTasks.forEach(async (task) => {
                const { id, ...taskData } = task;
                await setDoc(doc(db, "tasks", id), taskData);
            });
        }
      }
    };
    initializeState();
  }, []);

  useEffect(() => {
    const unsubscribeSystem = onSnapshot(systemDocRef, (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        setTimer(data.timer);
        setTimerConfig(data.timerConfig);
      }
    });

    const tasksQuery = query(tasksCollectionRef, orderBy("name"));
    const unsubscribeTasks = onSnapshot(tasksQuery, (snapshot) => {
        const fetchedTasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Task[];
        setTasks(fetchedTasks);
    });

    const messagesQuery = query(messagesCollectionRef, orderBy("timestamp", "asc"));
    const unsubscribeMessages = onSnapshot(messagesQuery, (snapshot) => {
        const fetchedMessages = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                timestamp: data.timestamp.toDate(),
            }
        }) as Message[];
        setMessages(fetchedMessages);
    });

    return () => {
      unsubscribeSystem();
      unsubscribeTasks();
      unsubscribeMessages();
    };
  }, []);

   useEffect(() => {
    if (!timer.isRunning || timer.timeRemaining <= 0) {
      if(timer.isRunning && timer.timeRemaining <= 0) {
        startNextPhase(timer.phase);
      }
      return;
    }

    const interval = setInterval(async () => {
       await updateDoc(systemDocRef, {
         "timer.timeRemaining": timer.timeRemaining - 1
       })
    }, 1000);

    return () => clearInterval(interval);
  }, [timer.isRunning, timer.timeRemaining, timer.phase, startNextPhase]);


  const toggleTask = async (taskId: string) => {
    const taskDocRef = doc(db, "tasks", taskId);
    const taskToToggle = tasks.find(t => t.id === taskId);
    if(taskToToggle) {
        await updateDoc(taskDocRef, { isCompleted: !taskToToggle.isCompleted });
    }
  };
  
  const updateTaskAllowedRoles = async (taskId: string, roles: Role[]) => {
    const taskDocRef = doc(db, "tasks", taskId);
    await updateDoc(taskDocRef, { allowedRoles: roles });
  };

  const resetAllTasks = async () => {
    const q = query(tasksCollectionRef);
    const querySnapshot = await getDocs(q);
    querySnapshot.forEach(async (docSnapshot) => {
        const taskDocRef = doc(db, "tasks", docSnapshot.id);
        const isReservation = docSnapshot.id === 'reservation';
        await updateDoc(taskDocRef, { isCompleted: isReservation ? docSnapshot.data().isCompleted : false });
    });
  };

  const addMessage = async (text: string) => {
    await addDoc(messagesCollectionRef, {
      user: currentUser,
      text,
      timestamp: new Date(),
    });
  };
  
  const addTask = async (task: Task) => {
    const { id, ...taskData } = task;
    await setDoc(doc(db, "tasks", id), taskData);
  };

  const startPauseTimer = async () => {
    const docSnap = await getDoc(systemDocRef);
    const currentTimer = docSnap.data()?.timer as TimerState;

    if (!currentTimer.isRunning && currentTimer.timeRemaining === 0) {
        await startNextPhase('Paused');
    } else {
        const newIsRunning = !currentTimer.isRunning;
        const newPhase = newIsRunning ? (currentTimer.phase === 'Paused' ? 'Preparation' : currentTimer.phase) : 'Paused';
        await updateDoc(systemDocRef, { 
          "timer.isRunning": newIsRunning,
          "timer.phase": newPhase
        });
    }
  };

  const resetTimer = async () => {
    const systemState = (await getDoc(systemDocRef)).data() as { timerConfig: typeof TIMER_CONFIG };
    const currentTimerConfig = systemState.timerConfig || TIMER_CONFIG;

    await updateDoc(systemDocRef, {
        "timer.phase": 'Paused',
        "timer.timeRemaining": currentTimerConfig.experiment,
        "timer.totalTime": currentTimerConfig.experiment,
        "timer.isRunning": false
    });
    await resetAllTasks();
    toast({ title: "시스템 재설정", description: "타이머와 모든 작업이 재설정되었습니다." });
  };

  const addAdditionalTime = async () => {
     const systemState = (await getDoc(systemDocRef)).data() as { timerConfig: typeof TIMER_CONFIG };
    const currentTimerConfig = systemState.timerConfig || TIMER_CONFIG;
    await updateDoc(systemDocRef, {
        "timer.phase": 'Additional',
        "timer.timeRemaining": currentTimerConfig.additional,
        "timer.totalTime": currentTimerConfig.additional,
        "timer.isRunning": true
    });
  }
  
  const saveTimerConfig = async (newConfig: typeof TIMER_CONFIG) => {
    await updateDoc(systemDocRef, { timerConfig: newConfig });
    if (!timer.isRunning) {
        await updateDoc(systemDocRef, {
            "timer.phase": 'Paused',
            "timer.timeRemaining": newConfig.experiment,
            "timer.totalTime": newConfig.experiment,
            "timer.isRunning": false
        });
    }
    toast({ title: "타이머 설정이 업데이트되었습니다!" });
  };


  const value: AppContextType = {
    currentUser,
    setCurrentUser,
    users,
    tasks,
    toggleTask,
    updateTaskAllowedRoles,
    resetAllTasks,
    messages,
    addMessage,
    timer,
    timerConfig,
    addTask,
    startPauseTimer,
    resetTimer,
    addAdditionalTime,
    saveTimerConfig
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
