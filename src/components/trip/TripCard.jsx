import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Navigation, DollarSign, Users } from "lucide-react";
import { format } from "date-fns";

const modeIcons = {
  walking: "🚶",
  bicycle: "🚲",
  motorcycle: "🏍️",
  car: "🚗",
  bus: "🚌",
  train: "🚆",
  metro: "🚇",
  auto_rickshaw: "🛺",
  taxi: "🚕",
  other: "🚀"
};

export default function TripCard({ trip, onClick }) {
  return (
    <Card 
      onClick={onClick}
      className="border-[#3C3C3C] overflow-hidden cursor-pointer hover-lift transition-all duration-300"
      style={{ background: 'linear-gradient(135deg, #282828 0%, #1a1a1a 100%)' }}
    >
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{modeIcons[trip.mode] || "🚀"}</span>
            <div>
              <h3 className="font-bold text-lg text-[#F9FAFB]">
                {trip.mode?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </h3>
              <p className="text-sm text-[#B0B0B0]">{trip.trip_number}</p>
            </div>
          </div>
          <Badge 
            className={trip.status === 'submitted' 
              ? 'bg-[#FFD700] text-[#131313]' 
              : 'bg-[#3C3C3C] text-[#B0B0B0]'
            }
          >
            {trip.status}
          </Badge>
        </div>

        <div className="space-y-3">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#FFD700] mt-1 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-[#B0B0B0]">From</p>
              <p className="text-[#F9FAFB] font-medium line-clamp-1">
                {trip.origin_name || `${trip.origin_lat?.toFixed(4)}, ${trip.origin_long?.toFixed(4)}`}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Navigation className="w-4 h-4 text-[#FFC300] mt-1 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-[#B0B0B0]">To</p>
              <p className="text-[#F9FAFB] font-medium line-clamp-1">
                {trip.destination_name || `${trip.destination_lat?.toFixed(4)}, ${trip.destination_long?.toFixed(4)}`}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[#3C3C3C]">
            <div className="flex items-center gap-4 text-sm">
              {trip.origin_time && (
                <div className="flex items-center gap-1 text-[#B0B0B0]">
                  <Clock className="w-3 h-3" />
                  {format(new Date(trip.origin_time), 'MMM d, HH:mm')}
                </div>
              )}
              {trip.cost > 0 && (
                <div className="flex items-center gap-1 text-[#FFD700]">
                  <DollarSign className="w-3 h-3" />
                  ₹{trip.cost}
                </div>
              )}
              {trip.companions > 0 && (
                <div className="flex items-center gap-1 text-[#B0B0B0]">
                  <Users className="w-3 h-3" />
                  {trip.companions}
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}