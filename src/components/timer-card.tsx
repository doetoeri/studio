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
  const { currentUser, timer, timerConfig, startPauseTimer, resetTimer, addAdditionalTime, saveTimerConfig } = useAppContext();
  const isAdmin = currentUser.role === '관리자';

  const [tempConfig, setTempConfig] = useState(timerConfig);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    setTempConfig(timerConfig);
  }, [timerConfig]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };
  
  const handleTimerConfigChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const numValue = Number(value);
    if (!isNaN(numValue) && numValue >= 0) {
      setTempConfig(prev => ({...prev, [name]: numValue}));
    }
  };

  const handleSaveConfig = () => {
    saveTimerConfig(tempConfig);
    setIsSettingsOpen(false);
  };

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

  const progressValue = timer.totalTime > 0 ? (timer.timeRemaining / timer.totalTime) * 100 : 0;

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
                        <DialogTitle>타이머 설정</DialogTitle>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="experiment" className="text-right">실험 (초)</Label>
                            <Input id="experiment" name="experiment" type="number" value={tempConfig.experiment} onChange={handleTimerConfigChange} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="preparation" className="text-right">준비 (초)</Label>
                            <Input id="preparation" name="preparation" type="number" value={tempConfig.preparation} onChange={handleTimerConfigChange} className="col-span-3" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="additional" className="text-right">추가 (초)</Label>
                            <Input id="additional" name="additional" type="number" value={tempConfig.additional} onChange={handleTimerConfigChange} className="col-span-3" />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleSaveConfig}>변경사항 저장</Button>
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
        <Progress value={progressValue} className="w-full h-4" />
      </CardContent>
      <CardFooter className="flex justify-center gap-2">
        {isAdmin && (
          <>
            <Button onClick={startPauseTimer} className="w-28" size="lg">
              {timer.isRunning ? <Pause className="mr-2 h-5 w-5" /> : <Play className="mr-2 h-5 w-5" />}
              {timer.isRunning ? '일시정지' : '시작'}
            </Button>
            <Button onClick={resetTimer} variant="outline" size="lg">
              <RefreshCw className="mr-2 h-5 w-5" />
              재설정
            </Button>
            <Button onClick={addAdditionalTime} variant="outline" size="lg" className="text-accent border-accent hover:bg-accent/10 hover:text-accent">
                <Plus className="mr-2 h-5 w-5"/>
                시간 추가
            </Button>
          </>
        )}
      </CardFooter>
    </Card>
  );
}
