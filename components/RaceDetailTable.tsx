
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Flag, DollarSign, Calculator, Zap, AlertTriangle, Crown, Truck, Users, Activity, Trophy, BatteryCharging, Utensils, Plane, Hotel, Bus, BarChart3, Tv, Globe, Cpu, Package, CheckCircle2, XCircle, HelpCircle, HardHat, Split } from 'lucide-react';
import { useStore } from '../store';
import { formatCurrency, formatCompactNumber } from '../utils/formatters';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, Cell, ReferenceLine } from 'recharts';

type ScenarioType = 'base' | 'conservative' | 'downside';

const RaceDetailTable: React.FC = () => {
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
            label: '標準推估 (Base Case)', color: 'bg-electric-600',
            desc: '約3萬人滿場 (新增C區與擴充腹地)，贊助達標'
        },
        conservative: {
            ticketRate: 0.9, sponsorRate: 0.85, merchRate: 0.8, costBuffer: 1.05,
            label: '保守預估 (Conservative)', color: 'bg-gray-600',
            desc: '票房 9 成，成本微增 5%'
        },
        downside: {
            ticketRate: 0.7, sponsorRate: 0.6, merchRate: 0.5, costBuffer: 1.15,
            label: '雨天情境 (Rainy Day)', color: 'bg-blue-800',
            desc: '戶外票房受雨勢影響，成本超支 15%'
        },
    };

    const { raceMaster } = useStore();
    const currentScenario = scenarios[activeScenario];

    // --- REVENUE DATA (2028 Race) ---
    const baseRevenueItems = raceMaster.revenueItems;

    // --- DYNAMIC REVENUE CALCULATION ---
    const computedRevenue = useMemo(() => {
        let items = baseRevenueItems.map(item => {
            let multiplier = 1.0;
            if (['Tickets'].includes(item.category)) multiplier = currentScenario.ticketRate;
            else if (['Sponsorship'].includes(item.category)) multiplier = currentScenario.sponsorRate;
            else if (['Merch'].includes(item.category)) multiplier = currentScenario.merchRate;

            if (item.id === 't_paddock' && activeScenario !== 'base') multiplier += 0.05;

            // Apply 5% Early Bird Rule (90% price) to Non-VIP tickets
            let finalPrice = item.price!;
            let effectiveQty = Math.floor(item.qty! * multiplier);
            let total = effectiveQty * item.price!;

            // Note: the logic separates the ticket revenue to show the discount properly
            const isNonVIPTicket = item.category === 'Tickets' && item.id !== 't_paddock' && item.id !== 't_vip';

            return {
                ...item,
                multiplier,
                effectiveQty,
                isNonVIPTicket,
                total
            };
        });

        // Calculate aggregate Early Bird discount
        const earlyBirdDiscountItems = items.filter(i => i.isNonVIPTicket).map(item => {
            const ebQty = Math.floor(item.effectiveQty * 0.05); // 5% of this tier
            const discountAmount = item.price! * 0.10; // 10% off
            return ebQty * discountAmount;
        });
        const totalEbDiscount = earlyBirdDiscountItems.reduce((a, b) => a + b, 0);

        // Calculate early bird totals to display for clarity
        const ebTotalQty = items.filter(i => i.isNonVIPTicket).reduce((sum, item) => sum + Math.floor(item.effectiveQty * 0.05), 0);

        if (totalEbDiscount > 0) {
            items.push({
                id: 't_early_bird_discount',
                name: `Early Bird 折扣 (預估開放 5% 額度)`,
                qty: ebTotalQty,
                price: 0,
                category: 'Tickets',
                note: '非 VIP 票種首波預購享 9 折優惠',
                multiplier: 1.0,
                effectiveQty: ebTotalQty,
                isNonVIPTicket: false,
                total: -totalEbDiscount
            });
        }

        return items;
    }, [activeScenario, baseRevenueItems, currentScenario]);

    const ticketRevenueOnly = computedRevenue.filter(i => i.category === 'Tickets').reduce((sum, i) => sum + i.total, 0);
    const totalRevenue = computedRevenue.reduce((sum, i) => sum + i.total, 0);

    // --- EXPENSE LOGIC (Race Specific) ---
    const VAT_RATE = 0.05;
    const TICKETING_FEE = 0.05;
    const CONTINGENCY_RATE = 0.08;

    // Base Costs (Pulled from Single Source of Truth)
    const baseExpenses = raceMaster.expenseItems;

    // --- DYNAMIC EXPENSE CALCULATION ---
    const computedExpenses = useMemo(() => {
        // 1. Calculate Taxes
        const vatTax = ticketRevenueOnly * VAT_RATE;
        const sysFee = ticketRevenueOnly * TICKETING_FEE;

        // Fetch early bird qty from revenue computation
        const ebItem = computedRevenue.find(i => i.id === 't_early_bird_discount');
        const ebQty = ebItem ? ebItem.effectiveQty : 0;

        // 2. Scale Variable Costs
        const scaledExpenses = baseExpenses.map(item => {
            if (item.category === 'Hospitality') {
                const multiplier = currentScenario.ticketRate;
                return { ...item, cost: item.cost! * multiplier };
            }
            if (item.id === 'e_eb_merch') {
                return { ...item, cost: ebQty * 200 }; // $200 per EB ticket cost
            }
            if (currentScenario.costBuffer > 1.0 && ['Track Ops', 'Ops', 'Logistics', 'Staff'].includes(item.category)) {
                return { ...item, cost: item.cost! * currentScenario.costBuffer };
            }
            return item;
        });

        const dynamicItems = [
            { id: 'e_dyn_tax', name: '營業稅 (5% VAT)', cost: vatTax, category: 'Tax', note: '票務收入稅金' },
            { id: 'e_dyn_sys', name: '售票系統費', cost: sysFee, category: 'Admin', note: '票收之 5%' },
        ];

        const allExpenses = [...scaledExpenses, ...dynamicItems];
        const subTotal = allExpenses.reduce((sum, i) => sum + i.cost, 0);
        const contingency = subTotal * CONTINGENCY_RATE;

        return [
            ...allExpenses,
            { id: 'e_dyn_cont', name: '不可預見費 (Contingency)', cost: contingency, category: 'Contingency', note: '8% 預備金' }
        ];

    }, [activeScenario, ticketRevenueOnly, currentScenario]);

    const totalExpenses = computedExpenses.reduce((sum, i) => sum + i.cost, 0);
    const profit = totalRevenue - totalExpenses;
    const margin = (profit / totalRevenue) * 100;

    // Calculate Overlay Total specifically for display
    const overlayTotal = computedExpenses
        .filter(e => ['e_barrier', 'e_fence', 'e_civil', 'e_temp_box', 'e_grandstand'].includes(e.id))
        .reduce((sum, e) => sum + e.cost, 0);

    return (
        <div ref={tableRef} className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 w-full relative">

            {/* HEADER */}
            <div className="px-6 py-5 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-electric-900 to-blue-900 text-white">
                <div className="flex items-center">
                    <Trophy className="h-6 w-6 text-yellow-400 mr-3" />
                    <div>
                        <h3 className="text-lg font-bold">2028 賽事損益詳解 (Race P&L)</h3>
                        <p className="text-xs text-blue-200">Formula E 台中麗寶站：單場賽事經濟模型 (Unit Economics)</p>
                    </div>
                </div>

                {/* Scenario Toggles */}
                <div className="flex bg-slate-800 p-1 rounded-lg">
                    {(Object.keys(scenarios) as ScenarioType[]).map((key) => (
                        <button
                            key={key}
                            onClick={() => setActiveScenario(key)}
                            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center ${activeScenario === key
                                ? `${scenarios[key].color} text-white shadow-lg`
                                : 'text-gray-400 hover:text-white hover:bg-slate-700'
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
                    <span className="text-gray-600 flex items-center"><Activity className="w-4 h-4 mr-1 text-green-500" /> 票房售出率 <strong className="ml-1 text-gray-900 border-b border-gray-300 pb-0.5">{(currentScenario.ticketRate * 100).toFixed(0)}%</strong></span>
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
            <div className="grid grid-cols-2 md:grid-cols-5 border-b border-gray-200">
                <div className="p-4 border-r border-gray-200">
                    <div className="text-xs text-gray-500 mb-1">總營收 (Total Rev)</div>
                    <div className="text-lg font-bold text-gray-900">{formatCompactNumber(totalRevenue)}</div>
                    <div className="text-[10px] text-gray-400">含 2027 預售票券</div>
                </div>
                <div className="p-4 border-r border-gray-200 bg-electric-50/30">
                    <div className="text-xs text-gray-500 mb-1">票務營收 (Tickets)</div>
                    <div className="text-lg font-bold text-electric-700">{formatCompactNumber(ticketRevenueOnly)}</div>
                </div>
                <div className="p-4 border-r border-gray-200 bg-yellow-50/30">
                    <div className="text-xs text-gray-500 mb-1">贊助營收 (Sponsor)</div>
                    <div className="text-lg font-bold text-yellow-700">
                        {formatCompactNumber(computedRevenue.filter(i => i.category === 'Sponsorship').reduce((s, i) => s + i.total, 0))}
                    </div>
                </div>
                <div className="p-4 border-r border-gray-200 bg-red-50/30">
                    <div className="text-xs text-gray-500 mb-1">總成本 (Total Cost)</div>
                    <div className="text-lg font-bold text-red-700">{formatCompactNumber(totalExpenses)}</div>
                </div>
                <div className="p-4 bg-slate-50">
                    <div className="text-xs text-gray-500 mb-1">淨利 (Net Profit)</div>
                    <div className={`text-lg font-bold ${profit > 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {formatCompactNumber(profit)}
                        <span className="text-xs ml-1 text-gray-500 font-normal">({margin.toFixed(1)}%)</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row h-full">

                {/* LEFT: REVENUE */}
                <div className="flex-1 border-b lg:border-b-0 lg:border-r border-gray-200 bg-white">
                    <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex items-center text-gray-800 font-bold text-sm sticky top-0 z-10 shadow-sm">
                        <Activity className="w-4 h-4 mr-2 text-green-600" /> 收入來源 (Revenue)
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
                                    if (item.id === 't_paddock') icon = <Utensils className="w-3 h-3 text-purple-500 ml-1 inline" />;

                                    return (
                                        <tr key={item.id} className="hover:bg-gray-50">
                                            <td className="px-4 py-2">
                                                <div className="text-sm font-medium text-gray-900 flex items-center">
                                                    {item.name} {icon}
                                                </div>
                                                <div className="text-[10px] text-gray-400">{item.note}</div>
                                            </td>
                                            <td className="px-4 py-2 text-right text-sm text-gray-600 font-mono">
                                                {formatCurrency(item.price)}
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
                        <DollarSign className="w-4 h-4 mr-2 text-red-600" /> 賽事成本結構 (Cost Structure)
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
                                    const isLicense = item.category === 'License';
                                    const isTrack = item.category === 'Track Ops';
                                    const isLogistics = item.category === 'Logistics';
                                    const isStaff = item.category === 'Staff';
                                    return (
                                        <tr key={item.id} className={`hover:bg-gray-50 ${isLicense ? 'bg-orange-50/50' : ''} ${isTrack ? 'bg-blue-50/30' : ''} ${isLogistics ? 'bg-indigo-50/30' : ''} ${isStaff ? 'bg-green-50/30' : ''}`}>
                                            <td className="px-4 py-2">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {isTrack && <Truck className="w-3 h-3 text-blue-400 inline mr-1" />}
                                                    {isLogistics && <Hotel className="w-3 h-3 text-indigo-400 inline mr-1" />}
                                                    {isStaff && <Users className="w-3 h-3 text-green-500 inline mr-1" />}
                                                    {item.name}
                                                </div>
                                            </td>
                                            <td className="px-4 py-2 text-xs text-gray-500 max-w-[150px] truncate">
                                                {item.note}
                                            </td>
                                            <td className={`px-4 py-2 text-right text-sm font-mono ${isLicense ? 'text-orange-700 font-bold' : 'text-gray-800'}`}>
                                                {formatCompactNumber(item.cost)}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* OVERLAY SUMMARY BOX */}
                    <div className="p-4 bg-blue-50 border-t border-blue-100">
                        <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center text-sm font-bold text-blue-900">
                                <HardHat className="w-4 h-4 mr-2 text-blue-600" />
                                賽道與看台建設小結 (Track & Venue Overlay)
                            </div>
                            <div className="text-sm font-bold text-blue-700 font-mono">{formatCompactNumber(overlayTotal)}</div>
                        </div>
                        <p className="text-[10px] text-blue-800 leading-snug">
                            包含：護欄 (18M) + 圍網 (10M) + 臨時看台 (63M) + 土木 (10M) + 臨時建築 (12M)。<br />
                            註：麗寶固定席約 3,000 席，其餘 2.1 萬席皆需以鷹架層板重新搭設 (均價抓 $3,000/席)。
                        </p>
                    </div>
                </div>
            </div>

            {/* NEW: THE AIRPORT RULE & LICENSE FEE */}
            <div className="p-6 bg-gradient-to-b from-gray-50 to-white border-b border-gray-200">
                <div className="flex items-center justify-between mb-6">
                    <h4 className="text-sm font-bold text-gray-800 flex items-center">
                        <Plane className="w-4 h-4 mr-2 text-electric-600" />
                        授權金黃金法則：機場為界 (The Airport Rule)
                        <span className="ml-2 bg-electric-100 text-electric-700 px-2 py-0.5 rounded-full text-[10px] font-bold border border-electric-200">
                            Negotiation Bible
                        </span>
                    </h4>
                    <div className="text-right">
                        <div className="text-xs text-gray-500 uppercase font-bold">Target License Fee</div>
                        <div className="text-lg font-bold text-electric-600">€ 3,200,000</div>
                        <div className="text-[10px] text-gray-400">(約 1.2億 TWD - 價格驗證完成)</div>
                    </div>
                </div>

                {/* Logistics Responsibility Matrix */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border border-gray-200 rounded-xl overflow-hidden shadow-sm">
                    {/* FE Responsibilities */}
                    <div className="bg-white p-5 border-b md:border-b-0 md:border-r border-gray-200 relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-green-500"></div>
                        <div className="flex items-center mb-4">
                            <Package className="w-5 h-5 text-green-600 mr-2" />
                            <div>
                                <h5 className="font-bold text-gray-900 text-sm">FE 總部支付 (FE Pays)</h5>
                                <p className="text-[10px] text-gray-500">已包含在授權金內 (CIF Taipei)</p>
                            </div>
                        </div>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                                <div>
                                    <span className="text-xs font-bold text-gray-700 block">國際物流 (Freight)</span>
                                    <span className="text-[10px] text-gray-500">22 輛 Gen3 賽車、電池、備用零件之<strong>空運與海運 (DHL)</strong>。</span>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                                <div>
                                    <span className="text-xs font-bold text-gray-700 block">官方人員機票 (Flights)</span>
                                    <span className="text-[10px] text-gray-500">FIA 裁判、賽事總監、醫療官、轉播團隊之<strong>來回機票</strong>。</span>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                                <div>
                                    <span className="text-xs font-bold text-gray-700 block">轉播製作 (Broadcast)</span>
                                    <span className="text-[10px] text-gray-500">World Feed 訊號製作設備與團隊差旅。</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                    {/* Organizer Responsibilities */}
                    <div className="bg-gray-50 p-5 relative">
                        <div className="absolute top-0 left-0 w-full h-1 bg-orange-400"></div>
                        <div className="flex items-center mb-4">
                            <Truck className="w-5 h-5 text-orange-600 mr-2" />
                            <div>
                                <h5 className="font-bold text-gray-900 text-sm">主辦方支付 (Organizer Pays)</h5>
                                <p className="text-[10px] text-gray-500">落地後的在地成本</p>
                            </div>
                        </div>
                        <ul className="space-y-3">
                            <li className="flex items-start">
                                <XCircle className="w-4 h-4 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                                <div>
                                    <span className="text-xs font-bold text-gray-700 block">在地運輸 (Local Trucking)</span>
                                    <span className="text-[10px] text-gray-500">從桃園機場到麗寶賽道的內陸貨櫃運輸。</span>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <XCircle className="w-4 h-4 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                                <div>
                                    <span className="text-xs font-bold text-gray-700 block">海關與稅務 (Customs)</span>
                                    <span className="text-[10px] text-gray-500">清關費用與關稅保證金 (Carnet)。</span>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <XCircle className="w-4 h-4 text-orange-500 mt-0.5 mr-2 flex-shrink-0" />
                                <div>
                                    <span className="text-xs font-bold text-gray-700 block">住宿與接駁 (Hotels)</span>
                                    <span className="text-[10px] text-gray-500">負責官方人員 (60-80人) 之<strong>四星級以上住宿</strong>與地面接駁。</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* NEW: ACCOMMODATION STRATEGY */}
            <div className="p-6 bg-indigo-50/50">
                <h4 className="text-sm font-bold text-indigo-900 mb-4 flex items-center">
                    <Hotel className="w-4 h-4 mr-2 text-indigo-600" />
                    住宿混合戰略 (Hospitality Tiering)
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Tier 1 */}
                    <div className="bg-white p-4 rounded-xl border border-indigo-100 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold bg-indigo-600 text-white px-2 py-0.5 rounded">Tier 1: VIPs</span>
                            <span className="text-[10px] text-indigo-600 font-bold border border-indigo-200 px-2 py-0.5 rounded">主辦方招待 (Free)</span>
                        </div>
                        <p className="text-sm font-bold text-gray-800 mb-1">車手 (Drivers) & 領隊</p>
                        <p className="text-xs text-gray-500 mb-2">入住 The Sky Taipei 或 Capella。</p>
                        <div className="text-[10px] text-gray-400 pt-2 border-t border-gray-100 italic">
                            * 策略：使用飯店贊助 (VIK) 交換，不支付現金。
                        </div>
                    </div>

                    {/* Tier 2 */}
                    <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                            <span className="text-xs font-bold bg-gray-500 text-white px-2 py-0.5 rounded">Tier 2: Crew</span>
                            <span className="text-[10px] text-gray-600 font-bold border border-gray-200 px-2 py-0.5 rounded">車隊自付 (Teams Pay)</span>
                        </div>
                        <p className="text-sm font-bold text-gray-800 mb-1">技師與後勤 (300+人)</p>
                        <p className="text-xs text-gray-500 mb-2">入住 Grand Hyatt 或 Le Méridien。</p>
                        <div className="text-[10px] text-gray-400 pt-2 border-t border-gray-100 italic">
                            * 策略：主辦方僅協助談判「官方優惠價」，無須買單。
                        </div>
                    </div>
                </div>
            </div>

            {/* FLOATING SUMMARY BAR */}
            {isInView && (
                <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-30 no-print">
                    <div className="bg-slate-900/95 backdrop-blur-xl rounded-xl shadow-2xl border border-slate-700/50 px-4 py-2 flex items-center gap-4 text-xs font-mono">
                        <span className="text-emerald-400 font-bold flex items-center">
                            <Activity className="w-3 h-3 mr-1" /> 🏎️ Race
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

export default RaceDetailTable;
