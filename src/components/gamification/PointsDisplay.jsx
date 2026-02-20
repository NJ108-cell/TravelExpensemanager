import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Star, Award, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function PointsDisplay({ gamification }) {
  const pointsToNextLevel = (gamification?.level || 1) * 100;
  const progressPercent = ((gamification?.total_points || 0) % 100);

  return (
    <Card className="border-[#2a2a2a] overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-sm text-[#B0B0B0] uppercase tracking-wide mb-1">Your Points</p>
            <div className="flex items-baseline gap-2">
              <motion.p 
                className="text-4xl font-bold"
                style={{ 
                  background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                {gamification?.total_points || 0}
              </motion.p>
              <span className="text-[#B0B0B0]">pts</span>
            </div>
          </div>
          <div className="w-16 h-16 rounded-full flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)' }}>
            <Trophy className="w-8 h-8 text-[#0a0a0a]" />
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[#B0B0B0]">Level {gamification?.level || 1}</span>
            <span className="text-[#FFD700] font-semibold">Level {(gamification?.level || 1) + 1}</span>
          </div>
          <div className="h-3 rounded-full bg-[#2a2a2a] overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #FFD700 0%, #FFC300 100%)' }}
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
          <p className="text-xs text-[#B0B0B0] text-center">
            {100 - progressPercent} points to next level
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3 mt-6 pt-6 border-t border-[#2a2a2a]">
          <div className="text-center">
            <div className="w-10 h-10 mx-auto mb-2 rounded-lg flex items-center justify-center bg-[#2a2a2a]">
              <Star className="w-5 h-5 text-[#FFD700]" />
            </div>
            <p className="text-sm font-semibold text-[#F9FAFB]">{gamification?.badges?.length || 0}</p>
            <p className="text-xs text-[#B0B0B0]">Badges</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto mb-2 rounded-lg flex items-center justify-center bg-[#2a2a2a]">
              <Zap className="w-5 h-5 text-[#FFD700]" />
            </div>
            <p className="text-sm font-semibold text-[#F9FAFB]">{gamification?.streak_days || 0}</p>
            <p className="text-xs text-[#B0B0B0]">Day Streak</p>
          </div>
          <div className="text-center">
            <div className="w-10 h-10 mx-auto mb-2 rounded-lg flex items-center justify-center bg-[#2a2a2a]">
              <Award className="w-5 h-5 text-[#FFD700]" />
            </div>
            <p className="text-sm font-semibold text-[#F9FAFB]">{gamification?.trips_completed || 0}</p>
            <p className="text-xs text-[#B0B0B0]">Trips</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
