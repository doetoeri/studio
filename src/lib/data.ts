import type { User, Task, Role } from '@/lib/types';

export const initialUsers: User[] = [
  { id: 1, name: 'Admin User', role: 'Admin', skills: ['Management', 'Communication', 'React'], currentWorkload: 'Low' },
  { id: 2, name: 'Reservation Staff', role: 'Reservation', skills: ['Communication', 'Organization'], currentWorkload: 'Medium' },
  { id: 3, name: 'Lead Facilitator', role: 'Lead Facilitator', skills: ['Public Speaking', 'Chemistry', 'Safety'], currentWorkload: 'High' },
  { id: 4, name: 'Assistant 1', role: 'Assistant Facilitator', skills: ['Organization', 'Cleaning'], currentWorkload: 'Medium' },
  { id: 5, name: 'Water Runner', role: 'Water Runner', skills: ['Speed', 'Endurance'], currentWorkload: 'Low' },
  { id: 6, name: 'Staff Member 1', role: 'Staff', skills: ['First Aid'], currentWorkload: 'Low' },
  { id: 7, name: 'Staff Member 2', role: 'Staff', skills: ['Logistics'], currentWorkload: 'Medium' },
  { id: 8, name: 'Staff Member 3', role: 'Staff', skills: ['Photography'], currentWorkload: 'Low' },
  { id: 9, name: 'Staff Member 4', role: 'Staff', skills: ['Social Media'], currentWorkload: 'Low' },
  { id: 10, name: 'Staff Member 5', role: 'Staff', skills: ['Technical Support'], currentWorkload: 'Medium' },
];

export const initialTasks: Task[] = [
    { id: 'reservation', name: '예약 (항상 진행중)', isCompleted: false, allowedRoles: ['Admin', 'Reservation'] },
    { id: 'experimentPrep', name: '실험 준비', isCompleted: false, allowedRoles: ['Admin', 'Assistant Facilitator'], triggerRole: 'Assistant Facilitator' },
    { id: 'cupPrep', name: '물컵 준비', isCompleted: false, allowedRoles: ['Admin', 'Assistant Facilitator'], triggerRole: 'Assistant Facilitator' },
    { id: 'deskClean', name: '책상 청소', isCompleted: false, allowedRoles: ['Admin', 'Assistant Facilitator'], triggerRole: 'Assistant Facilitator' },
    { id: 'gunpowderPrep', name: '화약 용품 소분하기', isCompleted: false, allowedRoles: ['Admin', 'Assistant Facilitator'], triggerRole: 'Assistant Facilitator' },
    { id: 'waterRun', name: '물 떠오기', isCompleted: false, allowedRoles: ['Admin', 'Water Runner'], triggerRole: 'Water Runner' },
    { id: 'experimentStart', name: '실험 시작 ~ 안내 완료', isCompleted: false, allowedRoles: ['Admin', 'Lead Facilitator'], triggerRole: 'Lead Facilitator' },
    { id: 'practiceStart', name: '실습 시작', isCompleted: false, allowedRoles: ['Admin', 'Lead Facilitator'], triggerRole: 'Lead Facilitator' },
    { id: 'complete', name: '완료', isCompleted: false, allowedRoles: ['Admin', 'Lead Facilitator'], triggerRole: 'Lead Facilitator' },
];

export const ROLES: Role[] = ['Admin', 'Reservation', 'Lead Facilitator', 'Assistant Facilitator', 'Water Runner', 'Staff'];

export const TIMER_CONFIG = {
  experiment: 15 * 60, // 15 minutes
  preparation: 5 * 60, // 5 minutes
  additional: 10 * 60, // 10 minutes
};
