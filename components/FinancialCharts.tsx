
import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  ComposedChart,
  Area
} from 'recharts';
import { YearlyFinancials } from '../types';
import { calculateMetrics, formatCompactNumber } from '../utils/formatters';

interface FinancialChartsProps {
  data: YearlyFinancials[];
}

const FinancialCharts: React.FC<FinancialChartsProps> = ({ data }) => {
  let cumulativeProfit = 0;

  const chartData = data.map((year) => {
    const metrics = calculateMetrics(year);
    cumulativeProfit += metrics.netIncome;

    return {
      name: year.yearLabel,
      Revenue: metrics.totalRevenue,
      Expenses: metrics.totalCOGS + metrics.totalOpEx,
      Profit: metrics.netIncome,
      Margin: parseFloat(metrics.netMargin.toFixed(1)),
      CumulativeProfit: cumulativeProfit
    };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
      {/* Revenue vs Expenses Chart */}
      <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-700/50">
        <h3 className="text-lg font-bold text-slate-200 mb-4 tracking-tight">營收與支出趨勢 (Revenue vs Expenses)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis tickFormatter={formatCompactNumber} stroke="#94a3b8" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <Tooltip
                formatter={(value: number) => new Intl.NumberFormat('zh-TW').format(value)}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                itemStyle={{ fontFamily: 'monospace', color: '#f8fafc' }}
              />
              <Legend wrapperStyle={{ paddingTop: '10px' }} />
              <Bar dataKey="Revenue" fill="#0ea5e9" name="總營收" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Expenses" fill="#f43f5e" name="總支出" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Profit Trend & Cumulative Chart (NEW) */}
      <div className="bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-700/50">
        <h3 className="text-lg font-bold text-slate-200 mb-4 tracking-tight">淨利與累計獲利 (Profit & Cumulative Wealth)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={chartData}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorCumulative" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis yAxisId="left" tickFormatter={formatCompactNumber} stroke="#94a3b8" tick={{ fontSize: 12, fill: '#94a3b8' }} />
              <YAxis yAxisId="right" orientation="right" tickFormatter={formatCompactNumber} stroke="#34d399" tick={{ fontSize: 12, fill: '#34d399' }} />

              <Tooltip
                formatter={(value: number, name: string) => [
                  new Intl.NumberFormat('zh-TW').format(value),
                  name === 'CumulativeProfit' ? '累計獲利' : '當年度淨利'
                ]}
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                itemStyle={{ fontFamily: 'monospace', color: '#f8fafc' }}
              />
              <Legend wrapperStyle={{ paddingTop: '10px' }} />

              <Bar yAxisId="left" dataKey="Profit" fill="#6366f1" name="當年度淨利" radius={[4, 4, 0, 0]} barSize={30} />

              {/* Cumulative Area Line */}
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="CumulativeProfit"
                stroke="#34d399"
                fillOpacity={1}
                fill="url(#colorCumulative)"
                name="累計獲利 (Cumulative)"
                strokeWidth={3}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 text-xs text-center text-slate-500">
          *綠色曲線展示投資回報隨時間累積的成長趨勢，證明長尾效應。
        </div>
      </div>
    </div>
  );
};

export default FinancialCharts;
