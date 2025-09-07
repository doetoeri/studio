"use client";

import { useAppContext } from "@/contexts/app-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Wand2, Settings, Plus } from 'lucide-react';
import type { Task, Role } from "@/lib/types";
import { ROLES } from "@/lib/data";
import { useState } from "react";
import { Input } from "./ui/input";

export default function TasksCard() {
  const { tasks, toggleTask, currentUser, updateTaskAllowedRoles, addTask } = useAppContext();
  const isAdmin = currentUser.role === '관리자';
  
  const [isAddTaskOpen, setIsAddTaskOpen] = useState(false);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskAllowedRoles, setNewTaskAllowedRoles] = useState<Role[]>([]);
  const [newTaskTriggerRole, setNewTaskTriggerRole] = useState<Role | undefined>();


  const handleAddNewTask = () => {
    if (newTaskName.trim() === "") return;
    const newTask: Task = {
        id: `task-${Date.now()}`,
        name: newTaskName,
        isCompleted: false,
        allowedRoles: newTaskAllowedRoles.length > 0 ? newTaskAllowedRoles : ROLES,
        triggerRole: newTaskTriggerRole
    };
    addTask(newTask);
    setNewTaskName("");
    setNewTaskAllowedRoles([]);
    setNewTaskTriggerRole(undefined);
    setIsAddTaskOpen(false);
  }

  const handleNewTaskRoleSelection = (role: Role) => {
    setNewTaskAllowedRoles(prev => 
        prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
    );
  }
  
  const handleNewTaskTriggerRoleSelection = (role: Role) => {
    setNewTaskTriggerRole(prev => prev === role ? undefined : role);
  }

  const canCompleteTask = (task: Task) => {
    return task.allowedRoles.includes(currentUser.role);
  };

  const TaskItem = ({ task }: { task: Task }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedRoles, setSelectedRoles] = useState(task.allowedRoles);

    const handleRoleSelection = (role: Role) => {
        setSelectedRoles(prev => 
            prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
        );
    }
    
    const saveRolePermissions = () => {
        updateTaskAllowedRoles(task.id, selectedRoles);
        setIsOpen(false);
    }

    return (
      <div key={task.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50">
        <div className="flex items-center gap-4">
          <Checkbox
            id={task.id}
            checked={task.isCompleted}
            onCheckedChange={() => toggleTask(task.id)}
            disabled={!canCompleteTask(task)}
            aria-label={`Mark task ${task.name} as ${task.isCompleted ? 'incomplete' : 'complete'}`}
          />
          <Label htmlFor={task.id} className={`text-base ${task.isCompleted ? 'line-through text-muted-foreground' : ''}`}>
            {task.name}
          </Label>
        </div>
        <div className="flex items-center gap-2">
            {task.triggerRole && <Badge variant="outline">{task.triggerRole}</Badge>}
            {isAdmin && (
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Settings className="h-4 w-4" />
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>"{task.name}"에 대한 권한 수정</DialogTitle>
                            <DialogDescription>이 작업을 완료로 표시할 수 있는 역할을 선택하세요.</DialogDescription>
                        </DialogHeader>
                        <div className="py-4 space-y-2">
                            <Label>허용된 역할</Label>
                             <div className="flex flex-wrap gap-2">
                                {ROLES.map(role => (
                                    <Button 
                                        key={role}
                                        variant={selectedRoles.includes(role) ? "default" : "outline"}
                                        onClick={() => handleRoleSelection(role)}
                                    >
                                        {role}
                                    </Button>
                                ))}
                            </div>
                        </div>
                         <DialogFooter>
                            <Button variant="outline" onClick={() => setIsOpen(false)}>취소</Button>
                            <Button onClick={saveRolePermissions}>저장</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            )}
        </div>
      </div>
    );
  }

  return (
    <Card className="shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <Wand2 className="h-6 w-6 text-primary" />
          <CardTitle>현재 상태 및 업무</CardTitle>
        </div>
        {isAdmin && (
            <Dialog open={isAddTaskOpen} onOpenChange={setIsAddTaskOpen}>
                <DialogTrigger asChild>
                    <Button variant="ghost" size="icon"><Plus className="h-5 w-5"/></Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>새 업무 추가</DialogTitle>
                        <DialogDescription>새로운 업무와 해당 업무에 대한 권한을 설정합니다.</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="taskName" className="text-right">업무명</Label>
                            <Input id="taskName" value={newTaskName} onChange={(e) => setNewTaskName(e.target.value)} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label className="text-right pt-2">허용 역할</Label>
                            <div className="col-span-3 flex flex-wrap gap-2">
                                {ROLES.map(role => (
                                    <Button 
                                        key={role}
                                        variant={newTaskAllowedRoles.includes(role) ? "default" : "outline"}
                                        onClick={() => handleNewTaskRoleSelection(role)}
                                    >
                                        {role}
                                    </Button>
                                ))}
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-start gap-4">
                            <Label className="text-right pt-2">트리거 역할</Label>
                            <div className="col-span-3 flex flex-wrap gap-2">
                               {ROLES.filter(r => r !== '예약').map(role => (
                                    <Button 
                                        key={role}
                                        variant={newTaskTriggerRole === role ? "default" : "outline"}
                                        onClick={() => handleNewTaskTriggerRoleSelection(role)}
                                    >
                                        {role}
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsAddTaskOpen(false)}>취소</Button>
                        <Button onClick={handleAddNewTask}>업무 추가</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        )}
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-72">
          <div className="flex flex-col gap-2">
            {tasks.map((task: Task) => <TaskItem key={task.id} task={task} />)}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
