export type Role = 'Admin' | 'Reservation' | 'Lead Facilitator' | 'Assistant Facilitator' | 'Water Runner' | 'Staff';

export interface User {
  id: number;
  name: string;
  role: Role;
  skills: string[];
  currentWorkload: string;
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
