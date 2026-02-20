import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";

export default function LocationHeatmap({ trips }) {
  const locationFrequency = trips.reduce((acc, trip) => {
    const origin = trip.origin_name || 'Unknown';
    const destination = trip.destination_name || 'Unknown';
    
    acc[origin] = (acc[origin] || 0) + 1;
    acc[destination] = (acc[destination] || 0) + 1;
    
    return acc;
  }, {});

  const sortedLocations = Object.entries(locationFrequency)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10);

  const maxCount = sortedLocations[0]?.[1] || 1;

  return (
    <div className="space-y-3">
      {sortedLocations.map(([location, count], index) => {
        const percentage = (count / maxCount) * 100;
        return (
          <div key={index} className="space-y-1">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#FFD700]" />
                <span className="text-[#F9FAFB] font-medium truncate max-w-[200px]">
                  {location}
                </span>
              </div>
              <span className="text-[#9a9a9a]">{count} trips</span>
            </div>
            <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${percentage}%`,
                  background: 'linear-gradient(90deg, #FFD700 0%, #FFC300 100%)'
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}