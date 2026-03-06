
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Music2, DollarSign, Theater, Hammer, FileCheck, Ticket, Plane, Calculator, Siren, AlertTriangle, Shirt, Gift, Crown, CheckCircle2, ScanBarcode, Zap } from 'lucide-react';
import { useStore } from '../store';
import { formatCurrency, formatCompactNumber } from '../utils/formatters';

type ScenarioType = 'base' | 'conservative' | 'downside';

const ConcertDetailTable: React.FC = () => {
    const [activeScenario, setActiveScenario] = useState<ScenarioType>('base');
    const [isFlashing, setIsFlashing] = useState(false);
    const [isInView, setIsInView] = useState(false);
    const tableRef = useRef<HTMLDivElement>(null);

    // Flash effect on scenario change
    useEffect(() => {
        setIsFlashing(true);
        const timer = setTimeout(() => setIsFlashing(false), 400);
        return () => clearTimeout(timer);
    }, [activeScenario]);

    // Track if table is in viewport
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => setIsInView(entry.isIntersecting),
            { threshold: 0.05 }
        );
        if (tableRef.current) observer.observe(tableRef.current);
        return () => observer.disconnect();
    }, []);

    // --- SCENARIO MULTIPLIERS ---
    const scenarios = {
        base: {
            ticketRate: 1.0, sponsorRate: 1.0, merchRate: 1.0, costBuffer: 1.0,
            label: '標準推估 (Base Case)', color: 'bg-indigo-600',
            desc: '滿場銷售 (Sold Out)、商品全數完售'
        },
        conservative: {
            ticketRate: 0.85, sponsorRate: 0.8, merchRate: 0.7, costBuffer: 1.0,
            label: '保守預估 (Conservative)', color: 'bg-gray-600',
            desc: '票房 85 成、商品銷售 7 成'
        },
        downside: {
            ticketRate: 0.6, sponsorRate: 0.5, merchRate: 0.4, costBuffer: 1.1,
            label: '最差情境 (Downside)', color: 'bg-red-600',
            desc: '票房 6 成、滯銷嚴重、成本超支 10%'
        },
    };

    const { concertMaster } = useStore();
    const currentScenario = scenarios[activeScenario];

    // --- REVENUE DATA ---
    const baseRevenueItems = concertMaster.revenueItems;

    // --- DYNAMIC REVENUE CALCULATION ---
    const computedRevenue = useMemo(() => {
        return baseRevenueItems.map(item => {
            let multiplier = 1.0;
            if (['Tickets'].includes(item.category)) multiplier = currentScenario.ticketRate;
            else if (['Sponsorship'].includes(item.category)) multiplier = currentScenario.sponsorRate;
            else if (['Merch'].includes(item.category)) multiplier = currentScenario.merchRate;

            return {
                ...item,
                multiplier,
                effectiveQty: Math.floor(item.qty! * multiplier),
                total: Math.floor(item.qty! * multiplier) * item.price!
            };
        });
    }, [activeScenario, baseRevenueItems, currentScenario]);

    const ticketRevenueOnly = computedRevenue.filter(i => i.category === 'Tickets').reduce((sum, i) => sum + i.total, 0);
    const merchRevenueOnly = computedRevenue.filter(i => i.category === 'Merch').reduce((sum, i) => sum + i.total, 0);
    const totalRevenue = computedRevenue.reduce((sum, i) => sum + i.total, 0);

    // --- EXPENSE LOGIC ---
    const ENT_TAX_RATE = 0.025; // 2.5%
    const TICKETING_SYS_FEE = 0.05; // 5%
    const CREDIT_CARD_FEE = 0.02; // 2%
    const CONTINGENCY_RATE = 0.10; // 10%

    // Base Costs
    const baseExpenses = concertMaster.expenseItems;

    // --- DYNAMIC EXPENSE CALCULATION ---
    const computedExpenses = useMemo(() => {
        // 1. Calculate Royalty
        const royalty = Math.max(0, (ticketRevenueOnly * 0.10) - 2100000);

        // 2. Calculate Variable Taxes & Fees
        const entTax = ticketRevenueOnly * ENT_TAX_RATE;
        const ticketingFee = ticketRevenueOnly * TICKETING_SYS_FEE;
        const creditCardFee = ticketRevenueOnly * CREDIT_CARD_FEE;

        // 3. Scale Expenses
        const scaledExpenses = baseExpenses.map(item => {
            if (currentScenario.costBuffer > 1.0 && ['Production', 'Operations', 'Venue', 'Logistics'].includes(item.category)) {
                return { ...item, cost: item.cost! * currentScenario.costBuffer };
            }
            return item;
        });

        // 4. Create Dynamic Items
        const dynamicItems = [
            { id: 'e_dyn_roy', name: '票房抽成補差額 (Royalty)', cost: royalty, category: 'Venue', note: '按票務收入 10% 提撥，扣除保底預付後之餘額' },
            { id: 'e_dyn_ent', name: '娛樂稅 (Ent Tax)', cost: entTax, category: 'Tax & Gov', note: '票收之 2.5%' },
            { id: 'e_dyn_sys', name: '售票系統費 (Ticketing)', cost: ticketingFee, category: 'Admin', note: '票收之 5%' },
            { id: 'e_dyn_cc', name: '金流手續費 (Cash Flow)', cost: creditCardFee, category: 'Tax & Gov', note: '票收之 2%' },
        ];

        const allExpenses = [...scaledExpenses, ...dynamicItems];
        const subTotal = allExpenses.reduce((sum, i) => sum + (i.cost || 0), 0);
        const contingency = subTotal * CONTINGENCY_RATE;

        return [
            ...allExpenses,
            { id: 'e_dyn_cont', name: '不可預見費 (Contingency)', cost: contingency, category: 'Contingency', note: '10% 安全預備金' }
        ];

    }, [activeScenario, ticketRevenueOnly, currentScenario, baseExpenses]);

    const totalExpenses = computedExpenses.reduce((sum, i) => sum + (i.cost || 0), 0);
    const profit = totalRevenue - totalExpenses;
    const margin = totalRevenue > 0 ? (profit / totalRevenue) * 100 : 0;

    // Simplified Merch Profit for the header
    const merchProfit = merchRevenueOnly * 0.7; // Approx 70% margin

    return (
        <div ref={tableRef} className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 w-full relative">

            {/* HEADER */}
            <div className="px-6 py-5 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                <div className="flex items-center">
                    <Music2 className="h-6 w-6 text-purple-400 mr-3" />
                    <div>
                        <h3 className="text-lg font-bold">2027 演唱會 P&L 詳解 (Concert Economics)</h3>
                        <p className="text-xs text-gray-400">數據來源：2027 Formula E 台北站 票務/商售財務預估表 (Final)</p>
                    </div>
                </div>

                {/* Scenario Toggles */}
                <div className="flex bg-gray-700 p-1 rounded-lg">
                    {(Object.keys(scenarios) as ScenarioType[]).map((key) => (
                        <button
                            key={key}
                            onClick={() => setActiveScenario(key)}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center ${activeScenario === key
                                ? `${scenarios[key].color} text-white shadow-lg`
                                : 'text-gray-300 hover:text-white hover:bg-gray-600'
                                }`}
                        >
                            {key === 'downside' && <AlertTriangle className="w-3 h-3 mr-1" />}
                            {scenarios[key].label.split(' ')[0]}
                        </button>
                    ))}
                </div>
            </div>

            {/* SCENARIO EXPLANATION */}
            <div className="bg-slate-50 border-b border-gray-200 px-6 py-3 flex flex-col md:flex-row md:items-center justify-between text-sm">
                <div className="flex flex-wrap items-center gap-4 md:gap-6 mb-2 md:mb-0">
                    <span className="font-bold text-gray-700">【{currentScenario.label}】運算參數：</span>
                    <span className="text-gray-600 flex items-center"><Ticket className="w-4 h-4 mr-1 text-purple-500" /> 票房售出率 <strong className="ml-1 text-gray-900 border-b border-gray-300 pb-0.5">{(currentScenario.ticketRate * 100).toFixed(0)}%</strong></span>
                    <span className="text-gray-600 flex items-center"><Crown className="w-4 h-4 mr-1 text-yellow-500" /> 贊助達標率 <strong className="ml-1 text-gray-900 border-b border-gray-300 pb-0.5">{(currentScenario.sponsorRate * 100).toFixed(0)}%</strong></span>
                    <span className="text-gray-600 flex items-center"><Zap className="w-4 h-4 mr-1 text-electric-500" /> 周邊完售率 <strong className="ml-1 text-gray-900 border-b border-gray-300 pb-0.5">{(currentScenario.merchRate * 100).toFixed(0)}%</strong></span>
                    {currentScenario.costBuffer > 1.0 ? (
                        <span className="text-red-600 flex items-center"><AlertTriangle className="w-4 h-4 mr-1" /> 變動成本 <strong className="ml-1 border-b border-red-200 pb-0.5">+{(currentScenario.costBuffer * 100 - 100).toFixed(0)}% (超支)</strong></span>
                    ) : (
                        <span className="text-green-600 flex items-center"><CheckCircle2 className="w-4 h-4 mr-1" /> 變動成本 <strong className="ml-1 border-b border-green-200 pb-0.5">未超支 (100%)</strong></span>
                    )}
                </div>
                <div className="text-gray-500 text-xs italic bg-white px-3 py-1.5 rounded border border-gray-200 shadow-sm flex items-center">
                    <span className="mr-2 text-lg">💡</span> {currentScenario.desc}
                </div>
            </div>

            {/* DASHBOARD SUMMARY */}
            <div className="grid grid-cols-2 md:grid-cols-6 border-b border-gray-200">
                <div className="p-4 border-r border-gray-200">
                    <div className="text-xs text-gray-500 mb-1">總營收 (Revenue)</div>
                    <div className="text-lg font-bold text-gray-900">{formatCompactNumber(totalRevenue)}</div>
                </div>
                <div className="p-4 border-r border-gray-200 bg-purple-50/30">
                    <div className="text-xs text-gray-500 mb-1">門票營收 (Tickets)</div>
                    <div className="text-lg font-bold text-purple-700">{formatCompactNumber(ticketRevenueOnly)}</div>
                </div>
                <div className="p-4 border-r border-gray-200 bg-red-50/30">
                    <div className="text-xs text-gray-500 mb-1">總支出 (Total Costs)</div>
                    <div className="text-lg font-bold text-red-700">{formatCompactNumber(totalExpenses)}</div>
                </div>
                <div className="p-4 border-r border-gray-200 bg-yellow-50/30">
                    <div className="text-xs text-gray-500 mb-1">預估商售淨利</div>
                    <div className="text-lg font-bold text-yellow-700">{formatCompactNumber(merchProfit)}</div>
                </div>
                <div className="p-4 border-r border-gray-200">
                    <div className="text-xs text-gray-500 mb-1">淨利 (Net Profit)</div>
                    <div className={`text-lg font-bold ${profit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCompactNumber(profit)}
                    </div>
                </div>
                <div className="p-4">
                    <div className="text-xs text-gray-500 mb-1">淨利率 (Margin)</div>
                    <div className={`text-lg font-bold ${margin > 15 ? 'text-green-600' : (margin > 0 ? 'text-yellow-600' : 'text-red-600')}`}>
                        {margin.toFixed(1)}%
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row">

                {/* LEFT: REVENUE */}
                <div className="flex-1 border-b lg:border-b-0 lg:border-r border-gray-200 bg-white">
                    <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex items-center text-gray-800 font-bold text-sm sticky top-0 z-10 shadow-sm">
                        <Ticket className="w-4 h-4 mr-2 text-purple-600" /> 收入來源 (Revenue)
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-100">
                            <thead className="bg-white sticky top-0 z-10 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs text-gray-400 font-medium bg-white">項目</th>
                                    <th className="px-4 py-2 text-right text-xs text-gray-400 font-medium bg-white">單價</th>
                                    <th className="px-4 py-2 text-right text-xs text-gray-400 font-medium bg-white">銷量</th>
                                    <th className="px-4 py-2 text-right text-xs text-gray-400 font-medium bg-white">小計</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {computedRevenue.map((item) => {
                                    let icon = null;
                                    if (item.category === 'Sponsorship') icon = <Crown className="w-3 h-3 text-yellow-500 ml-1 inline" />;
                                    if (item.id === 'm_blind') icon = <Zap className="w-3 h-3 text-red-500 ml-1 inline" />;

                                    return (
                                        <tr key={item.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-2">
                                                <div className="text-sm font-medium text-gray-900 flex items-center">
                                                    {item.name} {icon}
                                                </div>
                                                <div className="text-[10px] text-gray-400">{item.note}</div>
                                            </td>
                                            <td className="px-4 py-2 text-right text-sm text-gray-600 font-mono">
                                                {formatCurrency(item.price || 0)}
                                            </td>
                                            <td className="px-4 py-2 text-right text-sm text-gray-600 font-mono">
                                                {formatCompactNumber(item.effectiveQty)}
                                            </td>
                                            <td className="px-4 py-2 text-right text-sm font-bold text-gray-900 font-mono">
                                                {formatCompactNumber(item.total)}
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* RIGHT: EXPENSES */}
                <div className="flex-1 bg-red-50/10 h-full">
                    <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex items-center text-gray-800 font-bold text-sm sticky top-0 z-10 shadow-sm">
                        <DollarSign className="w-4 h-4 mr-2 text-red-600" /> 成本結構 (Cost Structure)
                    </div>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-100">
                            <thead className="bg-white sticky top-0 z-10 shadow-[0_1px_2px_rgba(0,0,0,0.05)]">
                                <tr>
                                    <th className="px-4 py-2 text-left text-xs text-gray-400 font-medium bg-white">項目</th>
                                    <th className="px-4 py-2 text-left text-xs text-gray-400 font-medium bg-white">說明</th>
                                    <th className="px-4 py-2 text-right text-xs text-gray-400 font-medium bg-white">費用</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {computedExpenses.map((item) => {
                                    const isContingency = item.category === 'Contingency';
                                    const isLogistics = item.category === 'Logistics';
                                    const isTax = item.category === 'Tax & Gov';
                                    return (
                                        <tr key={item.id} className={`hover:bg-gray-50 ${isContingency ? 'bg-red-50' : ''} ${isLogistics ? 'bg-blue-50/30' : ''}`}>
                                            <td className="px-4 py-2">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {isLogistics && <Plane className="w-3 h-3 text-blue-400 inline mr-1" />}
                                                    {item.name}
                                                </div>
                                            </td>
                                            <td className="px-4 py-2 text-xs text-gray-500 max-w-[150px] truncate">
                                                {item.note}
                                            </td>
                                            <td className={`px-4 py-2 text-right text-sm font-mono ${isContingency || isTax ? 'text-red-600 font-bold' : 'text-gray-800'}`}>
                                                {formatCompactNumber(item.cost || 0)}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* FLOATING SUMMARY BAR */}
            {isInView && (
                <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-30 no-print">
                    <div className="bg-slate-900/95 backdrop-blur-xl rounded-xl shadow-2xl border border-slate-700/50 px-4 py-2 flex items-center gap-4 text-xs font-mono">
                        <span className="text-purple-400 font-bold flex items-center">
                            <Music2 className="w-3 h-3 mr-1" /> 🎵 Concert
                        </span>
                        <span className="text-slate-400">|</span>
                        <span className="text-slate-300">收入 <strong className={`text-emerald-400 transition-all duration-300 ${isFlashing ? 'bg-emerald-400/20 px-1 rounded' : ''}`}>{formatCompactNumber(totalRevenue)}</strong></span>
                        <span className="text-slate-300">成本 <strong className={`text-red-400 transition-all duration-300 ${isFlashing ? 'bg-red-400/20 px-1 rounded' : ''}`}>{formatCompactNumber(totalExpenses)}</strong></span>
                        <span className={`font-bold transition-all duration-300 ${profit > 0 ? 'text-emerald-400' : 'text-red-400'} ${isFlashing ? 'scale-110' : ''}`}>
                            淨利 {formatCompactNumber(profit)} ({margin.toFixed(1)}%)
                        </span>
                    </div>
                </div>
            )}

        </div>
    );
};

export default ConcertDetailTable;
