import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

export default function StatsCard({ title, value, icon: Icon, trend, gradient }) {
  return (
    <Card 
      className="border-[#3C3C3C] overflow-hidden hover-lift"
      style={{ background: gradient || 'linear-gradient(135deg, #282828 0%, #1a1a1a 100%)' }}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-sm font-medium text-[#B0B0B0] uppercase tracking-wide">{title}</p>
            <p className="text-3xl font-bold text-[#F9FAFB] mt-2">{value}</p>
          </div>
          <div className="w-12 h-12 rounded-xl flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)' }}>
            <Icon className="w-6 h-6 text-[#131313]" />
          </div>
        </div>
        {trend && (
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp className="w-4 h-4 text-[#FFD700]" />
            <span className="text-[#FFD700] font-medium">{trend}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}