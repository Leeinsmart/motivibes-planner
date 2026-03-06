
import React from 'react';
import { Coins, Wallet, Milestone, PieChart as PieIcon, Rocket, TrendingUp, CheckCircle2, ShieldCheck, MapPin, Zap } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { formatCompactNumber, formatCurrency } from '../utils/formatters';

const InvestorAnalysis: React.FC = () => {

    // Updated Cap Table Data based on Screenshot
    const capTableData = [
        { name: '創始團隊 (Founders)', value: 5000000, color: '#0ea5e9' }, // 500萬股
        { name: 'Pre-seed (天使)', value: 300000, color: '#cbd5e1' },    // 30萬股
        { name: 'Seed (種子輪)', value: 2000000, color: '#eab308' },     // 6000萬 @ 30 -> 200萬股
        { name: 'Series A (A輪)', value: 2000000, color: '#22c55e' },    // 1.8億 @ 90 -> 200萬股
    ];

    const fundingRounds = [
        {
            stage: 'Pre-seed',
            time: '2025',
            action: '300萬 (@$10)',
            shares: '530萬股',
            ratio: '94.3%',
            desc: '啟動資金：完成 FE Master Agreement 簽署與公司設立。',
            color: 'border-gray-300 bg-gray-50'
        },
        {
            stage: 'Seed (Pivot)',
            time: '2026 Q1',
            action: '6,000萬 (@$30)',
            shares: '730萬股',
            ratio: '68.5%',
            desc: '麗寶轉向 (De-risking)：支付授權金頭款、鎖定麗寶場地、核心團隊擴編。',
            color: 'border-yellow-400 bg-yellow-50'
        },
        {
            stage: 'Series A',
            time: '2027 Q2',
            action: '1.8億 (@$90)',
            shares: '930萬股',
            ratio: '53.8%',
            desc: '規模化 (Scale Up)：支付藝人全額 Booking Fee、啟動全台行銷轟炸。',
            color: 'border-green-500 bg-green-50'
        }
    ];

    // Use of Funds Data - Updated for Lihpao Pivot
    // Logic: Less Hardware (Paving), More Software (Artists/Marketing)
    const seedFundsData = [ // 6000萬
        { name: 'FE 授權金頭款 (License Deposit)', value: 40, color: '#eab308' },
        { name: '核心團隊與法務 (Core Team)', value: 30, color: '#94a3b8' },
        { name: '場地定金與規劃 (Venue Deposit)', value: 30, color: '#cbd5e1' },
    ];

    const seriesAFundsData = [ // 1.8億
        { name: '藝人陣容 (Talent Booking)', value: 35, color: '#ec4899' }, // Replaces Paving Cost
        { name: '全台行銷 (Marketing)', value: 25, color: '#8b5cf6' },
        { name: '交通接駁與 VVIP 建置', value: 20, color: '#3b82f6' }, // Glamping/Shuttle
        { name: '授權金尾款 (License Balance)', value: 20, color: '#22c55e' },
    ];

    return (
        <div className="space-y-8">

            {/* PART 1: STRATEGIC PIVOT NARRATIVE */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl">
                <div className="flex items-start">
                    <div className="p-3 bg-white/10 rounded-xl mr-4 backdrop-blur-sm">
                        <ShieldCheck className="w-8 h-8 text-green-400" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-white mb-2">戰略轉折：去風險化 (De-risking) 與估值防禦</h3>
                        <p className="text-sm text-gray-300 leading-relaxed max-w-4xl">
                            改至麗寶賽車場 (Lihpao) 是將專案從「高政治風險」轉為「純商業執行」的關鍵決策。
                            我們犧牲了部分城市行銷的性感度，換取了<strong> 100% 的執行確定性</strong>。
                            資金不再用於鋪設一次性的柏油路 (CAPEX)，而是投入於可累積品牌資產的藝人與內容 (OPEX)。
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                    <div className="bg-white/5 border border-white/10 p-4 rounded-lg">
                        <div className="flex items-center mb-2 text-yellow-400 font-bold text-sm">
                            <MapPin className="w-4 h-4 mr-2" /> 場地掌控權 (Control)
                        </div>
                        <p className="text-xs text-gray-400">不再被政府路權綁架。麗寶是私人場地，租約簽訂即確保比賽發生，現金流預測準確度大幅提升。</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-4 rounded-lg">
                        <div className="flex items-center mb-2 text-pink-400 font-bold text-sm">
                            <Zap className="w-4 h-4 mr-2" /> 體驗升級 (Experience)
                        </div>
                        <p className="text-xs text-gray-400">不受市區噪音管制，After Party 可辦至深夜。結合樂園與 Outlet，打造全封閉式「賽車音樂節」。</p>
                    </div>
                    <div className="bg-white/5 border border-white/10 p-4 rounded-lg">
                        <div className="flex items-center mb-2 text-blue-400 font-bold text-sm">
                            <Rocket className="w-4 h-4 mr-2" /> FOMO 策略 (Government)
                        </div>
                        <p className="text-xs text-gray-400">不求政府核准，改為「邀請」官員剪綵。先在麗寶把餅做大，創造 3 萬人流政績，奪回主動權。</p>
                    </div>
                </div>
            </div>

            {/* PART 2: FUNDRAISING ROADMAP & CAP TABLE */}
            <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
                <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 text-gray-800 flex items-center justify-between">
                    <div className="flex items-center">
                        <Coins className="h-6 w-6 text-yellow-600 mr-3" />
                        <div>
                            <h3 className="text-lg font-bold">募資結構與股權推演 (Fundraising & Cap Table)</h3>
                            <p className="text-xs text-gray-500">隨著風險降低，公司估值呈倍數成長 ($10 ➔ $25 ➔ $60)</p>
                        </div>
                    </div>
                    <div className="text-right hidden md:block">
                        <div className="text-xs text-gray-400 uppercase font-bold">Final Total Shares</div>
                        <div className="text-xl font-bold text-electric-600">9,300,000 股</div>
                    </div>
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left: Cap Table Visualization */}
                    <div className="lg:col-span-1 bg-white rounded-xl flex flex-col">
                        <div className="flex-1 min-h-[220px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={capTableData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        paddingAngle={2}
                                        dataKey="value"
                                    >
                                        {capTableData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value: number) => `${(value / 10000).toFixed(0)}萬股`}
                                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                                        itemStyle={{ color: '#f8fafc' }}
                                    />
                                    <Legend layout="horizontal" verticalAlign="bottom" wrapperStyle={{ fontSize: '11px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-2 text-xs text-center text-gray-500">
                            <span className="font-bold text-electric-600">創始團隊保留 53.8%</span>
                            <br />雖股權稀釋，但透過高估值募資，手中股票價值翻倍。
                        </div>
                    </div>

                    {/* Right: The Roadmap Table */}
                    <div className="lg:col-span-2 space-y-4">
                        {fundingRounds.map((round, idx) => (
                            <div key={idx} className={`relative flex items-center p-4 rounded-xl border ${round.color}`}>
                                {/* Timeline Connector */}
                                {idx !== fundingRounds.length - 1 && (
                                    <div className="absolute left-8 top-14 bottom-[-20px] w-0.5 bg-gray-300 z-0"></div>
                                )}

                                <div className="w-12 h-12 rounded-full bg-white border-2 border-gray-200 flex items-center justify-center font-bold text-xs text-gray-600 shadow-sm z-10 flex-shrink-0 mr-4">
                                    {round.time}
                                </div>

                                <div className="flex-1">
                                    <div className="flex justify-between items-center mb-1">
                                        <h4 className="font-bold text-gray-900 text-base">{round.stage}</h4>
                                        <div className="text-right">
                                            <span className="bg-white px-2 py-1 rounded text-xs font-bold border border-gray-200 shadow-sm">{round.action}</span>
                                        </div>
                                    </div>
                                    <div className="flex justify-between text-xs text-gray-500 mb-2">
                                        <span>總股數: {round.shares}</span>
                                        <span className="font-bold text-gray-700">團隊持股: {round.ratio}</span>
                                    </div>
                                    <p className="text-xs text-gray-700 bg-white/50 p-2 rounded leading-relaxed">
                                        {round.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* PART 3: USE OF FUNDS (PIVOTED) */}
            <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
                <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
                    <div className="flex items-center">
                        <Wallet className="h-6 w-6 text-gray-600 mr-3" />
                        <div>
                            <h3 className="text-lg font-bold text-gray-900">資金用途分配 (Use of Funds)</h3>
                            <p className="text-xs text-gray-500">轉型效益：從硬體建設 (Hard) 轉向內容與體驗 (Soft)</p>
                        </div>
                    </div>
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Seed Breakdown */}
                    <div className="flex flex-col items-center">
                        <h4 className="text-sm font-bold text-yellow-600 mb-4 flex items-center">
                            <div className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></div>
                            Seed Round (6,000萬) - MVP 驗證
                        </h4>
                        <div className="w-full h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={seedFundsData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={40}
                                        outerRadius={60}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {seedFundsData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        formatter={(value: number) => `${value}%`}
                                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                                        itemStyle={{ color: '#f8fafc' }}
                                    />
                                    <Legend verticalAlign="bottom" height={36} iconSize={8} wrapperStyle={{ fontSize: '11px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-2 bg-yellow-50 p-3 rounded-lg text-xs text-gray-600 w-full border border-yellow-100">
                            <strong>重點：</strong> 確保場地與授權無虞。此階段資金用於支付 FE 頭款與麗寶定金，完成「且戰且走」的基礎建設。
                        </div>
                    </div>

                    {/* Series A Breakdown */}
                    <div className="flex flex-col items-center">
                        <h4 className="text-sm font-bold text-green-600 mb-4 flex items-center">
                            <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                            Series A (1.8億) - 規模化擴張
                        </h4>
                        <div className="w-full h-48">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={seriesAFundsData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={40}
                                        outerRadius={60}
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {seriesAFundsData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value: number) => `${value}%`} />
                                    <Legend verticalAlign="bottom" height={36} iconSize={8} wrapperStyle={{ fontSize: '11px' }} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="mt-2 bg-pink-50 p-3 rounded-lg text-xs text-gray-600 w-full border border-pink-100">
                            <strong>亮點：</strong> <span className="text-pink-600 font-bold">藝人與行銷佔比 60%</span>。
                            省下鋪路的錢，全部砸在最強藝人 (如 BLACKPINK 等級) 與接駁體驗。因為地點偏遠，內容必須夠強才能驅動人流。
                        </div>
                    </div>
                </div>
            </div>

            {/* PART 4: EXIT STRATEGY (TERMINAL VALUE) */}
            <div className="bg-gradient-to-r from-indigo-900 to-purple-900 shadow-xl rounded-2xl overflow-hidden border border-indigo-800 mt-8 mb-4">
                <div className="px-6 py-5 border-b border-indigo-800 flex items-center justify-between">
                    <div className="flex items-center">
                        <Milestone className="h-6 w-6 text-indigo-400 mr-3" />
                        <div>
                            <h3 className="text-lg font-bold text-white">終值與出場策略 (Exit Strategy & Terminal Value)</h3>
                            <p className="text-xs text-indigo-200">2030 年後的終局思維：誰會買下這個「印鈔機」？</p>
                        </div>
                    </div>
                </div>
                <div className="p-6">
                    <p className="text-sm text-indigo-100 mb-6 leading-relaxed max-w-4xl">
                        MotiVibes 不只是一間辦活動的公司，而是一個<strong>「國際級 Sportainment 平台」</strong>。當 2030 年賽事與學院營收穩定，且現金流健康時，我們具備高度的併購與上市價值。
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-indigo-950/50 p-5 rounded-xl border border-indigo-700/50 hover:bg-indigo-900/50 transition-colors">
                            <h4 className="font-bold text-white mb-2 flex items-center">
                                <span className="bg-purple-500 text-white text-xs px-2 py-0.5 rounded mr-2">Exit 1</span>
                                全球體育集團併購
                            </h4>
                            <p className="text-xs text-indigo-200">
                                <strong>潛在買家：</strong> Liberty Media, Endeavor 等巨頭。<br />
                                <strong>收購動機：</strong> 他們擁有全球 IP (F1, UFC)，亟需亞洲區強勢的在地執行與變現渠道。MotiVibes 將成為他們佈局亞太的完美橋頭堡。
                            </p>
                        </div>
                        <div className="bg-indigo-950/50 p-5 rounded-xl border border-indigo-700/50 hover:bg-indigo-900/50 transition-colors">
                            <h4 className="font-bold text-white mb-2 flex items-center">
                                <span className="bg-blue-500 text-white text-xs px-2 py-0.5 rounded mr-2">Exit 2</span>
                                台灣本土財團入主
                            </h4>
                            <p className="text-xs text-indigo-200">
                                <strong>潛在買家：</strong> 金控集團、大型地產開發商。<br />
                                <strong>收購動機：</strong> 需要頂級休閒娛樂資產來豐富其生態圈 (如大巨蛋經營權擁有者、或想發展頂級會員俱樂部的大企業)。
                            </p>
                        </div>
                        <div className="bg-indigo-950/50 p-5 rounded-xl border border-indigo-700/50 hover:bg-indigo-900/50 transition-colors">
                            <h4 className="font-bold text-white mb-2 flex items-center">
                                <span className="bg-emerald-500 text-white text-xs px-2 py-0.5 rounded mr-2">Exit 3</span>
                                獨立 IPO 上市
                            </h4>
                            <p className="text-xs text-indigo-200">
                                <strong>板塊定位：</strong> 台灣創新板或海外掛牌。<br />
                                <strong>市場亮點：</strong> 成為第一家以「高端娛樂體驗」與「ESG 賽車」雙核心驅動的上市標的，享有極高的本益比 (P/E Ratio) 溢價。
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvestorAnalysis;
