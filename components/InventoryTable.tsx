
import React from 'react';
import { SKUData } from '../types';

interface InventoryTableProps {
  inventory: SKUData[];
}

export const InventoryTable: React.FC<InventoryTableProps> = ({ inventory }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-50">
            <th className="px-4 py-4 text-left font-semibold">#</th>
            <th className="px-4 py-4 text-left font-semibold">Product Info</th>
            <th className="px-4 py-4 text-center font-semibold">Stock</th>
            <th className="px-4 py-4 text-center font-semibold">Sales</th>
            <th className="px-4 py-4 text-center font-semibold">Status</th>
            <th className="px-4 py-4 text-right font-semibold">Price</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {inventory.map((item, index) => {
            const stockoutRisk = item.currentStock < (item.avgDailySales * item.leadTimeDays + item.safetyStock);
            const overstockRisk = item.currentStock > (2 * item.reorderLevel);
            
            // Adjusting base price to be more localized and fit the 75k total cap
            const basePrice = 149;
            const priceIncrement = (index % 10) * 50;
            const price = basePrice + priceIncrement;

            return (
              <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors">
                <td className="px-4 py-5 text-sm text-slate-400">{index + 1}</td>
                <td className="px-4 py-5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center p-2">
                       <img src={`https://ui-avatars.com/api/?name=${item.name}&background=f1f5f9&color=64748b&bold=true`} alt="" className="rounded-lg" />
                    </div>
                    <div>
                      <div className="font-bold text-slate-800 text-sm">{item.name}</div>
                      <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">{item.category}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-5 text-center">
                  <span className="font-bold text-slate-700">{item.currentStock}</span>
                </td>
                <td className="px-4 py-5 text-center">
                  <span className="text-sm font-medium text-slate-500">{item.avgDailySales}</span>
                </td>
                <td className="px-4 py-5 text-center">
                  {stockoutRisk ? (
                    <span className="px-3 py-1 bg-rose-50 text-rose-600 text-[10px] font-black rounded-lg">CRITICAL</span>
                  ) : overstockRisk ? (
                    <span className="px-3 py-1 bg-amber-50 text-amber-600 text-[10px] font-black rounded-lg">EXCESS</span>
                  ) : (
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black rounded-lg">OPTIMAL</span>
                  )}
                </td>
                <td className="px-4 py-5 text-right font-black text-slate-800 text-sm">
                  ₹{price.toLocaleString('en-IN')}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
