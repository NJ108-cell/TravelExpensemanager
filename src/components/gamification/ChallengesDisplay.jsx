import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, CheckCircle, Clock } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function ChallengesDisplay({ gamification }) {
  const activeChallenges = gamification?.active_challenges || [];

  const defaultChallenges = [
    { id: 'daily_trip', name: 'Daily Commute', progress: 0, target: 1, reward: 50, completed: false },
    { id: 'weekly_distance', name: 'Weekly Wanderer', progress: 0, target: 50, reward: 200, completed: false },
    { id: 'mode_variety', name: 'Try 3 Different Modes', progress: 0, target: 3, reward: 150, completed: false },
  ];

  const challenges = activeChallenges.length > 0 ? activeChallenges : defaultChallenges;

  return (
    <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
      <CardHeader className="border-b border-[#2a2a2a]">
        <CardTitle className="text-[#F9FAFB] flex items-center gap-2">
          <Target className="w-5 h-5 text-[#FFD700]" />
          Active Challenges
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        {challenges.map((challenge) => {
          const progress = (challenge.progress / challenge.target) * 100;
          return (
            <div 
              key={challenge.id} 
              className="p-4 rounded-lg border transition-all duration-300 hover:border-[#FFD700]"
              style={{ background: '#2a2a2a', borderColor: challenge.completed ? '#FFD700' : '#3C3C3C' }}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-semibold text-[#F9FAFB] mb-1">{challenge.name}</h4>
                  <p className="text-sm text-[#B0B0B0]">
                    {challenge.progress} / {challenge.target}
                  </p>
                </div>
                {challenge.completed ? (
                  <Badge className="bg-[#FFD700] text-[#0a0a0a]">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Completed
                  </Badge>
                ) : (
                  <Badge className="bg-[#3C3C3C] text-[#FFD700]">
                    <Clock className="w-3 h-3 mr-1" />
                    Active
                  </Badge>
                )}
              </div>
              <Progress value={progress} className="h-2 mb-2" />
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#B0B0B0]">{progress.toFixed(0)}% Complete</span>
                <span className="text-[#FFD700] font-semibold">+{challenge.reward} pts</span>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
