import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Navigation, TrendingUp } from "lucide-react";

export default function CommonRoutesDisplay({ trips }) {
  const routeFrequency = {};

  trips.forEach(trip => {
    if (trip.origin_name && trip.destination_name) {
      const routeKey = `${trip.origin_name}|||${trip.destination_name}`;
      if (!routeFrequency[routeKey]) {
        routeFrequency[routeKey] = {
          origin: trip.origin_name,
          destination: trip.destination_name,
          count: 0,
          totalDistance: 0,
          totalCost: 0
        };
      }
      routeFrequency[routeKey].count++;
      routeFrequency[routeKey].totalDistance += trip.distance || 0;
      routeFrequency[routeKey].totalCost += trip.cost || 0;
    }
  });

  const commonRoutes = Object.values(routeFrequency)
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  return (
    <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
      <CardHeader className="border-b border-[#2a2a2a]">
        <CardTitle className="text-[#F9FAFB] flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-[#FFD700]" />
          Most Common Routes
        </CardTitle>
      </CardHeader>
      <CardContent className="p-6 space-y-4">
        {commonRoutes.length > 0 ? (
          commonRoutes.map((route, index) => (
            <div 
              key={index}
              className="p-4 rounded-lg border border-[#2a2a2a] hover:border-[#FFD700] transition-all duration-300"
              style={{ background: '#2a2a2a' }}
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)' }}>
                  <span className="text-[#0a0a0a] font-bold text-sm">#{index + 1}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-[#FFD700]" />
                    <p className="text-[#F9FAFB] font-medium line-clamp-1">{route.origin}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Navigation className="w-4 h-4 text-[#FFC300]" />
                    <p className="text-[#F9FAFB] font-medium line-clamp-1">{route.destination}</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#3C3C3C]">
                <div>
                  <p className="text-xs text-[#B0B0B0] mb-1">Frequency</p>
                  <p className="text-sm font-bold text-[#FFD700]">{route.count} trips</p>
                </div>
                <div>
                  <p className="text-xs text-[#B0B0B0] mb-1">Avg. Distance</p>
                  <p className="text-sm font-bold text-[#F9FAFB]">{(route.totalDistance / route.count).toFixed(1)} km</p>
                </div>
                <div>
                  <p className="text-xs text-[#B0B0B0] mb-1">Avg. Cost</p>
                  <p className="text-sm font-bold text-[#F9FAFB]">₹{(route.totalCost / route.count).toFixed(2)}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-[#B0B0B0] py-8">No route data available yet</p>
        )}
      </CardContent>
    </Card>
  );
}