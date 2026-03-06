
import React, { useState } from 'react';
import { YearlyFinancials } from '../types';
import { calculateMetrics, formatCurrency, formatCompactNumber } from '../utils/formatters';
import { ArrowRightLeft, TrendingDown, TrendingUp, AlertTriangle, PiggyBank, SlidersHorizontal, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';

interface CashFlowProps {
    data: YearlyFinancials[];
}

const CashFlowStatement: React.FC<CashFlowProps> = ({ data }) => {
    const [isOptimized, setIsOptimized] = useState<boolean>(false);
    const [highCapitalMode, setHighCapitalMode] = useState<boolean>(false);

    // Capital Raise Assumptions
    // Standard: Just enough to survive
    const standardFinancing: Record<number, number> = {
        2026: 30000000,  // Seed Round (30M)
        2027: 120000000, // Angel Round (1.2億)
        2028: 0,
        2029: 0,
        2030: 0,
    };

    // High Capital: Safe Buffer
    const highCapFinancing: Record<number, number> = {
        2026: 50000000,  // Boost Seed to 50M
        2027: 180000000, // Boost Angel to 1.8億
        2028: 0,
        2029: 0,
        2030: 0,
    };

    // --- LICENSE FEE PAYMENT SCHEDULES (INTERNATIONAL STANDARD) ---
    // The P&L shows the full accrued expense (1.12億 in 2028).
    // The Cash Flow shows when the money actually leaves the bank.
    // Standard Industry Practice: 30% Deposit (Prev Year Q4) + 70% Balance (Current Year Q2)

    const standardLicenseSchedule: Record<number, number> = {
        2026: 0,
        // 2027 Payment = 30% of 2028 License (1.12億 * 0.3 = 33.6M)
        2027: 33600000,
        // 2028 Payment = 70% of 2028 License (1.12億 * 0.7 = 78.4M) + 30% of 2029 License (1.19億 * 0.3 = 35.7M)
        2028: 114100000,
        // 2029 Payment = 70% of 2029 License (1.19億 * 0.7 = 83.3M) + 30% of 2030 License (1.26億 * 0.3 = 37.8M)
        2029: 121100000,
        // 2030 Payment = 70% of 2030 License (1.26億 * 0.7 = 88.2M) + 30% of 2031 (Assume flat 37.8M)
        2030: 126000000,
    };

    // SCENARIO 2: OPTIMIZED PAYMENT (Vendor Financing / Late Payment)
    // Negotiate: 20% Deposit, 80% Post-Race (Rare but possible with good sponsorship guarantees)
    const optimizedLicenseSchedule: Record<number, number> = {
        2026: 0,
        2027: 22400000,   // 20% Deposit
        2028: 113400000,  // 80% Balance + 20% Next
        2029: 120400000,
        2030: 126000000,
    };

    // Bridge Loan Injection (Only needed if capital is low AND payments are high)
    const bridgeLoans: Record<number, number> = {
        2027: 20000000,
    };

    let runningCashBalance = 5000000; // Initial Founders Capital (5M)

    const cashFlowData = data.map((yearData) => {
        const metrics = calculateMetrics(yearData);
        const year = yearData.year;

        // 1. Operating Cash Flow Logic
        let operatingCF = metrics.netIncome;

        // Add back P&L expense (non-cash for this calculation, as we deduct ACTUAL payment below)
        const pnlLicenseFee = yearData.cogs.feLicense.value;

        // Subtract ACTUAL Cash Payment based on schedule
        const actualLicensePayment = isOptimized
            ? (optimizedLicenseSchedule[year] || 0)
            : (standardLicenseSchedule[year] || 0);

        // Adjustment: Remove P&L Expense -> Add Cash Payment
        operatingCF = operatingCF + pnlLicenseFee - actualLicensePayment;

        // 2. Financing Activities
        // Choose financing schedule based on toggle
        let financingCF = highCapitalMode ? (highCapFinancing[year] || 0) : (standardFinancing[year] || 0);

        // Logic: If we are in "High Capital Mode", we generally don't need a Bridge Loan.
        // If we are in "Standard Capital" but "Optimized Payments", we might still take a small loan for safety.
        const bridgeLoanAmount = (!highCapitalMode && isOptimized && bridgeLoans[year]) ? bridgeLoans[year] : 0;

        financingCF += bridgeLoanAmount;

        // 3. Investing Activities (Capex)
        const capex = year === 2027 ? -10000000 : (year === 2028 ? -5000000 : 0);

        const netChange = operatingCF + financingCF + capex;
        runningCashBalance += netChange;

        return {
            year,
            yearLabel: yearData.yearLabel,
            netIncome: metrics.netIncome,
            operatingCF,
            financingCF,
            actualLicensePayment,
            bridgeLoanAmount,
            netChange,
            endingBalance: runningCashBalance,
            isDeficit: runningCashBalance < 0
        };
    });

    // Determine status color
    const isSafe = cashFlowData.every(d => d.endingBalance >= 0);

    // Dynamic Text Logic
    const getStatusMessage = () => {
        if (!isSafe) {
            return '即將面臨「死亡之谷 (Death Valley)」資金缺口。請務必啟動上方「增資策略」或「過橋貸款 (Bridge Loan)」機制。';
        }
        if (highCapitalMode) {
            return '已啟動「增資防禦 (Series A Boost)」。我們成功跨越了 2027 年的死亡之谷，流動性水位非常充裕 (Healthy)，具備極佳的抗衝擊能力。';
        }
        return '目前現金流勉強為正。2027~2028 是資本支出高峰的「死亡之谷」。在沒有外部資金挹注下，流動性風險 (Liquidity Risk) 極高，強烈建議啟動 A 輪增資 (Series A)。';
    };

    return (
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8 transition-all duration-300">
            <div className={`px-6 py-5 border-b border-gray-200 flex items-center justify-between text-white transition-colors duration-500 ${isSafe ? 'bg-gradient-to-r from-emerald-800 to-teal-900' : 'bg-gradient-to-r from-gray-800 to-gray-900'}`}>
                <div className="flex items-center">
                    <ArrowRightLeft className={`h-6 w-6 mr-3 ${isSafe ? 'text-emerald-400' : 'text-red-400'}`} />
                    <div>
                        <h3 className="text-lg font-bold">現金流量表 (Cash Flow Statement)</h3>
                        <p className="text-xs opacity-80">
                            {isSafe ? '✅ 資金水位安全 (Healthy)' : '⚠️ 現金流斷鏈警示 (Risk Alert)'}
                        </p>
                    </div>
                </div>

                {/* Toggles */}
                <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-2 sm:space-y-0 sm:space-x-6">

                    {/* Toggle 1: Payment Terms */}
                    <div className="flex items-center space-x-2">
                        <span className="text-xs font-medium text-gray-300">極限談判 (20/80):</span>
                        <button
                            onClick={() => setIsOptimized(!isOptimized)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${isOptimized ? 'bg-emerald-500' : 'bg-gray-600'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${isOptimized ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>

                    {/* Toggle 2: Fundraising */}
                    <div className="flex items-center space-x-2">
                        <span className="text-xs font-medium text-yellow-300">增資策略 (Boost):</span>
                        <button
                            onClick={() => setHighCapitalMode(!highCapitalMode)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 ${highCapitalMode ? 'bg-yellow-500' : 'bg-gray-600'}`}
                        >
                            <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${highCapitalMode ? 'translate-x-6' : 'translate-x-1'}`} />
                        </button>
                    </div>

                </div>
            </div>

            {/* Cash Flow Chart */}
            <div className="p-6 bg-gray-50 border-b border-gray-200">
                <div className="flex justify-between items-center mb-4">
                    <h4 className="text-sm font-bold text-gray-700">期末現金餘額預測 (Ending Cash Balance)</h4>
                    <div className="flex items-center space-x-4 text-xs">
                        <div className="flex items-center">
                            <span className="w-3 h-3 bg-emerald-500 rounded-sm mr-1"></span>
                            <span>健康水位</span>
                        </div>
                        <div className="flex items-center">
                            <span className="w-3 h-3 bg-red-500 rounded-sm mr-1"></span>
                            <span>赤字風險</span>
                        </div>
                    </div>
                </div>

                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={cashFlowData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="year" />
                            <YAxis tickFormatter={formatCompactNumber} />
                            <Tooltip
                                formatter={(val: number, name: string) => [formatCurrency(val), name === 'endingBalance' ? '現金餘額' : name]}
                                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)' }}
                                itemStyle={{ fontFamily: 'monospace', color: '#f8fafc' }}
                            />
                            <ReferenceLine y={0} stroke="#374151" strokeWidth={1} />
                            <Bar dataKey="endingBalance" name="現金餘額" radius={[4, 4, 0, 0]} animationDuration={1000}>
                                {cashFlowData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.endingBalance < 0 ? '#ef4444' : '#10b981'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Scenario Explanation Box */}
                <div className={`mt-4 p-4 rounded-xl border transition-all duration-500 ${isSafe ? 'bg-emerald-50 border-emerald-100' : 'bg-red-50 border-red-100'}`}>
                    <div className="flex items-start">
                        {isSafe ? <CheckCircle2 className="w-5 h-5 text-emerald-600 mr-3 mt-0.5" /> : <AlertTriangle className="w-5 h-5 text-red-600 mr-3 mt-0.5" />}
                        <div>
                            <h5 className={`font-bold text-sm mb-1 ${isSafe ? 'text-emerald-800' : 'text-red-800'}`}>
                                {isSafe ? '資金水位安全 (Solution Active)' : '現金流斷鏈警示 (Deficit Warning)'}
                            </h5>
                            <p className={`text-xs leading-relaxed ${isSafe ? 'text-emerald-700' : 'text-red-700'}`}>
                                {getStatusMessage()}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">項目 (Items)</th>
                            {cashFlowData.map(d => (
                                <th key={d.year} className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider min-w-[120px]">
                                    {d.year}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200 text-sm">
                        {/* Operating Section */}
                        <tr>
                            <td className="px-6 py-3 font-bold text-gray-800">稅後淨利 (Net Income)</td>
                            {cashFlowData.map(d => (
                                <td key={d.year} className={`px-6 py-3 text-right ${d.netIncome >= 0 ? 'text-gray-900' : 'text-red-500'}`}>
                                    {formatCompactNumber(d.netIncome)}
                                </td>
                            ))}
                        </tr>
                        <tr className={`${isOptimized ? 'bg-emerald-50' : 'bg-red-50'}`}>
                            <td className={`px-6 py-3 flex items-center ${isOptimized ? 'text-emerald-800' : 'text-red-800'}`}>
                                <TrendingDown className="w-4 h-4 mr-1" />
                                授權金現金支付 (Actual Payment)
                            </td>
                            {cashFlowData.map(d => (
                                <td key={d.year} className={`px-6 py-3 text-right font-mono font-bold ${isOptimized ? 'text-emerald-700' : 'text-red-700'}`}>
                                    {d.actualLicensePayment > 0 ? `(${formatCompactNumber(d.actualLicensePayment)})` : '-'}
                                </td>
                            ))}
                        </tr>

                        {/* Financing Section */}
                        <tr className={`${highCapitalMode ? 'bg-yellow-50' : 'bg-blue-50'}`}>
                            <td className={`px-6 py-3 flex items-center ${highCapitalMode ? 'text-yellow-800' : 'text-blue-800'}`}>
                                <TrendingUp className="w-4 h-4 mr-1" />
                                募資流入 (Fundraising)
                                {highCapitalMode && <span className="ml-2 bg-yellow-200 text-yellow-800 text-[10px] px-1 rounded">Boosted</span>}
                            </td>
                            {cashFlowData.map(d => (
                                <td key={d.year} className={`px-6 py-3 text-right font-bold ${highCapitalMode ? 'text-yellow-700' : 'text-blue-700'}`}>
                                    {d.financingCF > 0 ? formatCompactNumber(d.financingCF) : '-'}
                                </td>
                            ))}
                        </tr>

                        {/* Bridge Loan Row */}
                        <tr className="">
                            <td className="px-6 py-3 text-gray-500 flex items-center">
                                <PiggyBank className="w-4 h-4 mr-1" />
                                過橋貸款 (Bridge Loan)
                            </td>
                            {cashFlowData.map(d => (
                                <td key={d.year} className="px-6 py-3 text-right text-gray-500 font-bold">
                                    {d.bridgeLoanAmount > 0 ? formatCompactNumber(d.bridgeLoanAmount) : '-'}
                                </td>
                            ))}
                        </tr>

                        {/* Summary */}
                        <tr className="bg-gray-100 font-bold border-t-2 border-gray-300">
                            <td className="px-6 py-4 text-gray-900">期末現金餘額 (Ending Cash)</td>
                            {cashFlowData.map(d => (
                                <td key={d.year} className={`px-6 py-4 text-right ${d.endingBalance < 0 ? 'text-red-600 bg-red-100' : 'text-emerald-700'}`}>
                                    {formatCurrency(d.endingBalance)}
                                </td>
                            ))}
                        </tr>
                    </tbody>
                </table>
            </div>

            <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
                <div className="flex items-start space-x-3">
                    <SlidersHorizontal className="w-5 h-5 text-gray-400 mt-1" />
                    <div className="text-xs text-gray-500">
                        <strong>財務長觀點 (CFO Insights)：</strong>
                        <ul className="list-disc list-inside mt-1 space-y-1">
                            <li><strong>跨越死亡之谷：</strong>2027 至 2028 上半年是專案的「死亡之谷」，前期場佈與藝人預付款將大幅抽乾現金流。</li>
                            <li><strong>流動性防禦方案：</strong>若無法依賴「極限談判」(延後付款)，我們必須啟動 A 輪增資或過橋貸款 (Bridge Loan) 來吸收短期的負現金流波動。</li>
                            <li><strong>估值槓桿：</strong>在 2027 演唱會成功後，我們將獲得前所未有的議價籌碼，應趁勢展開增資以最大化公司估值。</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CashFlowStatement;
