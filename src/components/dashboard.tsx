import { Header } from "@/components/header";
import TimerCard from "@/components/timer-card";
import TasksCard from "@/components/tasks-card";
import StaffCard from "@/components/staff-card";
import { AITaskAssigner } from "@/components/ai-task-assigner";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        <Header />
        <main className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <TimerCard />
            <TasksCard />
          </div>
          <div className="lg:col-span-1 flex flex-col gap-6">
            <StaffCard />
            <AITaskAssigner />
          </div>
        </main>
      </div>
    </div>
  );
}
