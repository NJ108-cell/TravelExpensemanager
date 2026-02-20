import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trophy, Medal, Award } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";

export default function LeaderboardDisplay({ leaderboardData, currentUser }) {
  const topUsers = leaderboardData?.slice(0, 10) || [];

  const getRankIcon = (rank) => {
    if (rank === 1) return <Trophy className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Award className="w-5 h-5 text-orange-600" />;
    return <span className="text-[#B0B0B0] font-bold">#{rank}</span>;
  };

  return (
    <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
      <CardHeader className="border-b border-[#2a2a2a]">
        <CardTitle className="text-[#F9FAFB] flex items-center gap-2">
          <Trophy className="w-5 h-5 text-[#FFD700]" />
          Leaderboard
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-3">
          {topUsers.map((user, index) => {
            const isCurrentUser = user.email === currentUser?.email;
            return (
              <div 
                key={user.id}
                className={`flex items-center gap-4 p-3 rounded-lg transition-all duration-300 ${
                  isCurrentUser 
                    ? 'bg-gradient-to-r from-[#FFD700]/20 to-[#FFC300]/20 border-2 border-[#FFD700]' 
                    : 'bg-[#2a2a2a] hover:bg-[#3C3C3C]'
                }`}
              >
                <div className="w-8 flex items-center justify-center">
                  {getRankIcon(index + 1)}
                </div>
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                     style={{ background: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)' }}>
                  {user.user_email?.[0]?.toUpperCase() || 'U'}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#F9FAFB] text-sm">
                    {user.user_email?.split('@')[0] || 'User'}
                    {isCurrentUser && <span className="ml-2 text-[#FFD700]">(You)</span>}
                  </p>
                  <p className="text-xs text-[#B0B0B0]">Level {user.level || 1}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#FFD700]">{user.total_points || 0}</p>
                  <p className="text-xs text-[#B0B0B0]">points</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
