"use client";

import { useAppContext } from "@/contexts/app-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Wand2, Settings } from 'lucide-react';
import type { Task, Role } from "@/lib/types";
import { ROLES } from "@/lib/data";
import { useState } from "react";

export default function TasksCard() {
  const { tasks, toggleTask, currentUser, updateTaskAllowedRoles } = useAppContext();
  const isAdmin = currentUser.role === 'Admin';
  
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
                            <DialogTitle>Edit Permissions for "{task.name}"</DialogTitle>
                            <DialogDescription>Select which roles can mark this task as complete.</DialogDescription>
                        </DialogHeader>
                        <div className="py-4 space-y-2">
                            <Label>Allowed Roles</Label>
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
                            <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
                            <Button onClick={saveRolePermissions}>Save</Button>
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
      <CardHeader>
        <div className="flex items-center gap-3">
          <Wand2 className="h-6 w-6 text-primary" />
          <CardTitle>현재 상태 및 업무</CardTitle>
        </div>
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
