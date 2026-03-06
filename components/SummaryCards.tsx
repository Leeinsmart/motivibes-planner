
import React from 'react';
import { YearlyFinancials } from '../types';
import { calculateMetrics, formatCurrency } from '../utils/formatters';
import { DollarSign, TrendingDown, Activity, Briefcase } from 'lucide-react';

interface SummaryCardsProps {
  data: YearlyFinancials[];
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ data }) => {
  // Aggregate data for the 5-year period (2026-2030)
  const totalMetrics = data.reduce((acc, year) => {
    const metrics = calculateMetrics(year);
    return {
      revenue: acc.revenue + metrics.totalRevenue,
      netIncome: acc.netIncome + metrics.netIncome,
      expenses: acc.expenses + metrics.totalCOGS + metrics.totalOpEx,
    };
  }, { revenue: 0, netIncome: 0, expenses: 0 });

  const avgMargin = (totalMetrics.netIncome / totalMetrics.revenue) * 100;

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {/* Revenue Card */}
      <div className="bg-slate-900 overflow-hidden shadow-lg rounded-xl border border-slate-700/50 relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="p-6 relative z-10">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-slate-800 p-3 rounded-lg border border-slate-700">
              <DollarSign className="h-6 w-6 text-emerald-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-xs font-bold text-slate-400 uppercase tracking-wider truncate mb-1">五年總營收 (2026-2030)</dt>
                <dd>
                  <div className="text-2xl font-bold text-white font-mono tracking-tight">{formatCurrency(totalMetrics.revenue)}</div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Net Income Card */}
      <div className={`bg-slate-900 overflow-hidden shadow-lg rounded-xl border border-slate-700/50 relative group`}>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="p-6 relative z-10">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-slate-800 p-3 rounded-lg border border-slate-700">
              <Briefcase className={`h-6 w-6 ${totalMetrics.netIncome >= 0 ? 'text-emerald-400' : 'text-rose-400'}`} />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-xs font-bold text-slate-400 uppercase tracking-wider truncate mb-1">五年淨利 (Net Income)</dt>
                <dd>
                  <div className={`text-2xl font-bold font-mono tracking-tight ${totalMetrics.netIncome >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {formatCurrency(totalMetrics.netIncome)}
                  </div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Expenses Card */}
      <div className="bg-slate-900 overflow-hidden shadow-lg rounded-xl border border-slate-700/50 relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="p-6 relative z-10">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-slate-800 p-3 rounded-lg border border-slate-700">
              <TrendingDown className="h-6 w-6 text-cyan-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-xs font-bold text-slate-400 uppercase tracking-wider truncate mb-1">總支出成本 (Total Costs)</dt>
                <dd>
                  <div className="text-2xl font-bold text-white font-mono tracking-tight">{formatCurrency(totalMetrics.expenses)}</div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      {/* Margin Card */}
      <div className="bg-slate-900 overflow-hidden shadow-lg rounded-xl border border-slate-700/50 relative group">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="p-6 relative z-10">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-slate-800 p-3 rounded-lg border border-slate-700">
              <Activity className="h-6 w-6 text-emerald-400" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-xs font-bold text-slate-400 uppercase tracking-wider truncate mb-1">平均淨利率 (Avg Margin)</dt>
                <dd>
                  <div className="text-2xl font-bold text-white font-mono tracking-tight">{avgMargin.toFixed(1)}%</div>
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
