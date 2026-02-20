import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function PurposeChart({ trips }) {
  const purposeData = trips.reduce((acc, trip) => {
    const purpose = trip.purpose || 'unknown';
    acc[purpose] = (acc[purpose] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(purposeData).map(([name, count]) => ({
    name: name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    count
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#2a2a2a" />
        <XAxis 
          dataKey="name" 
          angle={-45} 
          textAnchor="end" 
          height={100}
          stroke="#9a9a9a"
          style={{ fontSize: '12px' }}
        />
        <YAxis stroke="#9a9a9a" />
        <Tooltip 
          contentStyle={{ 
            background: '#1a1a1a', 
            border: '1px solid #2a2a2a',
            borderRadius: '8px',
            color: '#F9FAFB'
          }}
        />
        <Legend wrapperStyle={{ color: '#F9FAFB' }} />
        <Bar dataKey="count" fill="#FFD700" name="Trip Count" />
      </BarChart>
    </ResponsiveContainer>
  );
}
