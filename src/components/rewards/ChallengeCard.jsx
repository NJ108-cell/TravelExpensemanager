import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Target, Clock } from "lucide-react";

export default function ChallengeCard({ challenge }) {
  const progressPercentage = Math.min((challenge.current / challenge.target) * 100, 100);
  const isCompleted = challenge.current >= challenge.target;

  return (
    <Card 
      className={`border-[#2a2a2a] transition-all duration-300 hover-lift ${isCompleted ? 'border-[#FFD700]' : ''}`}
      style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}
    >
      <CardHeader className="border-b border-[#2a2a2a] pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="text-3xl">{challenge.icon}</div>
            <div>
              <CardTitle className="text-[#F9FAFB] text-lg">{challenge.title}</CardTitle>
              <p className="text-sm text-[#9a9a9a] mt-1">{challenge.description}</p>
            </div>
          </div>
          {isCompleted && (
            <Badge className="bg-[#FFD700] text-[#0a0a0a]">
              Completed! ✓
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        <div className="flex items-center justify-between text-sm mb-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#FFD700]" />
            <span className="text-[#9a9a9a]">Progress</span>
          </div>
          <span className="text-[#F9FAFB] font-bold">
            {challenge.current} / {challenge.target}
          </span>
        </div>
        <Progress 
          value={progressPercentage} 
          className="h-3"
          style={{ background: '#1a1a1a' }}
        />
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2 text-sm text-[#9a9a9a]">
            <Clock className="w-4 h-4" />
            {challenge.timeLeft}
          </div>
          <div className="text-sm">
            <span className="text-[#FFD700] font-bold text-lg">+{challenge.reward}</span>
            <span className="text-[#9a9a9a] ml-1">points</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
