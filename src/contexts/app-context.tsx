
"use client";

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { db } from '@/lib/firebase';
import { doc, onSnapshot, updateDoc, setDoc, getDoc, collection, query, orderBy, getDocs, addDoc, writeBatch } from "firebase/firestore";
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
    const batch = writeBatch(db);
    querySnapshot.forEach((docSnapshot) => {
        const task = { id: docSnapshot.id, ...docSnapshot.data() } as Task;
        if (task.triggerRole === triggerRole && !task.isCompleted) {
            const taskDocRef = doc(db, "tasks", task.id);
            batch.update(taskDocRef, { isCompleted: true });
        }
    });
    await batch.commit();
  }, []);

  const startNextPhase = useCallback(async (currentPhase: TimerPhase) => {
    const systemStateSnap = await getDoc(systemDocRef);
    const systemState = systemStateSnap.data() as { timerConfig: typeof TIMER_CONFIG, timer: TimerState };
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
        nextPhase = systemState.timer.phase === 'Paused' ? 'Preparation' : systemState.timer.phase; // Return to previous phase
        nextTime = systemState.timer.timeRemaining > 0 ? systemState.timer.timeRemaining : currentTimerConfig.experiment; // or a default
    } else if (currentPhase === 'Paused') {
        const lastPhase = systemState.timer.phase === 'Paused' ? 'Preparation' : systemState.timer.phase;
        nextPhase = lastPhase;
        const lastTime = systemState.timer.timeRemaining;
        nextTime = lastTime > 0 ? lastTime : currentTimerConfig.preparation;
    }
    
    await updateDoc(systemDocRef, {
      "timer.phase": nextPhase,
      "timer.timeRemaining": nextTime,
      "timer.totalTime": nextTime,
      "timer.isRunning": true
    });
  }, [completeTasksByTrigger, toast]);

  useEffect(() => {
    const initializeState = async () => {
      try {
        const docSnap = await getDoc(systemDocRef);
        if (!docSnap.exists()) {
          console.log("Initializing Firestore state...");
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
              const batch = writeBatch(db);
              initialTasks.forEach((task) => {
                  const { id, ...taskData } = task;
                  const taskDocRef = doc(db, "tasks", id);
                  batch.set(taskDocRef, taskData);
              });
              await batch.commit();
          }
          console.log("Firestore state initialized.");
        } else {
            console.log("Firestore state already exists.");
        }
      } catch (error) {
          console.error("Error initializing Firestore state:", error);
          toast({
              title: "Firebase 연결 오류",
              description: "Firestore 데이터베이스에 연결할 수 없습니다. Firebase 설정을 확인하고 페이지를 새로고침하세요.",
              variant: "destructive",
              duration: 10000
          })
      }
    };
    initializeState();
  }, [toast]);

  useEffect(() => {
    const unsubscribeSystem = onSnapshot(systemDocRef, (doc) => {
      if (doc.exists()) {
        const data = doc.data();
        if (data.timer) setTimer(data.timer);
        if (data.timerConfig) setTimerConfig(data.timerConfig);
      }
    }, (error) => {
        console.error("Error with system snapshot:", error);
    });

    const tasksQuery = query(tasksCollectionRef, orderBy("name"));
    const unsubscribeTasks = onSnapshot(tasksQuery, (snapshot) => {
        const fetchedTasks = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Task[];
        setTasks(fetchedTasks);
    }, (error) => {
        console.error("Error with tasks snapshot:", error);
    });

    const messagesQuery = query(messagesCollectionRef, orderBy("timestamp", "asc"));
    const unsubscribeMessages = onSnapshot(messagesQuery, (snapshot) => {
        const fetchedMessages = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                timestamp: data.timestamp?.toDate(), // Ensure timestamp exists
            }
        }).filter(m => m.timestamp) as Message[]; // Filter out messages without a timestamp
        setMessages(fetchedMessages);
    }, (error) => {
        console.error("Error with messages snapshot:", error);
    });

    return () => {
      unsubscribeSystem();
      unsubscribeTasks();
      unsubscribeMessages();
    };
  }, []);

   useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (timer.isRunning && timer.timeRemaining > 0) {
      interval = setInterval(async () => {
         // Reading from local state is faster and safer inside a fast interval
         setTimer(prevTimer => {
           const newTime = prevTimer.timeRemaining - 1;
           // Update firestore less frequently or via a batched write if performance is an issue
           updateDoc(systemDocRef, { "timer.timeRemaining": newTime });
           if (newTime <= 0) {
             startNextPhase(prevTimer.phase);
           }
           return { ...prevTimer, timeRemaining: newTime };
         });
      }, 1000);
    } else if (timer.isRunning && timer.timeRemaining <= 0) {
      startNextPhase(timer.phase);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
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
    const batch = writeBatch(db);
    tasks.forEach(task => {
        const taskDocRef = doc(db, "tasks", task.id);
        const isReservation = task.id === 'reservation';
        batch.update(taskDocRef, { isCompleted: isReservation ? task.isCompleted : false });
    });
    await batch.commit();
  };

  const addMessage = async (text: string) => {
    if (!currentUser) return;
    await addDoc(messagesCollectionRef, {
      user: {
        id: currentUser.id,
        name: currentUser.name,
        role: currentUser.role
      },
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
    if (!docSnap.exists()) return;
    const currentTimer = docSnap.data().timer as TimerState;

    if (!currentTimer.isRunning && currentTimer.timeRemaining <= 0) {
        await startNextPhase(currentTimer.phase);
    } else {
        const newIsRunning = !currentTimer.isRunning;
        let newPhase = currentTimer.phase;
        if (newIsRunning && currentTimer.phase === 'Paused') {
            newPhase = 'Preparation'; // Or determine the last phase before pause
        } else if (!newIsRunning) {
            newPhase = 'Paused';
        }
        await updateDoc(systemDocRef, { 
          "timer.isRunning": newIsRunning,
          "timer.phase": newPhase
        });
    }
  };

  const resetTimer = async () => {
    const systemStateSnap = await getDoc(systemDocRef);
    const currentTimerConfig = systemStateSnap.data()?.timerConfig || TIMER_CONFIG;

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
    const systemStateSnap = await getDoc(systemDocRef);
    const currentTimerConfig = systemStateSnap.data()?.timerConfig || TIMER_CONFIG;
    await updateDoc(systemDocRef, {
        "timer.phase": 'Additional',
        "timer.timeRemaining": currentTimerConfig.additional,
        "timer.totalTime": currentTimerConfig.additional,
        "timer.isRunning": true
    });
  }
  
  const saveTimerConfig = async (newConfig: typeof TIMER_CONFIG) => {
    await updateDoc(systemDocRef, { timerConfig: newConfig });
    const docSnap = await getDoc(systemDocRef);
    if (docSnap.exists() && !docSnap.data().timer.isRunning) {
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
