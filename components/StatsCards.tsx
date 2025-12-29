
import React from 'react';
import { SKUData } from '../types';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatsCardsProps {
  inventory: SKUData[];
}

const miniChartData = [
  { val: 400 }, { val: 600 }, { val: 500 }, { val: 700 }, { val: 600 }, { val: 800 }, { val: 900 }
];

export const StatsCards: React.FC<StatsCardsProps> = ({ inventory }) => {
  const totalStockCount = inventory.reduce((acc, item) => acc + item.currentStock, 0);
  const averageSales = inventory.reduce((acc, item) => acc + item.avgDailySales, 0) / inventory.length;
  const stockoutRiskCount = inventory.filter(
    item => item.currentStock < (item.avgDailySales * item.leadTimeDays + item.safetyStock)
  ).length;

  // Cap the total inventory value at ₹75,000 for display
  const displayInventoryValue = Math.min(75000, totalStockCount * 12); 

  const stats = [
    { 
      label: 'Inventory Value', 
      value: `₹${displayInventoryValue.toLocaleString('en-IN')}`, 
      trend: '+5.2%', 
      isUp: true, 
      color: '#6366f1' 
    },
    { 
      label: 'Avg Daily Units', 
      value: averageSales.toFixed(1), 
      trend: '-3.3%', 
      isUp: false, 
      color: '#3b82f6' 
    },
    { 
      label: 'Active SKUs', 
      value: inventory.length, 
      trend: '+1.2%', 
      isUp: true, 
      color: '#10b981' 
    },
    { 
      label: 'At-Risk Items', 
      value: stockoutRiskCount, 
      trend: '+2.4%', 
      isUp: false, 
      color: '#f43f5e' 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-md transition-all">
          <div className="relative z-10 flex justify-between h-full">
            <div className="flex flex-col justify-between">
              <div>
                <p className="text-sm font-medium text-slate-400 mb-1">{stat.label}</p>
                <p className="text-3xl font-black text-slate-800 tracking-tight">{stat.value}</p>
              </div>
              <div className={`mt-4 flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg w-fit ${stat.isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.trend}
              </div>
            </div>
            
            <div className="w-32 h-20 -mr-2">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={miniChartData}>
                  <defs>
                    <linearGradient id={`grad-${idx}`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={stat.color} stopOpacity={0.3}/>
                      <stop offset="95%" stopColor={stat.color} stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="val" 
                    stroke={stat.color} 
                    strokeWidth={3} 
                    fillOpacity={1} 
                    fill={`url(#grad-${idx})`} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
