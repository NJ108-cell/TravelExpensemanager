import React from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Plus, MapPin, TrendingUp, Clock, DollarSign } from "lucide-react";
import StatsCard from "../components/dashboard/StatsCard";
import TripCard from "../components/trip/TripCard";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const { data: trips = [], isLoading } = useQuery({
    queryKey: ['trips'],
    queryFn: () => base44.entities.Trip.list('-created_date'),
    initialData: [],
  });

  const { data: user } = useQuery({
    queryKey: ['currentUser'],
    queryFn: () => base44.auth.me(),
  });

  const stats = {
    total: trips.length,
    submitted: trips.filter(t => t.status === 'submitted').length,
    totalDistance: trips.reduce((sum, t) => sum + (t.distance || 0), 0).toFixed(1),
    totalCost: trips.reduce((sum, t) => sum + (t.cost || 0), 0).toFixed(2),
  };

  const recentTrips = trips.slice(0, 3);

  return (
    <div className="min-h-screen p-6 md:p-8" style={{ background: 'linear-gradient(135deg, #131313 0%, #1a1a1a 100%)' }}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-bold text-[#F9FAFB] mb-2">
              Welcome back, {user?.full_name || 'Traveler'}! 👋
            </h1>
            <p className="text-[#B0B0B0] text-lg">Track your journeys and contribute to transportation research</p>
          </div>
          <Link to={createPageUrl("CaptureTrip")}>
            <Button 
              className="transition-all duration-300 hover:scale-105 golden-glow text-lg px-6 py-6"
              style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)', color: '#131313' }}
            >
              <Plus className="w-5 h-5 mr-2" />
              Capture New Trip
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Trips"
            value={stats.total}
            icon={MapPin}
            trend={`${stats.submitted} submitted`}
          />
          <StatsCard
            title="Distance Traveled"
            value={`${stats.totalDistance} km`}
            icon={TrendingUp}
          />
          <StatsCard
            title="Total Cost"
            value={`₹${stats.totalCost}`}
            icon={DollarSign}
          />
          <StatsCard
            title="Avg. Distance"
            value={stats.total > 0 ? `${(stats.totalDistance / stats.total).toFixed(1)} km` : '0 km'}
            icon={Clock}
          />
        </div>

        {/* Recent Trips */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-[#F9FAFB]">Recent Trips</h2>
            <Link to={createPageUrl("TripList")}>
              <Button 
                variant="outline" 
                className="border-[#3C3C3C] text-[#FFD700] hover:bg-[#282828]"
              >
                View All
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-[#3C3C3C] border-t-[#FFD700]"></div>
              <p className="text-[#B0B0B0] mt-4">Loading trips...</p>
            </div>
          ) : recentTrips.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentTrips.map((trip) => (
                <TripCard 
                  key={trip.id} 
                  trip={trip} 
                  onClick={() => navigate(createPageUrl("TripDetail") + `?id=${trip.id}`)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 rounded-xl border-2 border-dashed border-[#3C3C3C]"
                 style={{ background: 'linear-gradient(135deg, #282828 0%, #1a1a1a 100%)' }}>
              <MapPin className="w-16 h-16 text-[#FFD700] mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-[#F9FAFB] mb-2">No trips yet</h3>
              <p className="text-[#B0B0B0] mb-6">Start tracking your journeys today</p>
              <Link to={createPageUrl("CaptureTrip")}>
                <Button 
                  className="transition-all duration-300 hover:scale-105"
                  style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)', color: '#131313' }}
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Capture Your First Trip
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}