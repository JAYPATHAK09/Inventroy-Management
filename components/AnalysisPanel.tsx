
import React from 'react';
import { InventoryAnalysis } from '../types';
import { Sparkles, AlertCircle, Package, Factory, Zap, ShieldCheck } from 'lucide-react';

interface AnalysisPanelProps {
  analysis: InventoryAnalysis;
}

export const AnalysisPanel: React.FC<AnalysisPanelProps> = ({ analysis }) => {
  return (
    <div className="space-y-6">
      {/* Header Widget */}
      <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">
        <Sparkles className="absolute top-4 right-4 text-indigo-400 animate-pulse" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest">Nex-AI Assessment</p>
              <h2 className="text-2xl font-black">{analysis.summary.healthStatus} Health</h2>
            </div>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">{analysis.summary.shortSummary}</p>
        </div>
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-indigo-600/20 rounded-full blur-3xl"></div>
      </div>

      {/* Critical Risks Widget */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <AlertCircle className="w-5 h-5 text-rose-500" />
          <h3 className="font-bold text-slate-800">Priority Stock Alerts</h3>
        </div>
        <div className="space-y-4">
          {analysis.stockoutRisks.map((risk, i) => (
            <div key={i} className="flex gap-4 items-center group">
              <div className="w-1.5 h-12 bg-rose-500 rounded-full"></div>
              <div className="flex-1">
                <p className="font-bold text-slate-800 text-sm">{risk.skuName}</p>
                <p className="text-xs text-slate-400 leading-tight">{risk.reason}</p>
              </div>
              <div className="text-[10px] font-black px-2 py-1 bg-rose-50 text-rose-600 rounded-lg uppercase">{risk.severity}</div>
            </div>
          ))}
          {analysis.stockoutRisks.length === 0 && <p className="text-slate-300 text-sm italic">Clean health. No priority risks.</p>}
        </div>
      </div>

      {/* Action Plan */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <Package className="w-5 h-5 text-indigo-500" />
          <h3 className="font-bold text-slate-800">Replenishment Plan</h3>
        </div>
        <div className="space-y-4">
          {analysis.recommendations.map((rec, i) => (
            <div key={i} className="p-4 bg-slate-50 rounded-2xl flex items-center justify-between border border-transparent hover:border-indigo-100 transition-all">
              <div>
                <p className="font-bold text-slate-800 text-sm">{rec.skuName}</p>
                <p className="text-[10px] font-bold text-slate-400">STOCKOUT IN {rec.daysToStockout} DAYS</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-black text-indigo-600">+{rec.suggestedQuantity}</p>
                <p className="text-[8px] font-bold text-slate-400 uppercase">Order Qty</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Strategy Suggestions */}
      <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100">
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-5 h-5 text-indigo-600" />
          <h3 className="font-bold text-slate-800">AI Strategy</h3>
        </div>
        <ul className="space-y-3">
          {analysis.processImprovements.slice(0, 3).map((step, i) => (
            <li key={i} className="text-xs font-medium text-slate-600 flex gap-2">
              <span className="text-indigo-600 font-black">•</span> {step}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
