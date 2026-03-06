
import React, { useState, useMemo } from 'react';
import { Sliders, TrendingDown, TrendingUp, AlertTriangle, RefreshCw, Euro, Users, Target } from 'lucide-react';
import { useStore } from '../store';
import { formatCurrency, formatCompactNumber } from '../utils/formatters';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const SensitivityAnalysis: React.FC = () => {
    const { raceMaster, concertMaster, globalVars } = useStore();

    // --- BASE ASSUMPTIONS (Reactive Single Source of Truth) ---
    const BASE_REVENUE_CALCS = useMemo(() => {
        const raceTicket = raceMaster.revenueItems.filter(i => i.category === 'Tickets').reduce((sum, i) => sum + (i.price! * i.qty!), 0);
        const concertTicket = concertMaster.revenueItems.filter(i => i.category === 'Tickets').reduce((sum, i) => sum + (i.price! * i.qty!), 0);

        const raceSponsor = raceMaster.revenueItems.filter(i => i.category === 'Sponsorship').reduce((sum, i) => sum + (i.price! * i.qty!), 0);
        const concertSponsor = concertMaster.revenueItems.filter(i => i.category === 'Sponsorship').reduce((sum, i) => sum + (i.price! * i.qty!), 0);

        const raceOther = raceMaster.revenueItems.filter(i => i.category === 'Merch').reduce((sum, i) => sum + (i.price! * i.qty!), 0);
        const concertOther = concertMaster.revenueItems.filter(i => i.category === 'Merch').reduce((sum, i) => sum + (i.price! * i.qty!), 0);

        return {
            tickets: raceTicket + concertTicket,
            sponsors: raceSponsor + concertSponsor,
            other: raceOther + concertOther
        };
    }, [raceMaster, concertMaster]);

    const BASE_TICKET_REV = BASE_REVENUE_CALCS.tickets;
    const BASE_SPONSOR_REV = BASE_REVENUE_CALCS.sponsors;
    const BASE_OTHER_REV = BASE_REVENUE_CALCS.other;

    const BASE_LICENSE_FEE_EUR = globalVars.feLicenseTarget;
    const BASE_FIXED_COST = useMemo(() => {
        const raceExp = raceMaster.expenseItems.reduce((sum, i) => sum + i.cost!, 0) - 140000000; // Subtract base license if overlap
        const concertExp = concertMaster.expenseItems.reduce((sum, i) => sum + i.cost!, 0);
        return raceExp + concertExp;
    }, [raceMaster, concertMaster]);

    // State for Sliders
    const [ticketRate, setTicketRate] = useState<number>(100); // %
    const [sponsorRate, setSponsorRate] = useState<number>(100); // %
    const [exchangeRate, setExchangeRate] = useState<number>(35); // EUR to TWD

    // Calculations
    const calculations = useMemo(() => {
        const projectedTicketRev = BASE_TICKET_REV * (ticketRate / 100);
        const projectedSponsorRev = BASE_SPONSOR_REV * (sponsorRate / 100);
        const totalRevenue = projectedTicketRev + projectedSponsorRev + BASE_OTHER_REV;

        const projectedLicenseCost = BASE_LICENSE_FEE_EUR * exchangeRate;
        const totalCost = projectedLicenseCost + BASE_FIXED_COST;

        const netIncome = totalRevenue - totalCost;
        const margin = totalRevenue > 0 ? (netIncome / totalRevenue) * 100 : 0;

        // Breakeven Analysis: How much Sponsorship needed if Tickets stay as is?
        // 0 = (Ticket + X + Other) - (License + Fixed)
        const breakEvenSponsorNeeded = totalCost - projectedTicketRev - BASE_OTHER_REV;
        const breakEvenSponsorRate = (breakEvenSponsorNeeded / BASE_SPONSOR_REV) * 100;

        return {
            revenue: totalRevenue,
            cost: totalCost,
            netIncome,
            margin,
            licenseCost: projectedLicenseCost,
            breakEvenSponsorRate: Math.max(0, breakEvenSponsorRate),
            projectedTicketRev,
            projectedSponsorRev
        };
    }, [ticketRate, sponsorRate, exchangeRate]);

    // Chart Data
    const chartData = [
        { name: '預期營收', value: calculations.revenue, color: '#3b82f6' },
        { name: '預期成本', value: calculations.cost, color: '#ef4444' },
    ];

    const getRiskLevel = (income: number) => {
        if (income < -50000000) return { label: '極度危險 (Critical)', color: 'text-rose-400 bg-rose-900/30 border-rose-500/30', icon: <AlertTriangle className="w-5 h-5" /> };
        if (income < 0) return { label: '虧損風險 (Loss)', color: 'text-orange-400 bg-orange-900/30 border-orange-500/30', icon: <TrendingDown className="w-5 h-5" /> };
        if (income < 50000000) return { label: '損益邊緣 (Marginal)', color: 'text-yellow-400 bg-yellow-900/30 border-yellow-500/30', icon: <RefreshCw className="w-5 h-5" /> };
        return { label: '健康獲利 (Healthy)', color: 'text-emerald-400 bg-emerald-900/30 border-emerald-500/30', icon: <TrendingUp className="w-5 h-5" /> };
    };

    const riskStatus = getRiskLevel(calculations.netIncome);

    return (
        <div className="bg-slate-900 shadow-xl rounded-2xl overflow-hidden border border-slate-700/50 mt-8">
            <div className="px-6 py-5 border-b border-slate-700/50 bg-slate-800 text-white flex items-center justify-between">
                <div className="flex items-center">
                    <Sliders className="h-6 w-6 text-emerald-400 mr-3" />
                    <div>
                        <h3 className="text-lg font-bold tracking-tight text-slate-100">2028 全公司敏感度分析 (Sensitivity Analysis)</h3>
                        <p className="text-xs text-slate-400">針對 2028 年度總損益表進行壓力測試 (Base: 淨利 1.7億+)</p>
                    </div>
                </div>
                <div className={`flex items-center px-3 py-1.5 rounded border ${riskStatus.color} font-bold text-xs shadow-sm`}>
                    {riskStatus.icon}
                    <span className="ml-2">{riskStatus.label}</span>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row">
                {/* CONTROLS */}
                <div className="w-full lg:w-1/3 p-6 bg-slate-900/50 border-b lg:border-b-0 lg:border-r border-slate-700/50">
                    <h4 className="text-sm font-bold text-slate-200 mb-6 flex items-center tracking-tight">
                        <RefreshCw className="w-4 h-4 mr-2 text-cyan-400" />
                        變數調整 (Variables)
                    </h4>

                    {/* Ticket Slider */}
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-xs font-bold text-slate-300 flex items-center">
                                <Users className="w-3 h-3 mr-1 text-blue-400" /> 票房銷售率 (Ticket Rate)
                            </label>
                            <div className="flex items-baseline">
                                <span className="text-sm font-bold text-blue-400 mr-2">{ticketRate}%</span>
                                <span className="text-xs font-mono text-slate-400 bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded">
                                    {formatCompactNumber(calculations.projectedTicketRev)}
                                </span>
                            </div>
                        </div>
                        <input
                            type="range" min="30" max="120" step="5"
                            value={ticketRate}
                            onChange={(e) => setTicketRate(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                        />
                        <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
                            <span>30% (慘澹)</span>
                            <span>100% (3.7億)</span>
                            <span>120% (爆棚)</span>
                        </div>
                    </div>

                    {/* Sponsor Slider */}
                    <div className="mb-6">
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-xs font-bold text-slate-300 flex items-center">
                                <Target className="w-3 h-3 mr-1 text-yellow-400" /> 贊助達成率 (Sponsor Rate)
                            </label>
                            <div className="flex items-baseline">
                                <span className="text-sm font-bold text-yellow-500 mr-2">{sponsorRate}%</span>
                                <span className="text-xs font-mono text-slate-400 bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded">
                                    {formatCompactNumber(calculations.projectedSponsorRev)}
                                </span>
                            </div>
                        </div>
                        <input
                            type="range" min="30" max="150" step="10"
                            value={sponsorRate}
                            onChange={(e) => setSponsorRate(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                        />
                        <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
                            <span>30%</span>
                            <span>100% (2.48億)</span>
                            <span>150%</span>
                        </div>
                    </div>

                    {/* Exchange Rate Slider */}
                    <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-xs font-bold text-slate-300 flex items-center">
                                <Euro className="w-3 h-3 mr-1 text-rose-400" /> 歐元匯率 (EUR:TWD)
                            </label>
                            <div className="flex items-baseline">
                                <span className="text-sm font-bold text-rose-400 mr-2">{exchangeRate}</span>
                                <span className="text-xs font-mono text-slate-400 bg-slate-800 border border-slate-700 px-1.5 py-0.5 rounded">
                                    License: {formatCompactNumber(calculations.licenseCost)}
                                </span>
                            </div>
                        </div>
                        <input
                            type="range" min="32" max="40" step="0.5"
                            value={exchangeRate}
                            onChange={(e) => setExchangeRate(Number(e.target.value))}
                            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-rose-500"
                        />
                        <div className="flex justify-between text-[10px] text-slate-500 mt-2 font-mono">
                            <span>32 (低點)</span>
                            <span>35 (基準 1.12億)</span>
                            <span>40 (高點)</span>
                        </div>
                        <div className="mt-3 text-[10px] text-slate-400 bg-slate-800 p-2 rounded border border-slate-700">
                            <strong className="text-slate-300">衝擊：</strong>匯率每上升 1 元，權利金成本增加 320 萬台幣。
                        </div>
                    </div>
                </div>

                {/* RESULTS */}
                <div className="flex-1 p-6 bg-slate-900">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                        <div className="p-4 rounded-xl border border-slate-700/50 bg-slate-800/50 shadow-sm relative overflow-hidden group hover:bg-slate-800 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-700/10 to-transparent"></div>
                            <div className="relative">
                                <div className="text-xs text-slate-400 mb-1 font-bold">預估 2028 淨利</div>
                                <div className={`text-2xl font-bold font-mono tracking-tight ${calculations.netIncome >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {formatCurrency(calculations.netIncome)}
                                </div>
                            </div>
                        </div>
                        <div className="p-4 rounded-xl border border-slate-700/50 bg-slate-800/50 shadow-sm relative overflow-hidden group hover:bg-slate-800 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-700/10 to-transparent"></div>
                            <div className="relative">
                                <div className="text-xs text-slate-400 mb-1 font-bold">淨利率 (Net Margin)</div>
                                <div className={`text-2xl font-bold font-mono tracking-tight ${calculations.margin >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {calculations.margin.toFixed(1)}%
                                </div>
                            </div>
                        </div>
                        <div className="p-4 rounded-xl border border-slate-700/50 bg-slate-800/50 shadow-sm relative overflow-hidden group hover:bg-slate-800 transition-colors">
                            <div className="absolute inset-0 bg-gradient-to-br from-slate-700/10 to-transparent"></div>
                            <div className="relative">
                                <div className="text-xs text-slate-400 mb-1 font-bold">損益兩平需贊助達成率</div>
                                <div className="text-2xl font-bold text-cyan-400 font-mono tracking-tight">
                                    {calculations.breakEvenSponsorRate.toFixed(0)}%
                                </div>
                                <div className="text-[10px] text-slate-500 mt-1">假設票房維持 <span className="text-slate-300 font-mono">{ticketRate}%</span></div>
                            </div>
                        </div>
                    </div>

                    <div className="h-48 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart layout="vertical" data={chartData} margin={{ top: 0, right: 50, left: 50, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#334155" />
                                <XAxis type="number" tickFormatter={formatCompactNumber} stroke="#94a3b8" fontSize={12} />
                                <YAxis dataKey="name" type="category" width={80} tick={{ fontSize: 12, fontWeight: 600, fill: '#94a3b8' }} />
                                <Tooltip
                                    formatter={(val: number) => formatCurrency(val)}
                                    cursor={{ fill: '#1e293b' }}
                                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', fontSize: '12px', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                                    itemStyle={{ fontFamily: 'monospace', color: '#f8fafc', fontWeight: 'bold' }}
                                />
                                <Bar dataKey="value" barSize={30} radius={[0, 4, 4, 0]}>
                                    {chartData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-6 bg-slate-800 p-4 rounded-xl border border-slate-700">
                        <h5 className="text-xs font-bold text-slate-200 mb-2 flex items-center">
                            <AlertTriangle className="w-4 h-4 mr-2 text-cyan-400" />
                            財務長觀點 (CFO Insights)
                        </h5>
                        <p className="text-xs text-slate-400 leading-relaxed pl-6 border-l-2 border-slate-600">
                            {calculations.netIncome > 0 ? (
                                <span className="text-emerald-100">在目前設定下 (<strong className="text-emerald-300 font-mono">{ticketRate}%</strong> 票房, <strong className="text-emerald-300 font-mono">{sponsorRate}%</strong> 贊助)，全年度合併淨利預估可達 <strong className="text-emerald-300 font-mono">{formatCompactNumber(calculations.netIncome)}</strong>。受惠於精準的票價階梯策略與看台架設優化，損益平衡點(BEP)已有效下移。</span>
                            ) : (
                                <span className="text-rose-100">警示：目前設定將導致年度虧損總計約 <strong className="text-rose-300 font-mono">{formatCompactNumber(Math.abs(calculations.netIncome))}</strong>。建議優先啟動「看台建設 VIK」談判，以廣告板資源交換 30% 以上的鷹架架設成本，或調整 GA 票售價以提升毛利。</span>
                            )}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SensitivityAnalysis;
