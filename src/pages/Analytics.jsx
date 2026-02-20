import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Download, BarChart3, PieChart, TrendingUp, MapPin } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import TravelModeChart from "../components/analytics/TravelModeChart";
import CostAnalysisChart from "../components/analytics/CostAnalysisChart";
import CommonRoutesDisplay from "../components/analytics/CommonRoutesDisplay";
import { format, subDays, subMonths } from "date-fns";

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('all');

  const { data: trips = [], isLoading } = useQuery({
    queryKey: ['trips'],
    queryFn: () => base44.entities.Trip.list('-created_date'),
    initialData: [],
  });

  const filteredTrips = trips.filter(trip => {
    if (timeRange === 'all') return true;
    const tripDate = new Date(trip.created_date);
    const now = new Date();
    
    if (timeRange === '7days') return tripDate >= subDays(now, 7);
    if (timeRange === '30days') return tripDate >= subDays(now, 30);
    if (timeRange === '6months') return tripDate >= subMonths(now, 6);
    return true;
  });

  const stats = {
    totalTrips: filteredTrips.length,
    totalDistance: filteredTrips.reduce((sum, t) => sum + (t.distance || 0), 0).toFixed(1),
    totalCost: filteredTrips.reduce((sum, t) => sum + (t.cost || 0), 0).toFixed(2),
    avgDistance: filteredTrips.length > 0 
      ? (filteredTrips.reduce((sum, t) => sum + (t.distance || 0), 0) / filteredTrips.length).toFixed(1)
      : '0',
    avgCost: filteredTrips.length > 0
      ? (filteredTrips.reduce((sum, t) => sum + (t.cost || 0), 0) / filteredTrips.length).toFixed(2)
      : '0',
  };

  const exportReport = () => {
    const reportData = [
      '=== NATPAC Travel Analytics Report ===',
      `Generated: ${format(new Date(), 'PPpp')}`,
      `Time Range: ${timeRange === 'all' ? 'All Time' : timeRange}`,
      '',
      '--- Summary Statistics ---',
      `Total Trips: ${stats.totalTrips}`,
      `Total Distance: ${stats.totalDistance} km`,
      `Total Cost: ₹${stats.totalCost}`,
      `Average Distance per Trip: ${stats.avgDistance} km`,
      `Average Cost per Trip: ₹${stats.avgCost}`,
      '',
      '--- Mode Distribution ---',
    ];

    const modeData = {};
    filteredTrips.forEach(trip => {
      if (trip.mode) {
        modeData[trip.mode] = (modeData[trip.mode] || 0) + 1;
      }
    });

    Object.entries(modeData).forEach(([mode, count]) => {
      const percentage = ((count / stats.totalTrips) * 100).toFixed(1);
      reportData.push(`${mode.replace(/_/g, ' ')}: ${count} trips (${percentage}%)`);
    });

    const blob = new Blob([reportData.join('\n')], { type: 'text/plain' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `analytics-report-${format(new Date(), 'yyyy-MM-dd')}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen p-6 md:p-8" style={{ background: 'linear-gradient(135deg, #0a0a0a 0%, #141414 100%)' }}>
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-bold text-[#F9FAFB] mb-2">Analytics Dashboard 📊</h1>
            <p className="text-[#B0B0B0] text-lg">Insights into your travel patterns and habits</p>
          </div>
          <div className="flex gap-3">
            <Select value={timeRange} onValueChange={setTimeRange}>
              <SelectTrigger className="w-40 bg-[#1a1a1a] border-[#2a2a2a] text-[#F9FAFB]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#1a1a1a] border-[#2a2a2a]">
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="7days">Last 7 Days</SelectItem>
                <SelectItem value="30days">Last 30 Days</SelectItem>
                <SelectItem value="6months">Last 6 Months</SelectItem>
              </SelectContent>
            </Select>
            <Button
              onClick={exportReport}
              className="transition-all duration-300 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)', color: '#0a0a0a' }}
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)' }}>
                  <MapPin className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <p className="text-sm text-[#B0B0B0] uppercase">Total Trips</p>
              </div>
              <p className="text-3xl font-bold text-[#FFD700]">{stats.totalTrips}</p>
            </CardContent>
          </Card>

          <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)' }}>
                  <TrendingUp className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <p className="text-sm text-[#B0B0B0] uppercase">Total Distance</p>
              </div>
              <p className="text-3xl font-bold text-[#F9FAFB]">{stats.totalDistance} km</p>
            </CardContent>
          </Card>

          <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center"
                     style={{ background: 'linear-gradient(135deg, #FFD700 0%, #FFC300 100%)' }}>
                  <BarChart3 className="w-5 h-5 text-[#0a0a0a]" />
                </div>
                <p className="text-sm text-[#B0B0B0] uppercase">Total Cost</p>
              </div>
              <p className="text-3xl font-bold text-[#F9FAFB]">₹{stats.totalCost}</p>
            </CardContent>
          </Card>

          <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#2a2a2a]">
                  <PieChart className="w-5 h-5 text-[#FFD700]" />
                </div>
                <p className="text-sm text-[#B0B0B0] uppercase">Avg Distance</p>
              </div>
              <p className="text-3xl font-bold text-[#F9FAFB]">{stats.avgDistance} km</p>
            </CardContent>
          </Card>

          <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-[#2a2a2a]">
                  <BarChart3 className="w-5 h-5 text-[#FFD700]" />
                </div>
                <p className="text-sm text-[#B0B0B0] uppercase">Avg Cost</p>
              </div>
              <p className="text-3xl font-bold text-[#F9FAFB]">₹{stats.avgCost}</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid lg:grid-cols-2 gap-6">
          <TravelModeChart trips={filteredTrips} />
          <CostAnalysisChart trips={filteredTrips} />
        </div>

        {/* Common Routes */}
        <CommonRoutesDisplay trips={filteredTrips} />
      </div>
    </div>
  );
}