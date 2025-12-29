
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { SKUData } from '../types';

interface DataVisualizationProps {
  inventory: SKUData[];
}

export const DataVisualization: React.FC<DataVisualizationProps> = ({ inventory }) => {
  const chartData = inventory.map(item => ({
    name: item.name.split(' ')[0],
    stock: item.currentStock,
    forecast: item.currentStock * 0.8 + Math.random() * 50,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/90 backdrop-blur-md p-4 border border-slate-100 shadow-xl rounded-2xl">
          <p className="font-black text-slate-800 mb-2 text-xs uppercase tracking-widest">{label}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between gap-6">
              <span className="text-xs text-slate-500 font-medium">Actual Stock:</span>
              <span className="text-sm font-black text-indigo-600">{payload[0].value}</span>
            </div>
            <div className="flex items-center justify-between gap-6">
              <span className="text-xs text-slate-500 font-medium">Forecast:</span>
              <span className="text-sm font-black text-rose-400">{payload[1].value.toFixed(0)}</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-xl font-black text-slate-800">Inventory Trends</h2>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">Real-time Stock vs. Demand Forecast</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-indigo-600"></div>
            <span className="text-xs font-bold text-slate-500">Actual</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-rose-400"></div>
            <span className="text-xs font-bold text-slate-500">Forecast</span>
          </div>
        </div>
      </div>
      
      <div className="h-[380px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorStock" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorForecast" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#f1f5f9" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
              dy={15}
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 10, fontWeight: 700, fill: '#94a3b8' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey="stock" 
              stroke="#6366f1" 
              strokeWidth={4} 
              fillOpacity={1} 
              fill="url(#colorStock)" 
              dot={{ r: 4, strokeWidth: 2, fill: '#fff', stroke: '#6366f1' }}
              activeDot={{ r: 8 }}
            />
            <Area 
              type="monotone" 
              dataKey="forecast" 
              stroke="#f43f5e" 
              strokeWidth={3} 
              strokeDasharray="5 5"
              fillOpacity={1} 
              fill="url(#colorForecast)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
