import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Filter } from "lucide-react";
import TripCard from "../components/trip/TripCard";

export default function TripList() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [modeFilter, setModeFilter] = useState('all');

  const { data: trips = [], isLoading } = useQuery({
    queryKey: ['trips'],
    queryFn: () => base44.entities.Trip.list('-created_date'),
    initialData: [],
  });

  const filteredTrips = trips.filter(trip => {
    const matchesSearch = searchQuery === '' || 
      trip.trip_number?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.origin_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      trip.destination_name?.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || trip.status === statusFilter;
    const matchesMode = modeFilter === 'all' || trip.mode === modeFilter;
    
    return matchesSearch && matchesStatus && matchesMode;
  });

  return (
    <div className="min-h-screen p-6 md:p-8" style={{ background: 'linear-gradient(135deg, #131313 0%, #1a1a1a 100%)' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(createPageUrl("Dashboard"))}
            className="border-[#3C3C3C] text-[#F9FAFB] hover:bg-[#282828]"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-[#F9FAFB]">My Trips</h1>
            <p className="text-[#B0B0B0] mt-1">{filteredTrips.length} trips found</p>
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#B0B0B0]" />
            <Input
              placeholder="Search trips..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-[#282828] border-[#3C3C3C] text-[#F9FAFB] focus:border-[#FFD700]"
            />
          </div>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="bg-[#282828] border-[#3C3C3C] text-[#F9FAFB]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent className="bg-[#282828] border-[#3C3C3C]">
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="draft">Draft</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
            </SelectContent>
          </Select>

          <Select value={modeFilter} onValueChange={setModeFilter}>
            <SelectTrigger className="bg-[#282828] border-[#3C3C3C] text-[#F9FAFB]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filter by mode" />
            </SelectTrigger>
            <SelectContent className="bg-[#282828] border-[#3C3C3C]">
              <SelectItem value="all">All Modes</SelectItem>
              <SelectItem value="walking">Walking</SelectItem>
              <SelectItem value="bicycle">Bicycle</SelectItem>
              <SelectItem value="motorcycle">Motorcycle</SelectItem>
              <SelectItem value="car">Car</SelectItem>
              <SelectItem value="bus">Bus</SelectItem>
              <SelectItem value="train">Train</SelectItem>
              <SelectItem value="metro">Metro</SelectItem>
              <SelectItem value="auto_rickshaw">Auto Rickshaw</SelectItem>
              <SelectItem value="taxi">Taxi</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Trip Grid */}
        {isLoading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-[#3C3C3C] border-t-[#FFD700]"></div>
            <p className="text-[#B0B0B0] mt-4 text-lg">Loading trips...</p>
          </div>
        ) : filteredTrips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTrips.map((trip) => (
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
            <Search className="w-16 h-16 text-[#FFD700] mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-[#F9FAFB] mb-2">No trips found</h3>
            <p className="text-[#B0B0B0]">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}