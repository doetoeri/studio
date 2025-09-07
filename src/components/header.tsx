"use client";

import { useAppContext } from "@/contexts/app-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Users } from "lucide-react";
import type { User } from "@/lib/types";

export function Header() {
  const { users, currentUser, setCurrentUser } = useAppContext();

  const handleUserChange = (userId: string) => {
    const user = users.find(u => u.id === parseInt(userId));
    if (user) {
      setCurrentUser(user);
    }
  };

  return (
    <header className="flex h-20 items-center justify-between bg-card p-4 rounded-lg shadow-md">
      <div className="flex items-center gap-3">
        <div className="bg-primary p-2 rounded-lg">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--primary-foreground))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-orbit"><circle cx="12" cy="12" r="3"/><path d="M10.2 20.7a9 9 0 1 0-8.4-8.4"/><path d="M13.8 3.3a9 9 0 1 0 8.4 8.4"/></svg>
        </div>
        <h1 className="text-2xl font-bold tracking-tighter text-primary">
          eSIS
          <span className="hidden sm:inline text-foreground/80 font-medium"> | Electronic Spin Integration System</span>
        </h1>
      </div>
      <div className="flex items-center gap-4">
        <Select value={String(currentUser.id)} onValueChange={handleUserChange}>
          <SelectTrigger className="w-[200px] h-12">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="text-left">
                <div className="font-semibold">{currentUser.name}</div>
                <div className="text-xs text-muted-foreground">{currentUser.role}</div>
              </div>
            </div>
          </SelectTrigger>
          <SelectContent>
            {users.map((user: User) => (
              <SelectItem key={user.id} value={String(user.id)}>
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="text-left">
                    <p>{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.role}</p>
                  </div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </header>
  );
}
