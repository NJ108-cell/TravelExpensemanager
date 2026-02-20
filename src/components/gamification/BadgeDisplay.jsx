import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Lock } from "lucide-react";
import { motion } from "framer-motion";

const AVAILABLE_BADGES = [
  { id: 'first_trip', name: 'First Steps', description: 'Complete your first trip', icon: '🎯', requirement: 1 },
  { id: 'trip_10', name: 'Traveler', description: 'Complete 10 trips', icon: '🚀', requirement: 10 },
  { id: 'trip_50', name: 'Explorer', description: 'Complete 50 trips', icon: '🌍', requirement: 50 },
  { id: 'trip_100', name: 'Road Warrior', description: 'Complete 100 trips', icon: '⭐', requirement: 100 },
  { id: 'streak_7', name: 'Consistent', description: '7-day streak', icon: '🔥', requirement: 7 },
  { id: 'streak_30', name: 'Dedicated', description: '30-day streak', icon: '💎', requirement: 30 },
  { id: 'distance_100', name: 'Century', description: 'Travel 100km total', icon: '🛣️', requirement: 100 },
  { id: 'distance_1000', name: 'Pathfinder', description: 'Travel 1000km total', icon: '🗺️', requirement: 1000 },
  { id: 'eco_warrior', name: 'Eco Warrior', description: 'Use public transport 20 times', icon: '🌱', requirement: 20 },
];

export default function BadgeDisplay({ gamification }) {
  const earnedBadges = gamification?.badges || [];

  return (
    <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
      <CardHeader className="border-b border-[#2a2a2a]">
        <CardTitle className="text-[#F9FAFB] flex items-center gap-2">
          <Award className="w-5 h-5 text-[#FFD700]" />
          Badge Collection
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {AVAILABLE_BADGES.map((badge, index) => {
            const isEarned = earnedBadges.includes(badge.id);
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className={`relative p-4 rounded-xl text-center transition-all duration-300 ${
                  isEarned 
                    ? 'bg-gradient-to-br from-[#FFD700]/20 to-[#FFC300]/20 border-2 border-[#FFD700] hover:scale-105' 
                    : 'bg-[#2a2a2a] border border-[#3C3C3C] opacity-60'
                }`}
              >
                {!isEarned && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-xl">
                    <Lock className="w-6 h-6 text-[#B0B0B0]" />
                  </div>
                )}
                <div className="text-4xl mb-2">{badge.icon}</div>
                <h4 className="font-bold text-sm text-[#F9FAFB] mb-1">{badge.name}</h4>
                <p className="text-xs text-[#B0B0B0]">{badge.description}</p>
              </motion.div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
