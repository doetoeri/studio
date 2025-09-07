export type Role = '관리자' | '예약' | '진행자' | '보조 진행자' | '물 담당';

export interface User {
  id: number;
  name: string;
  role: Role;
}

export interface Task {
  id: string;
  name: string;
  isCompleted: boolean;
  allowedRoles: Role[];
  triggerRole?: Role;
}

export type TimerPhase = 'Experiment' | 'Preparation' | 'Additional' | 'Paused';

export interface TimerState {
  phase: TimerPhase;
  totalTime: number;
  timeRemaining: number;
  isRunning: boolean;
}

export interface Message {
  id: string; // Changed from number to string for Firestore
  user: User;
  text: string;
  timestamp: Date;
}
