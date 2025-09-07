"use client";

import { Header } from "@/components/header";
import TimerCard from "@/components/timer-card";
import TasksCard from "@/components/tasks-card";
import ChatCard from "@/components/chat-card";
import ScriptCard from "@/components/script-card";
import { useAppContext } from "@/contexts/app-context";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { Users } from "lucide-react";

export default function RoleDashboard() {
  const { currentUser, users } = useAppContext();

  const AdminDashboard = () => (
    <>
      <div className="lg:col-span-2 flex flex-col gap-6">
        <TimerCard />
        <TasksCard />
      </div>
      <div className="lg:col-span-1 flex flex-col gap-6">
         <Card className="shadow-lg">
            <CardHeader>
                <div className="flex items-center gap-3">
                    <Users className="h-6 w-6 text-primary" />
                    <CardTitle>역할</CardTitle>
                </div>
            </CardHeader>
            <CardContent>
                <ul>
                    {users.map(user => (
                        <li key={user.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-secondary/50">
                            <span>{user.name}</span>
                            <span className="text-sm text-muted-foreground">{user.role}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
        <ChatCard />
      </div>
    </>
  );

  const RoleSpecificDashboard = () => (
    <>
      <div className="lg:col-span-2 flex flex-col gap-6">
        <TimerCard />
        <TasksCard />
      </div>
      <div className="lg:col-span-1 flex flex-col gap-6">
        {(currentUser.role === '진행자' || currentUser.role === '보조 진행자') && <ScriptCard />}
        <ChatCard />
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <Header />
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {currentUser.role === '관리자' ? <AdminDashboard /> : <RoleSpecificDashboard />}
        </main>
      </div>
    </div>
  );
}
