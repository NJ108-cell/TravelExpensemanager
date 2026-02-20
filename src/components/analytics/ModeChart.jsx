import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#FFD700', '#FFC300', '#FF8C00', '#FF6B35', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];

export default function ModeChart({ trips }) {
  const modeData = trips.reduce((acc, trip) => {
    const mode = trip.mode || 'unknown';
    acc[mode] = (acc[mode] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(modeData).map(([name, value]) => ({
    name: name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
    value
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip 
          contentStyle={{ 
            background: '#1a1a1a', 
            border: '1px solid #2a2a2a',
            borderRadius: '8px',
            color: '#F9FAFB'
          }}
        />
        <Legend 
          wrapperStyle={{ color: '#F9FAFB' }}
          iconType="circle"
        />
      </PieChart>
    </ResponsiveContainer>
  );
}