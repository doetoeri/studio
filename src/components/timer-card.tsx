"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAppContext } from "@/contexts/app-context";
import { Clock, Play, Pause, RefreshCw, Plus, Settings } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { useToast } from '@/hooks/use-toast';
import type { TimerPhase } from '@/lib/types';

export default function TimerCard() {
  const { currentUser, timer, setTimer, timerConfig, setTimerConfig, resetAllTasks } = useAppContext();
  const isAdmin = currentUser.role === 'Admin';
  const { toast } = useToast();

  const [tempConfig, setTempConfig] = useState(timerConfig);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };
  
  const handleTimerConfigChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTempConfig(prev => ({...prev, [name]: Number(value)}));
  };

  const saveTimerConfig = () => {
    setTimerConfig(tempConfig);
    // When config changes, reset timer to a paused state with new values if it's not running
    if (!timer.isRunning) {
        setTimer({
            phase: 'Paused',
            timeRemaining: tempConfig.experiment,
            totalTime: tempConfig.experiment,
            isRunning: false,
        });
    }
    setIsSettingsOpen(false);
    toast({ title: "Timer settings updated!" });
  };


  const startNextPhase = useCallback((currentPhase: TimerPhase) => {
    let nextPhase: TimerPhase = 'Experiment';
    let nextTime = timerConfig.experiment;

    if (currentPhase === 'Experiment') {
      nextPhase = 'Preparation';
      nextTime = timerConfig.preparation;
    } else if (currentPhase === 'Preparation') {
      nextPhase = 'Experiment';
      nextTime = timerConfig.experiment;
    } else if (currentPhase === 'Additional') {
        nextPhase = 'Experiment';
        nextTime = timerConfig.experiment;
    } else if (currentPhase === 'Paused') {
        // If resuming from pause, figure out which phase we were in or default to experiment
        const lastPhase = timer.phase;
        nextPhase = lastPhase === 'Paused' ? 'Experiment' : lastPhase;
        nextTime = timer.timeRemaining > 0 ? timer.timeRemaining : timerConfig.experiment;
    }
    
    setTimer(prev => ({ ...prev, phase: nextPhase, timeRemaining: nextTime, totalTime: nextTime, isRunning: true }));
  }, [timerConfig, setTimer, timer.phase, timer.timeRemaining]);

  useEffect(() => {
    if (!timer.isRunning || timer.timeRemaining <= 0) {
      if(timer.isRunning && timer.timeRemaining <= 0) {
        startNextPhase(timer.phase);
      }
      return;
    }

    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev.timeRemaining > 0) {
          return { ...prev, timeRemaining: prev.timeRemaining - 1 };
        }
        clearInterval(interval);
        return prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer.isRunning, timer.timeRemaining, timer.phase, setTimer, startNextPhase]);


  const handleStartPause = () => {
    if (!timer.isRunning && timer.timeRemaining === 0) {
        startNextPhase('Paused');
    } else {
        setTimer(prev => ({ ...prev, isRunning: !prev.isRunning, phase: prev.isRunning ? 'Paused' : prev.phase === 'Paused' ? 'Experiment' : prev.phase }));
    }
  };

  const handleReset = () => {
    setTimer({
      phase: 'Paused',
      timeRemaining: timerConfig.experiment,
      totalTime: timerConfig.experiment,
      isRunning: false,
    });
    resetAllTasks();
    toast({ title: "System Reset", description: "Timer and all tasks have been reset." });
  };
  
  const addAdditionalTime = () => {
    setTimer({
      phase: 'Additional',
      timeRemaining: timerConfig.additional,
      totalTime: timerConfig.additional,
      isRunning: true,
    });
  }

  const phaseText: Record<TimerPhase, string> = {
    Experiment: "실험 시간",
    Preparation: "준비 시간",
    Additional: "추가 시간",
    Paused: "일시정지"
  }
  
  const phaseColor: Record<TimerPhase, string> = {
    Experiment: "bg-primary",
    Preparation: "bg-green-500",
    Additional: "bg-accent",
    Paused: "bg-gray-500"
  }

  return (
    <Card className="shadow-lg">
      <CardHeader className="flex flex-row items-center justify-between">
        <div className="flex items-center gap-3">
          <Clock className="h-6 w-6 text-primary" />
          <CardTitle>공유 타이머</CardTitle>
        </div>
        {isAdmin && (
            <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
                <DialogTrigger asChild>
                    <Button variant="ghost" size="icon"><Settings className="h-5 w-5"/></Button>
                </DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Timer Settings</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="experiment" className="text-right">Experiment (s)</Label>
                            <Input id="experiment" name="experiment" type="number" value={tempConfig.experiment} onChange={handleTimerConfigChange} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="preparation" className="text-right">Preparation (s)</Label>
                            <Input id="preparation" name="preparation" type="number" value={tempConfig.preparation} onChange={handleTimerConfigChange} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="additional" className="text-right">Additional (s)</Label>
                            <Input id="additional" name="additional" type="number" value={tempConfig.additional} onChange={handleTimerConfigChange} className="col-span-3" />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={saveTimerConfig}>Save Changes</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        )}
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center gap-4">
        <div className={`text-lg font-semibold px-4 py-1 rounded-full text-white ${phaseColor[timer.phase]}`}>
          {phaseText[timer.phase]}
        </div>
        <div className="text-7xl font-bold tracking-tighter tabular-nums">
          {formatTime(timer.timeRemaining)}
        </div>
        <Progress value={(timer.timeRemaining / timer.totalTime) * 100} className="w-full h-4" />
      </CardContent>
      <CardFooter className="flex justify-center gap-2">
        {isAdmin && (
          <>
            <Button onClick={handleStartPause} className="w-28" size="lg">
              {timer.isRunning ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
              {timer.isRunning ? 'Pause' : 'Start'}
            </Button>
            <Button onClick={handleReset} variant="outline" size="lg">
              <RefreshCw className="mr-2 h-5 w-5" />
              Reset
            </Button>
            <Button onClick={addAdditionalTime} variant="outline" size="lg" className="text-accent border-accent hover:bg-accent/10 hover:text-accent">
                <Plus className="mr-2 h-5 w-5"/>
                Add Time
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}
