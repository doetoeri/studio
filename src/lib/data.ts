import type { User, Task, Role } from '@/lib/types';

export const initialUsers: User[] = [
  { id: 1, name: '관리자', role: '관리자' },
  { id: 2, name: '예약 담당자', role: '예약' },
  { id: 3, name: '진행자', role: '진행자' },
  { id: 4, name: '보조 진행자', role: '보조 진행자' },
  { id: 5, name: '물 담당', role: '물 담당' },
];

export const initialTasks: Task[] = [
    { id: 'reservation', name: '예약 (항상 진행중)', isCompleted: false, allowedRoles: ['관리자', '예약'] },
    { id: 'experimentPrep', name: '실험 준비', isCompleted: false, allowedRoles: ['관리자', '보조 진행자'], triggerRole: '보조 진행자' },
    { id: 'cupPrep', name: '물컵 준비', isCompleted: false, allowedRoles: ['관리자', '보조 진행자'], triggerRole: '보조 진행자' },
    { id: 'deskClean', name: '책상 청소', isCompleted: false, allowedRoles: ['관리자', '보조 진행자'], triggerRole: '보조 진행자' },
    { id: 'gunpowderPrep', name: '화약 용품 소분하기', isCompleted: false, allowedRoles: ['관리자', '보조 진행자'], triggerRole: '보조 진행자' },
    { id: 'waterRun', name: '물 떠오기', isCompleted: false, allowedRoles: ['관리자', '물 담당'], triggerRole: '물 담당' },
    { id: 'experimentStart', name: '실험 시작 ~ 안내 완료', isCompleted: false, allowedRoles: ['관리자', '진행자'], triggerRole: '진행자' },
    { id: 'practiceStart', name: '실습 시작', isCompleted: false, allowedRoles: ['관리자', '진행자'], triggerRole: '진행자' },
    { id: 'complete', name: '완료', isCompleted: false, allowedRoles: ['관리자', '진행자'], triggerRole: '진행자' },
];

export const ROLES: Role[] = ['관리자', '예약', '진행자', '보조 진행자', '물 담당'];

export const TIMER_CONFIG = {
  experiment: 15 * 60, // 15 minutes
  preparation: 5 * 60, // 5 minutes
  additional: 10 * 60, // 10 minutes
};
