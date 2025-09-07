"use client";

import { useAppContext } from "@/contexts/app-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Users, ShieldCheck } from 'lucide-react';
import type { User, Role } from "@/lib/types";
import { ROLES } from "@/lib/data";

export default function StaffCard() {
  const { users, currentUser, updateUserRole } = useAppContext();
  const isAdmin = currentUser.role === 'Admin';

  const handleRoleChange = (userId: number, role: Role) => {
    updateUserRole(userId, role);
  };
  
  const handleAdminToggle = (user: User) => {
    const newRole = user.role === 'Admin' ? 'Staff' : 'Admin';
    updateUserRole(user.id, newRole);
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Users className="h-6 w-6 text-primary" />
          <CardTitle>직원 관리</CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              {isAdmin && <TableHead className="text-right">Admin</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.name}</TableCell>
                <TableCell>
                  {isAdmin ? (
                    <Select value={user.role} onValueChange={(value: Role) => handleRoleChange(user.id, value)}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        {ROLES.map(role => (
                          <SelectItem key={role} value={role}>{role}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  ) : (
                    user.role
                  )}
                </TableCell>
                {isAdmin && (
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                       <ShieldCheck className={`h-5 w-5 ${user.role === 'Admin' ? 'text-primary' : 'text-muted-foreground'}`}/>
                       <Switch
                        checked={user.role === 'Admin'}
                        onCheckedChange={() => handleAdminToggle(user)}
                        disabled={currentUser.id === user.id}
                        aria-label={`Toggle admin status for ${user.name}`}
                      />
                    </div>
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
