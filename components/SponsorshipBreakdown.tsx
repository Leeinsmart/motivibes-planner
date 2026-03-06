
import React, { useState } from 'react';
import { YearlySponsorshipStrategy } from '../types';
import { formatCurrency, formatCompactNumber } from '../utils/formatters';
import { Handshake, Target, Leaf, Building2, Globe2, TrendingUp, Trophy, CheckCircle2, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend, ReferenceLine } from 'recharts';
import { useStore } from '../store';

interface SponsorshipBreakdownProps {
  sponsorshipData: YearlySponsorshipStrategy[];
  onUpdate: (updatedData: YearlySponsorshipStrategy[]) => void;
}

const SponsorshipBreakdown: React.FC<SponsorshipBreakdownProps> = ({ sponsorshipData, onUpdate }) => {
  const { isReadOnly } = useStore();
  const [activeTab, setActiveTab] = useState<number>(0); // Index of the year

  const handleSponsorChange = (
    tierId: string,
    field: 'price' | 'quantity',
    newValue: string
  ) => {
    const updatedData = [...sponsorshipData];
    const numericValue = parseInt(newValue.replace(/[^0-9-]/g, ''), 10) || 0;

    const currentYearTiers = updatedData[activeTab].tiers;
    const tierIndex = currentYearTiers.findIndex(t => t.id === tierId);

    if (tierIndex !== -1) {
      currentYearTiers[tierIndex] = {
        ...currentYearTiers[tierIndex],
        [field]: numericValue
      };
      onUpdate(updatedData);
    }
  };

  const currentYearData = sponsorshipData[activeTab];
  const totalSponsorship = currentYearData.tiers.reduce((sum, t) => sum + (t.price * t.quantity), 0);
  const totalSponsorsCount = currentYearData.tiers.reduce((sum, t) => sum + t.quantity, 0);

  // Prepare Data for Stacked Bar Chart (Single bar broken down)
  const chartData = [{
    name: '贊助結構',
    ...currentYearData.tiers.reduce((acc, tier) => ({
      ...acc,
      [tier.name.split(' (')[0]]: tier.price * tier.quantity
    }), {})
  }];

  // Benchmark Data for Title Sponsorship
  // Updated based on user feedback to be more accurate locally
  const benchmarkData = [
    { name: 'FE 倫敦站 (Hankook)', value: 120000000, label: '國際行情 ($3.8M)', color: '#94a3b8' },
    { name: 'Motivibes 台灣站', value: 80000000, label: '目標 ($2.5M)', color: '#eab308' }, // Our Target
    { name: '台北101 跨年煙火', value: 55000000, label: '本土頂標', color: '#cbd5e1' },
    { name: 'CPBL 聯盟冠名', value: 30000000, label: '本土賽事', color: '#cbd5e1' },
  ];

  const COLORS = {
    Title: '#eab308', // Yellow-500 (Gold)
    Platinum: '#94a3b8', // Slate-400 (Platinum)
    Gold: '#d97706', // Amber-600 (Bronze/Gold)
    Silver: '#64748b', // Slate-500 (Silver - Darker gray to differentiate)
    Gov: '#0ea5e9', // Sky-500 (Blue for Gov)
  };

  const getTierColor = (category: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    return (COLORS as any)[category] || '#cbd5e1';
  };

  // Golden Ratio Check (Sponsorship vs License Fee)
  // Assuming 2028 License Fee is 1.4億 (Scenario B)
  const licenseFeeBenchmark = 140000000;
  const isGoldenRatioSafe = totalSponsorship >= licenseFeeBenchmark;
  const ratioPercentage = ((totalSponsorship / licenseFeeBenchmark) * 100).toFixed(0);

  return (
    <div className="bg-slate-900 shadow-xl rounded-2xl overflow-hidden border border-slate-700/50 mt-8">
      <div className="px-6 py-5 border-b border-slate-700/50 flex items-center justify-between bg-slate-800 text-white">
        <div className="flex items-center">
          <Handshake className="h-6 w-6 text-emerald-400 mr-3" />
          <div>
            <h3 className="text-lg font-bold tracking-tight">贊助結構拆解 (Sponsorship Breakdown)</h3>
            <p className="text-xs text-slate-400">分散風險策略：透過多層級贊助商（目前 {totalSponsorsCount} 家）達成目標。</p>
          </div>
        </div>
        <div className="flex space-x-2">
          {sponsorshipData.map((data, idx) => (
            <button
              key={data.year}
              onClick={() => setActiveTab(idx)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === idx
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-slate-800 text-slate-400 border border-transparent hover:bg-slate-700 hover:text-slate-200'
                }`}
            >
              第 {data.year} 年
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row border-b border-slate-700/50">
        {/* Table Section */}
        <div className="flex-1 overflow-x-auto lg:border-r border-slate-700/50">
          <table className="min-w-full divide-y divide-slate-700/50">
            <thead className="bg-slate-800">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider w-1/3">贊助層級 (Tier)</th>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">單價 (Unit Price)</th>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">數量 (Qty)</th>
                <th className="px-6 py-3 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">總計 (Total)</th>
              </tr>
            </thead>
            <tbody className="bg-slate-900 divide-y divide-slate-700/50">
              {currentYearData.tiers.map((tier) => (
                <tr key={tier.id} className="hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className={`w-2 h-8 rounded mr-3`} style={{ backgroundColor: getTierColor(tier.category) }}></div>
                      <div>
                        <div className="text-sm font-bold text-slate-200 tracking-tight">{tier.name}</div>
                        <div className="text-xs text-slate-500 truncate max-w-[150px] sm:max-w-xs">{tier.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end">
                      <span className="text-slate-500 mr-2">$</span>
                      <input
                        type="text"
                        value={tier.price.toLocaleString()}
                        disabled={isReadOnly}
                        onChange={(e) => handleSponsorChange(tier.id, 'price', e.target.value)}
                        className={`w-24 bg-slate-800/50 border border-slate-700 rounded px-2 py-1 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 focus:outline-none text-right font-mono text-slate-300 transition-all ${isReadOnly ? 'opacity-70 cursor-not-allowed border-transparent' : ''}`}
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end">
                      <Building2 className="w-3 h-3 text-slate-500 mr-2" />
                      <input
                        type="text"
                        value={tier.quantity.toLocaleString()}
                        disabled={isReadOnly}
                        onChange={(e) => handleSponsorChange(tier.id, 'quantity', e.target.value)}
                        className={`w-16 bg-slate-800/50 border border-slate-700 rounded px-2 py-1 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 focus:outline-none text-right font-mono text-slate-300 transition-all ${isReadOnly ? 'opacity-70 cursor-not-allowed border-transparent' : ''}`}
                      />
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-bold text-white font-mono tracking-tight">
                    {formatCompactNumber(tier.price * tier.quantity)}
                  </td>
                </tr>
              ))}

              <tr className="bg-slate-800 border-t-2 border-slate-700">
                <td className="px-6 py-4" colSpan={3}>
                  <div className="flex items-center justify-end">
                    <Target className="w-5 h-5 text-emerald-400 mr-2" />
                    <span className="text-sm font-bold text-white tracking-tight">年度贊助總額 (Total Sponsorship)</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right text-lg font-bold text-emerald-400 font-mono tracking-tight">
                  {formatCompactNumber(totalSponsorship)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Chart/Insight Section */}
        <div className="w-full lg:w-[35%] p-6 bg-slate-900/50 flex flex-col">

          {/* Golden Ratio Card */}
          {currentYearData.year >= 2 && (
            <div className={`mb-6 p-4 rounded-xl border ${isGoldenRatioSafe ? 'bg-emerald-900/20 border-emerald-500/30' : 'bg-rose-900/20 border-rose-500/30'}`}>
              <div className="flex items-center mb-2">
                {isGoldenRatioSafe ? <CheckCircle2 className="w-5 h-5 text-emerald-400 mr-2" /> : <AlertCircle className="w-5 h-5 text-rose-400 mr-2" />}
                <h4 className={`text-sm font-bold tracking-tight ${isGoldenRatioSafe ? 'text-emerald-400' : 'text-rose-400'}`}>財務黃金比例驗證 (The Golden Ratio)</h4>
              </div>
              <p className="text-xs text-slate-300 mb-3 leading-relaxed">
                戰略目標：<strong className="text-white">贊助收入</strong> 必須大於 <strong className="text-white">權利金 ({formatCompactNumber(licenseFeeBenchmark)})</strong>。
                目前覆蓋率為 <strong className="text-white">{ratioPercentage}%</strong>。
              </p>
              {isGoldenRatioSafe ? (
                <div className="text-xs font-bold text-emerald-300 bg-emerald-900/40 border border-emerald-500/30 px-2 py-1 rounded inline-block">
                  ✅ 通過 (Safe)
                </div>
              ) : (
                <div className="text-xs font-bold text-rose-300 bg-rose-900/40 border border-rose-500/30 px-2 py-1 rounded inline-block">
                  ⚠️ 權利金過高，請重新談判
                </div>
              )}
            </div>
          )}

          <h4 className="text-sm font-bold text-slate-200 mb-4 flex items-center tracking-tight">
            <Leaf className="w-4 h-4 text-emerald-400 mr-2" />
            風險分散策略 (Risk Mitigation)
          </h4>
          <div className="text-xs text-slate-400 space-y-3 mb-6 leading-relaxed">
            <p>
              <strong className="text-slate-300">螞蟻雄兵策略：</strong> 將贊助商擴增至 20 家以上，降低對單一金主的依賴風險。
            </p>
            <p>
              <strong className="text-slate-300">Silver 層級效應：</strong>
              單價 $200 萬的門檻，能吸引台中在地中型企業成為「指定供應商」，強化在地連結。
            </p>
          </div>

          <div className="flex-1 min-h-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
                <XAxis type="number" hide />
                <YAxis type="category" dataKey="name" hide />
                <Tooltip
                  formatter={(value: number) => formatCurrency(value)}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                {currentYearData.tiers.map((tier) => (
                  <Bar
                    key={tier.id}
                    dataKey={tier.name.split(' (')[0]}
                    stackId="a"
                    fill={getTierColor(tier.category)}
                    barSize={40}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* NEW SECTION: Benchmark Valuation */}
      <div className="p-6 bg-slate-900 border-t border-slate-700/50">
        <div className="flex items-center mb-6">
          <Globe2 className="w-5 h-5 text-blue-600 mr-2" />
          <h4 className="text-base font-bold text-gray-800">冠名費用行情對標 (Title Sponsorship Valuation)</h4>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  layout="vertical"
                  data={benchmarkData}
                  margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} stroke="#334155" />
                  <XAxis type="number" tickFormatter={(value) => `${value / 100000000}億`} stroke="#94a3b8" fontSize={12} />
                  <YAxis dataKey="name" type="category" width={130} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} />
                  <Tooltip
                    formatter={(value: number) => formatCurrency(value)}
                    cursor={{ fill: 'transparent' }}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                  />
                  <Bar dataKey="value" barSize={24} radius={[0, 4, 4, 0]}>
                    {benchmarkData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                  <ReferenceLine x={80000000} stroke="#eab308" strokeDasharray="3 3" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:w-1/3 space-y-4">
            <div className="bg-yellow-900/20 p-3 rounded-lg border border-yellow-500/30">
              <div className="text-xs font-bold text-yellow-500 mb-1 flex items-center">
                <TrendingUp className="w-3 h-3 mr-1" />
                價值階梯 (Value Ladder)
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-yellow-400">CPBL (3000萬)</strong> {'<'} <strong className="text-yellow-400">台北101 (5500萬)</strong> {'<'} <strong className="text-yellow-400">Motivibes (8000萬)</strong>。
                我們比本土頂級活動貴，但遠低於國際行情，對企業是高 CP 值的「國際門票」。
              </p>
            </div>

            <div className="bg-cyan-900/20 p-3 rounded-lg border border-cyan-500/30">
              <div className="text-xs font-bold text-cyan-400 mb-1 flex items-center">
                <Trophy className="w-3 h-3 mr-1" />
                國際冠名案例 (Global Cases)
              </div>
              <ul className="text-xs text-slate-300 leading-relaxed list-disc list-inside mt-1 space-y-1">
                <li><strong className="text-cyan-300">倫敦站 - Hankook (韓泰):</strong> 輪胎霸主地位</li>
                <li><strong className="text-cyan-300">東京站 - 東京都廳 (Gov):</strong> 政府全資主導城市行銷</li>
                <li><strong className="text-cyan-300">柏林站 - SUN MINIMEAL:</strong> 歐洲食品健康形象</li>
                <li><strong className="text-cyan-300">雅加達 - GulaVit:</strong> 在地傳產國際化</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SponsorshipBreakdown;
