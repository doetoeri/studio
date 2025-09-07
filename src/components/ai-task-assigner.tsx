"use client";

import { useState } from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { getTaskSuggestions } from '@/app/actions';
import { useAppContext } from '@/contexts/app-context';
import { Bot, Sparkles, Loader2 } from 'lucide-react';
import type { SuggestAdditionalTaskRolesOutput } from '@/ai/flows/suggest-additional-task-roles';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';

const initialState: { recommendations?: SuggestAdditionalTaskRolesOutput; error?: string } = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Get Suggestions
    </Button>
  );
}

export function AITaskAssigner() {
  const { currentUser } = useAppContext();
  const [state, formAction] = useFormState(getTaskSuggestions, initialState);
  const [isOpen, setIsOpen] = useState(false);

  if (currentUser.role !== 'Admin') {
    return null;
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-3">
          <Bot className="h-6 w-6 text-primary" />
          <CardTitle>Intelligent Task Assignment</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="text-center">
        <p className="text-sm text-muted-foreground mb-4">AI-powered tool to help assign additional tasks based on staff availability and skills.</p>
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <Button>
              <Sparkles className="mr-2 h-4 w-4" />
              Assign New Task
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[625px]">
            <DialogHeader>
              <DialogTitle>Suggest Staff for a New Task</DialogTitle>
              <DialogDescription>
                Describe the task, and the AI will suggest the most suitable staff members.
              </DialogDescription>
            </DialogHeader>
            <form action={formAction} className="grid gap-4 py-4">
              <div>
                <Label htmlFor="taskDescription" className="sr-only">
                  Task Description
                </Label>
                <Textarea
                  id="taskDescription"
                  name="taskDescription"
                  placeholder="e.g., 'Organize and clean the storage room before the event starts.'"
                  rows={4}
                  required
                />
              </div>
              <SubmitButton />
            </form>
            {state.error && <p className="text-sm font-medium text-destructive">{state.error}</p>}
            {state.recommendations && (
              <div>
                <h3 className="font-semibold mb-2">Recommendations:</h3>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Staff</TableHead>
                            <TableHead>Score</TableHead>
                            <TableHead>Rationale</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {state.recommendations.map(rec => (
                            <TableRow key={rec.staffName}>
                                <TableCell className='font-medium'>{rec.staffName}</TableCell>
                                <TableCell>{(rec.suitabilityScore * 100).toFixed(0)}%</TableCell>
                                <TableCell className='text-muted-foreground'>{rec.rationale}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  );
}
