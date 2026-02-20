import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Medal, Award } from "lucide-react";

const rankIcons = {
  1: Trophy,
  2: Medal,
  3: Award
};

const rankColors = {
  1: 'text-[#FFD700]',
  2: 'text-[#C0C0C0]',
  3: 'text-[#CD7F32]'
};

export default function LeaderboardCard({ rank, user, points, isCurrentUser }) {
  const RankIcon = rankIcons[rank];
  const rankColor = rankColors[rank] || 'text-[#9a9a9a]';

  return (
    <Card 
      className={`border-[#2a2a2a] transition-all duration-300 hover-lift ${isCurrentUser ? 'border-[#FFD700]' : ''}`}
      style={{ background: isCurrentUser ? 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)' : 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}
    >
      <CardContent className="p-4 flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 flex items-center justify-center">
            {RankIcon ? (
              <RankIcon className={`w-8 h-8 ${rankColor}`} />
            ) : (
              <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-[#F9FAFB]"
                   style={{ background: '#2a2a2a' }}>
                {rank}
              </div>
            )}
          </div>
          <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
               style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)', color: '#0a0a0a' }}>
            {user[0]?.toUpperCase()}
          </div>
        </div>
        <div className="flex-1">
          <p className="font-semibold text-[#F9FAFB]">
            {user}
            {isCurrentUser && <span className="text-[#FFD700] ml-2">(You)</span>}
          </p>
          <p className="text-sm text-[#9a9a9a]">Level {Math.floor(points / 100) + 1}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-[#FFD700]">{points}</p>
          <p className="text-xs text-[#9a9a9a]">points</p>
        </div>
      </CardContent>
    </Card>
  );
}