
import React, { useState } from 'react';
import { YearlyTicketStrategy, TicketType } from '../types';
import { formatCurrency, formatCompactNumber } from '../utils/formatters';
import { Users, Ticket, Calculator, PieChart as PieChartIcon, Lightbulb, Clock, CreditCard, Zap, Megaphone, Music2, Flag } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

import { useStore } from '../store';

interface TicketPricingTableProps {
    ticketData: YearlyTicketStrategy[];
    onUpdate: (updatedData: YearlyTicketStrategy[]) => void;
}

const TicketPricingTable: React.FC<TicketPricingTableProps> = ({ ticketData, onUpdate }) => {
    const { isReadOnly } = useStore();
    const [activeTab, setActiveTab] = useState<number>(1); // Default to 2027 (Year 1) as it has data

    const handleTicketChange = (
        ticketId: string,
        field: 'price' | 'quantity',
        newValue: string
    ) => {
        const updatedTicketData = [...ticketData];
        const numericValue = parseInt(newValue.replace(/[^0-9-]/g, ''), 10) || 0;

        const currentYearTickets = updatedTicketData[activeTab].tickets;
        const ticketIndex = currentYearTickets.findIndex(t => t.id === ticketId);

        if (ticketIndex !== -1) {
            currentYearTickets[ticketIndex] = {
                ...currentYearTickets[ticketIndex],
                [field]: numericValue
            };
            onUpdate(updatedTicketData);
        }
    };

    const currentYearData = ticketData[activeTab];

    const totalRevenue = currentYearData.tickets.reduce((sum, t) => sum + (t.price * t.quantity), 0);
    const totalAttendees = currentYearData.tickets.reduce((sum, t) => sum + t.quantity, 0);
    const avgTicketPrice = totalAttendees > 0 ? totalRevenue / totalAttendees : 0;

    // Calculate split revenues for summary
    const raceTickets = currentYearData.tickets.filter(t => t.type === 'Race');
    const concertTickets = currentYearData.tickets.filter(t => t.type === 'Concert');

    const raceRevenue = raceTickets.reduce((sum, t) => sum + (t.price * t.quantity), 0);
    const concertRevenue = concertTickets.reduce((sum, t) => sum + (t.price * t.quantity), 0);

    const raceQty = raceTickets.reduce((sum, t) => sum + t.quantity, 0);
    const concertQty = concertTickets.reduce((sum, t) => sum + t.quantity, 0);

    // Prepare Data for Pie Chart
    const pieData = currentYearData.tickets.map(t => ({
        name: t.name.split(' (')[0], // Shorten name for legend
        fullName: t.name,
        value: t.price * t.quantity,
        quantity: t.quantity,
        type: t.type
    }));

    // Custom Colors corresponding to ticket tiers (Premium to Mass)
    const COLORS = [
        '#7c3aed', // Violet (Paddock/VVIP)
        '#6366f1', // Indigo (Box/Floor)
        '#ef4444', // Red (Grand A/L1)
        '#f97316', // Orange (Grand B/L3)
        '#10b981', // Green (GA/L5)
        '#14b8a6', // Teal
        '#0ea5e9', // Sky
    ];

    const getStrategyInsight = () => {
        // Year 1 corresponds to 2027 (Launch Event)
        if (currentYearData.year === 1) {
            return (
                <>
                    <div className="mb-2 text-sm text-gray-800">
                        <strong>2027 大巨蛋發布會 (Feb Launch) 策略：</strong>
                    </div>
                    <div className="mb-2 text-xs text-gray-600">
                        <strong>1. VIP 套票 ($8,800) 是關鍵：</strong> 包含彩排 (零邊際成本) 的套票貢獻了 14.9% 營收，利潤率全場最高。
                    </div>
                    <div className="text-xs text-gray-800">
                        <strong>2. L5 看台 ($1,800) 親民策略：</strong> 雖然單價調升至 $1,800，但仍是進入大巨蛋的最低門檻，確保 4000 張學生票完售，為賽事培養年輕種子觀眾。
                    </div>
                </>
            )
        }
        // Default strategy for Race years (2028+)
        return (
            <>
                <div className="mb-3 text-sm text-gray-800">
                    <strong>賽事定價甜蜜點 (Sweet Spot)：</strong>
                    <p className="text-xs text-gray-600 mt-1 mb-2">
                        <strong>$1,500 (GA)</strong> 是台灣市場的心理門檻 (等同大型演唱會/兩張電影+爆米花)。<br />
                        <span className="text-red-500 font-bold">切勿降至 $800：</span> 會被視為廉價展覽，損害 FE 國際賽事形象。<br />
                        <span className="text-red-500 font-bold">切勿漲至 $3,000：</span> 會嚇跑非硬核賽車迷，違背大眾推廣目標。
                    </p>
                </div>
                <div className="text-sm text-gray-800">
                    <strong>獲利關鍵 (Profit Driver)：</strong>
                    <p className="text-xs text-gray-600 mt-1">
                        不需要盲目追求 10 萬人。大眾票 ($1,500) 負責<strong>「造勢」</strong>，利潤來自 <strong>Paddock Club ($16萬)</strong> 與 B2B 包廂。2.5 萬人的「高含金量」觀眾比 5 萬人「低含金量」更有價值。
                    </p>
                </div>
            </>
        )
    }

    // Component to visualize Sales Phases
    const SalesTimeline = () => {
        // 2027 (Year 1) is the Launch Event (Concert-heavy logic)
        const isLaunchEvent = currentYearData.year === 1;

        const phases = isLaunchEvent ? [
            { name: "Blind Bird (盲鳥)", time: "開賣前 2 週", alloc: "15%", desc: "Lineup 公布前搶購，營造鐵粉忠誠度", icon: <Clock className="w-4 h-4 text-purple-500" />, color: "bg-purple-100 border-purple-300" },
            { name: "Partner Presale (預售)", time: "開賣前 3 天", alloc: "25%", desc: "銀行卡友/贊助商優先購，增加贊助權益價值", icon: <CreditCard className="w-4 h-4 text-blue-500" />, color: "bg-blue-100 border-blue-300" },
            { name: "General Sale (公售)", time: "正式開賣", alloc: "60%", desc: "全面啟動行銷，創造「秒殺」話題", icon: <Megaphone className="w-4 h-4 text-red-500" />, color: "bg-red-100 border-red-300" },
        ] : [
            { name: "Super Early Bird", time: "賽前 6 個月", alloc: "20%", desc: "超早鳥 7 折優惠，提早鎖定現金流", icon: <Zap className="w-4 h-4 text-yellow-600" />, color: "bg-yellow-100 border-yellow-300" },
            { name: "Early Bird", time: "賽前 3 個月", alloc: "30%", desc: "早鳥 85 折 / 贊助商優先購", icon: <Clock className="w-4 h-4 text-orange-500" />, color: "bg-orange-100 border-orange-300" },
            { name: "Regular", time: "賽前 1 個月", alloc: "50%", desc: "正價販售，搭配城市行銷活動", icon: <Ticket className="w-4 h-4 text-green-500" />, color: "bg-green-100 border-green-300" },
        ];

        return (
            <div className="mt-6 p-4 bg-white border border-gray-200 rounded-xl">
                <h4 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
                    <Clock className="w-4 h-4 mr-2 text-electric-600" />
                    {isLaunchEvent ? '發布會銷售波段 (Launch Event Phasing)' : '賽事銷售波段 (Race Sales Phasing)'}
                </h4>
                <div className="relative">
                    {/* Line */}
                    <div className="absolute top-8 left-0 w-full h-1 bg-gray-200 rounded z-0"></div>

                    <div className="grid grid-cols-3 gap-4">
                        {phases.map((phase, idx) => (
                            <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center bg-white border-4 ${phase.color.split(' ')[1]} mb-2 shadow-sm`}>
                                    <span className="text-xs font-bold text-gray-600">{idx + 1}</span>
                                </div>
                                <div className={`w-full p-3 rounded-lg border ${phase.color} min-h-[100px]`}>
                                    <div className="flex items-center justify-center mb-1">
                                        {phase.icon}
                                        <span className="text-xs font-bold ml-1 text-gray-900">{phase.name}</span>
                                    </div>
                                    <div className="text-[10px] font-semibold text-gray-500 uppercase mb-1">{phase.time}</div>
                                    <div className="text-xs text-gray-700 leading-tight">{phase.desc}</div>
                                    <div className="mt-2 inline-block px-2 py-0.5 bg-white rounded text-[10px] font-bold text-gray-500 border border-gray-200">
                                        配額: {phase.alloc}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="mt-4 text-xs text-gray-500 text-center italic">
                    * 採用波段銷售可有效控制現金流，並為贊助商 (Platinum Tier) 創造高價值的「優先購票權 (Presale)」權益。
                </p>
            </div>
        )
    }

    const renderTicketRows = (tickets: TicketType[], title: string, icon: React.ReactNode, headerColor: string) => {
        if (tickets.length === 0) return null;
        const sectionQty = tickets.reduce((sum, t) => sum + t.quantity, 0);

        return (
            <>
                <tr className={headerColor}>
                    <td colSpan={4} className="px-6 py-2 text-xs font-bold uppercase tracking-wider">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                {icon}
                                <span className="ml-2">{title}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Ticket className="w-3 h-3 opacity-50" />
                                <span>{formatCompactNumber(sectionQty)} 張</span>
                            </div>
                        </div>
                    </td>
                </tr>
                {tickets.map((ticket) => (
                    <tr key={ticket.id} className="hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4">
                            <div className="text-sm font-bold text-slate-200 tracking-tight">{ticket.name}</div>
                            <div className="text-xs text-slate-500 truncate max-w-[150px] sm:max-w-xs lg:max-w-md mt-0.5" title={ticket.description}>{ticket.description}</div>
                        </td>
                        <td className="px-6 py-4 text-right flex justify-end">
                            <div className="flex items-center justify-end w-24">
                                <span className="text-slate-500 mr-2">$</span>
                                <input
                                    type="text"
                                    value={ticket.price.toLocaleString()}
                                    disabled={isReadOnly}
                                    onChange={(e) => handleTicketChange(ticket.id, 'price', e.target.value)}
                                    className={`w-full bg-slate-800/50 border border-slate-700 rounded px-2 py-1 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/20 focus:outline-none text-right font-mono text-slate-300 transition-all ${isReadOnly ? 'opacity-70 cursor-not-allowed border-transparent' : ''}`}
                                />
                            </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end">
                                <Users className="w-3 h-3 text-slate-500 mr-2" />
                                <input
                                    type="text"
                                    value={ticket.quantity.toLocaleString()}
                                    disabled={isReadOnly}
                                    onChange={(e) => handleTicketChange(ticket.id, 'quantity', e.target.value)}
                                    className={`w-20 bg-slate-800/50 border border-slate-700 rounded px-2 py-1 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500/20 focus:outline-none text-right font-mono text-slate-300 transition-all ${isReadOnly ? 'opacity-70 cursor-not-allowed border-transparent' : ''}`}
                                />
                            </div>
                        </td>
                        <td className="px-6 py-4 text-right text-sm font-bold text-white font-mono tracking-tight">
                            {formatCompactNumber(ticket.price * ticket.quantity)}
                        </td>
                    </tr>
                ))}
            </>
        )
    }

    const getYearLabel = (dataYear: number) => {
        const year = 2026 + dataYear;
        if (year === 2026) return '2026 (Prep)';
        if (year === 2027) return '2027 (Launch)';
        if (year === 2028) return '2028 (Race)';
        return `${year}`;
    }

    return (
        <div className="bg-slate-900 shadow-xl rounded-2xl overflow-hidden border border-slate-700/50 mt-8">
            <div className="px-6 py-5 border-b border-slate-700/50 flex items-center justify-between bg-slate-800 text-white">
                <div className="flex items-center">
                    <Ticket className="h-6 w-6 text-emerald-400 mr-3" />
                    <div>
                        <h3 className="text-lg font-bold tracking-tight">票務策略模型 (Ticket Pricing Strategy)</h3>
                        <p className="text-xs text-slate-400">分開檢視賽事 (Race) 與演唱會 (Concert) 之票務結構</p>
                    </div>
                </div>
                <div className="flex space-x-2">
                    {ticketData.map((data, idx) => (
                        <button
                            key={data.year}
                            onClick={() => setActiveTab(idx)}
                            className={`px-3 py-2 rounded-lg text-xs md:text-sm font-medium transition-all ${activeTab === idx
                                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                                : 'bg-slate-800 text-slate-400 border border-transparent hover:bg-slate-700 hover:text-slate-200'
                                }`}
                        >
                            {getYearLabel(data.year)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col lg:flex-row">
                {/* Table Section */}
                <div className="flex-1 overflow-x-auto border-b lg:border-b-0 lg:border-r border-gray-200">
                    {currentYearData.tickets.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                            <div className="bg-gray-100 p-4 rounded-full mb-3">
                                <Calendar className="w-8 h-8 text-gray-400" />
                            </div>
                            <p className="font-bold">尚無票務規劃 (No Ticket Sales)</p>
                            <p className="text-xs mt-1">2026 為籌備談判期，無公開售票活動</p>
                        </div>
                    ) : (
                        <>
                            <table className="min-w-full divide-y divide-slate-700/50">
                                <thead className="bg-slate-800">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-bold text-slate-400 uppercase tracking-wider w-1/3">票種 (Category)</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">單價 (Price)</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">張數 (Qty)</th>
                                        <th className="px-6 py-3 text-right text-xs font-bold text-slate-400 uppercase tracking-wider">小計 (Subtotal)</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-slate-900 divide-y divide-slate-700/50">
                                    {renderTicketRows(raceTickets, '賽事票務 (Race Tickets)', <Flag className="w-4 h-4" />, 'bg-emerald-900/20 text-emerald-400')}
                                    {renderTicketRows(concertTickets, '演唱會/發布會 (Concert/Launch)', <Music2 className="w-4 h-4" />, 'bg-cyan-900/20 text-cyan-400')}

                                    {/* Summary Footer for Ticket Table */}
                                    <tr className="bg-slate-800 border-t-2 border-slate-700">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <Calculator className="w-5 h-5 text-emerald-400 mr-2" />
                                                <span className="text-sm font-bold text-white tracking-tight">年度總計 (Total)</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right text-xs text-slate-400 font-mono">
                                            均價: {formatCurrency(avgTicketPrice).split('.')[0]}
                                        </td>
                                        <td className="px-6 py-4 text-right text-sm font-bold text-slate-300 font-mono">
                                            {formatCompactNumber(totalAttendees)} 人
                                        </td>
                                        <td className="px-6 py-4 text-right text-lg font-bold text-emerald-400 font-mono tracking-tight">
                                            {formatCompactNumber(totalRevenue)}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>

                            {/* Insert the Sales Timeline here inside the left column but below table */}
                            <div className="px-6 pb-6">
                                <SalesTimeline />
                            </div>
                        </>
                    )}
                </div>

                {/* Chart Section */}
                {currentYearData.tickets.length > 0 && (
                    <div className="w-full lg:w-[35%] p-6 bg-gray-50 flex flex-col">
                        <div className="flex items-center mb-4 w-full justify-center lg:justify-start">
                            <PieChartIcon className="w-5 h-5 text-gray-500 mr-2" />
                            <h4 className="text-sm font-bold text-gray-700">營收貢獻佔比 (Revenue Mix)</h4>
                        </div>

                        {/* Quick Summary of Split */}
                        <div className="grid grid-cols-2 gap-2 mb-4">
                            <div className="bg-white p-3 rounded border border-electric-200 text-center">
                                <div className="text-xs text-gray-500">賽事營收 (Race)</div>
                                <div className="text-sm font-bold text-electric-600">{formatCompactNumber(raceRevenue)}</div>
                                <div className="text-[10px] text-gray-400 mt-1 pt-1 border-t border-gray-100 font-mono">
                                    {formatCompactNumber(raceQty)} 人
                                </div>
                            </div>
                            <div className="bg-white p-3 rounded border border-purple-200 text-center">
                                <div className="text-xs text-gray-500">演唱會/發布會</div>
                                <div className="text-sm font-bold text-purple-600">{formatCompactNumber(concertRevenue)}</div>
                                <div className="text-[10px] text-gray-400 mt-1 pt-1 border-t border-gray-100 font-mono">
                                    {formatCompactNumber(concertQty)} 人
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 min-h-[200px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <RechartsTooltip
                                        formatter={(value: number, name: string, props: any) => {
                                            const percentage = ((value / totalRevenue) * 100).toFixed(1);
                                            return [`${formatCurrency(value)} (${percentage}%)`, props.payload.fullName];
                                        }}
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', fontSize: '12px' }}
                                    />
                                    <Legend
                                        layout="horizontal"
                                        verticalAlign="bottom"
                                        align="center"
                                        wrapperStyle={{ fontSize: '10px', paddingTop: '10px' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>

                        <div className="mt-4 bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                            <div className="flex items-center text-electric-600 mb-2">
                                <Lightbulb className="w-4 h-4 mr-2" />
                                <span className="text-xs font-bold uppercase tracking-wider">Strategy Insight</span>
                            </div>
                            {getStrategyInsight()}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
function Calendar({ className }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /></svg>
}

export default TicketPricingTable;
