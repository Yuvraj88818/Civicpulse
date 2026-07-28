import React from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const StatusChart = ({ data = [] }) => {
  const filteredData = data.filter((item) => item.value > 0);

  if (!filteredData || filteredData.length === 0) {
    return (
      <div className="glass-panel rounded-2xl p-5 flex flex-col items-center justify-center h-full min-h-[300px]">
        <h3 className="text-base font-semibold text-slate-100 mb-4 self-start">Complaints Status Distribution</h3>
        <p className="text-sm text-slate-500">No status data available.</p>
      </div>
    );
  }

  return (
    <div className="glass-panel rounded-2xl p-5">
      <h3 className="text-base font-semibold text-slate-100 mb-4">Complaints Status Distribution</h3>
      <div className="h-72 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={filteredData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={95}
              paddingAngle={4}
              dataKey="value"
            >
              {filteredData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="#111827" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#0F172A',
                borderColor: '#334155',
                borderRadius: '0.75rem',
                color: '#F8FAFC',
                fontSize: '12px'
              }}
            />
            <Legend
              formatter={(value) => <span className="text-xs text-slate-300 font-medium">{value}</span>}
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatusChart;
