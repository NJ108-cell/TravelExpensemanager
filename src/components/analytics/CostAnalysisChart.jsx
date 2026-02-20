import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { format, startOfMonth, endOfMonth, eachMonthOfInterval, subMonths } from 'date-fns';

export default function CostAnalysisChart({ trips }) {
  const last6Months = eachMonthOfInterval({
    start: subMonths(new Date(), 5),
    end: new Date()
  });

  const monthlyData = last6Months.map(month => {
    const monthTrips = trips.filter(trip => {
      const tripDate = new Date(trip.created_date);
      return tripDate >= startOfMonth(month) && tripDate <= endOfMonth(month);
    });

    const totalCost = monthTrips.reduce((sum, trip) => sum + (trip.cost || 0), 0);
    const tripCount = monthTrips.length;

    return {
      month: format(month, 'MMM yyyy'),
      cost: parseFloat(totalCost.toFixed(2)),
      trips: tripCount
    };
  });

  return (
    <Card className="border-[#2a2a2a]" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)' }}>
      <CardHeader className="border-b border-[#2a2a2a]">
        <CardTitle className="text-[#F9FAFB]">Monthly Cost Analysis</CardTitle>
      </CardHeader>
      <CardContent className="p-6">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
            <XAxis dataKey="month" stroke="#B0B0B0" />
            <YAxis stroke="#B0B0B0" />
            <Tooltip 
              contentStyle={{ background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '8px' }}
              labelStyle={{ color: '#F9FAFB' }}
            />
            <Legend wrapperStyle={{ color: '#F9FAFB' }} />
            <Bar dataKey="cost" fill="#FFD700" name="Total Cost (₹)" />
            <Bar dataKey="trips" fill="#FFC300" name="Trip Count" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}