import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lock } from "lucide-react";

const badgeEmojis = {
  'First Trip': '🎯',
  'Explorer': '🗺️',
  'Eco Warrior': '🌱',
  'Commuter': '🚆',
  'Road Warrior': '🚗',
  'Week Streak': '🔥',
  'Month Streak': '⚡',
  'Data Champion': '👑',
  'Distance Master': '🏃',
  'Cost Saver': '💰'
};

export default function BadgeCard({ badge, unlocked }) {
  return (
    <Card 
      className={`border-[#2a2a2a] transition-all duration-300 ${unlocked ? 'hover-lift' : 'opacity-50'}`}
      style={{ background: unlocked ? 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' : '#0f0f0f' }}
    >
      <CardContent className="p-6 text-center">
        <div className="relative inline-block mb-4">
          <div 
            className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl ${unlocked ? 'golden-glow' : ''}`}
            style={{ background: unlocked ? 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)' : '#1a1a1a' }}
          >
            {unlocked ? (badgeEmojis[badge.name] || '🏆') : <Lock className="w-8 h-8 text-[#9a9a9a]" />}
          </div>
          {unlocked && (
            <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-xs">✓</span>
            </div>
          )}
        </div>
        <h3 className="font-bold text-[#F9FAFB] mb-2">{badge.name}</h3>
        <p className="text-sm text-[#9a9a9a] mb-3">{badge.description}</p>
        <Badge 
          className={unlocked ? 'bg-[#FFD700] text-[#0a0a0a]' : 'bg-[#1a1a1a] text-[#9a9a9a]'}
        >
          {badge.points} points
        </Badge>
      </CardContent>
    </Card>
  );
}