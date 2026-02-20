import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Users, MapPin, TrendingUp, Filter } from "lucide-react";
import { format } from "date-fns";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StatsCard from "../components/dashboard/StatsCard";

export default function AdminDashboard() {
  const [exportFilter, setExportFilter] = useState('all');

  const { data: trips = [], isLoading } = useQuery({
    queryKey: ['allTrips'],
    queryFn: () => base44.entities.Trip.list('-created_date'),
    initialData: [],
  });

  const { data: users = [] } = useQuery({
    queryKey: ['allUsers'],
    queryFn: () => base44.entities.User.list(),
    initialData: [],
  });

  const stats = {
    totalTrips: trips.length,
    submittedTrips: trips.filter(t => t.status === 'submitted').length,
    totalUsers: users.length,
    totalDistance: trips.reduce((sum, t) => sum + (t.distance || 0), 0).toFixed(1),
  };

  const exportData = () => {
    const filteredTrips = exportFilter === 'all' ? trips : trips.filter(t => t.status === exportFilter);
    
    const csvContent = [
      ['Trip Number', 'User', 'Origin Lat', 'Origin Long', 'Origin Time', 'Destination Lat', 'Destination Long', 'Destination Time', 'Mode', 'Purpose', 'Distance', 'Companions', 'Frequency', 'Cost', 'Status', 'Created Date'].join(','),
      ...filteredTrips.map(trip => [
        trip.trip_number,
        trip.created_by,
        trip.origin_lat,
        trip.origin_long,
        trip.origin_time,
        trip.destination_lat,
        trip.destination_long,
        trip.destination_time,
        trip.mode,
        trip.purpose,
        trip.distance || 0,
        trip.companions || 0,
        trip.frequency,
        trip.cost || 0,
        trip.status,
        format(new Date(trip.created_date), 'yyyy-MM-dd HH:mm:ss')
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `natpac-trips-${format(new Date(), 'yyyy-MM-dd')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen p-6 md:p-8" style={{ background: 'linear-gradient(135deg, #131313 0%, #1a1a1a 100%)' }}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-bold text-[#F9FAFB] mb-2">Admin Dashboard 🔐</h1>
            <p className="text-[#B0B0B0] text-lg">NATPAC Travel Data Management System</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Trips"
            value={stats.totalTrips}
            icon={MapPin}
            trend={`${stats.submittedTrips} submitted`}
          />
          <StatsCard
            title="Active Users"
            value={stats.totalUsers}
            icon={Users}
          />
          <StatsCard
            title="Total Distance"
            value={`${stats.totalDistance} km`}
            icon={TrendingUp}
          />
          <StatsCard
            title="Avg. per Trip"
            value={stats.totalTrips > 0 ? `${(stats.totalDistance / stats.totalTrips).toFixed(1)} km` : '0 km'}
            icon={MapPin}
          />
        </div>

        {/* Export Section */}
        <Card className="border-[#3C3C3C]" style={{ background: 'linear-gradient(135deg, #282828 0%, #1a1a1a 100%)' }}>
          <CardHeader className="border-b border-[#3C3C3C]">
            <CardTitle className="text-[#F9FAFB]">Export Data</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-end">
              <div className="flex-1">
                <label className="text-sm text-[#B0B0B0] mb-2 block">Filter by Status</label>
                <Select value={exportFilter} onValueChange={setExportFilter}>
                  <SelectTrigger className="bg-[#3C3C3C] border-[#B0B0B0] text-[#F9FAFB]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="bg-[#282828] border-[#3C3C3C]">
                    <SelectItem value="all">All Trips</SelectItem>
                    <SelectItem value="submitted">Submitted Only</SelectItem>
                    <SelectItem value="draft">Drafts Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button
                onClick={exportData}
                disabled={trips.length === 0}
                className="transition-all duration-300 hover:scale-105"
                style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)', color: '#131313' }}
              >
                <Download className="w-4 h-4 mr-2" />
                Export to CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Trips Table */}
        <Card className="border-[#3C3C3C]" style={{ background: 'linear-gradient(135deg, #282828 0%, #1a1a1a 100%)' }}>
          <CardHeader className="border-b border-[#3C3C3C]">
            <CardTitle className="text-[#F9FAFB]">Recent Trips</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-[#3C3C3C] hover:bg-transparent">
                    <TableHead className="text-[#B0B0B0]">Trip #</TableHead>
                    <TableHead className="text-[#B0B0B0]">User</TableHead>
                    <TableHead className="text-[#B0B0B0]">Mode</TableHead>
                    <TableHead className="text-[#B0B0B0]">Purpose</TableHead>
                    <TableHead className="text-[#B0B0B0]">Distance</TableHead>
                    <TableHead className="text-[#B0B0B0]">Status</TableHead>
                    <TableHead className="text-[#B0B0B0]">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-8 text-[#B0B0B0]">
                        Loading trips...
                      </TableCell>
                    </TableRow>
                  ) : trips.slice(0, 10).map((trip) => (
                    <TableRow key={trip.id} className="border-[#3C3C3C] hover:bg-[#1a1a1a]">
                      <TableCell className="text-[#F9FAFB] font-medium">{trip.trip_number}</TableCell>
                      <TableCell className="text-[#B0B0B0]">{trip.created_by}</TableCell>
                      <TableCell className="text-[#F9FAFB]">
                        {trip.mode?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </TableCell>
                      <TableCell className="text-[#F9FAFB]">
                        {trip.purpose?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                      </TableCell>
                      <TableCell className="text-[#FFD700] font-medium">
                        {trip.distance ? `${trip.distance} km` : 'N/A'}
                      </TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          trip.status === 'submitted' 
                            ? 'bg-[#FFD700] text-[#131313]' 
                            : 'bg-[#3C3C3C] text-[#B0B0B0]'
                        }`}>
                          {trip.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-[#B0B0B0] text-sm">
                        {format(new Date(trip.created_date), 'MMM d, yyyy')}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}