
import React from 'react';
import { CheckCircle2, Leaf, Users, Gauge, ArrowRight, TrendingUp, Handshake, Repeat, ShieldCheck, Truck, Wine, Landmark, Globe2, BarChart3, Lock, Zap, Plane } from 'lucide-react';
import { useStore } from '../store';
import { formatCompactNumber } from '../utils/formatters';

const StrategicMasterplan: React.FC = () => {
    const f1Challenges = [
        {
            id: 1,
            title: '比賽可預測性 (Predictability)',
            f1_issue: 'F1 冠軍壟斷，缺乏懸念導致非硬核觀眾流失。',
            fe_solution: 'FE 統一底盤 + 攻擊模式，超車次數是 F1 的 5 倍。',
            strategy: '娛樂化包裝 (Gamification)',
            icon: <Gauge className="w-5 h-5 text-red-500" />
        },
        {
            id: 2,
            title: '碳排與範疇三 (Scope 3 Risk)',
            f1_issue: 'F1 高碳排特性會增加贊助商的「範疇三」碳負債，不利碳費計算。',
            fe_solution: 'FE 是「淨零碳排」賽事，是企業應對碳焦慮的避風港。',
            strategy: 'ESG 範疇三防禦 (Scope 3 Defense)',
            icon: <Leaf className="w-5 h-5 text-green-500" />
        },
        {
            id: 3,
            title: '菁英主義門檻 (Elitism)',
            f1_issue: 'F1 票價昂貴，與 Z 世代價值觀脫節。',
            fe_solution: 'FE 定位為大眾街道派對，強調親民與平權。',
            strategy: '普惠定價 (Mass Adoption)',
            icon: <Users className="w-5 h-5 text-blue-500" />
        },
    ];

    const { globalVars } = useStore();
    const rate = globalVars.exchangeRateEurTwd;

    // Dynamic TWD conversion helper
    const eurToTwd = (eur: number) => formatCompactNumber(eur * rate);

    return (
        <div className="space-y-8">
            {/* HEADER */}
            <div className="bg-slate-900 shadow-xl rounded-2xl overflow-hidden border border-slate-700/50 mt-8">
                <div className="px-6 py-5 border-b border-slate-700/50 bg-slate-800 flex items-center justify-between">
                    <div className="flex items-center">
                        <Gauge className="h-6 w-6 text-emerald-400 mr-3" />
                        <div>
                            <h3 className="text-lg font-bold text-white tracking-tight">戰略總圖：競品分析與授權金階梯 (Strategic Masterplan)</h3>
                            <p className="text-xs text-slate-400">從 F1 的市場痛點導出 Motivibes 的獲利模式與談判優勢</p>
                        </div>
                    </div>
                </div>

                {/* SECTION 1: LICENSING FEE TIERS (New Section - Answering the "Cheap" Question) */}
                <div className="p-6 bg-slate-900/50 border-b border-slate-700/50">
                    <h4 className="text-sm font-bold text-slate-200 mb-6 flex items-center tracking-tight">
                        <Globe2 className="w-5 h-5 mr-2 text-cyan-400" />
                        全球授權金階梯分析 (Global Licensing Fee Tiers)
                        <span className="ml-2 bg-cyan-900/40 text-cyan-300 border border-cyan-500/30 px-2 py-0.5 rounded-full text-[10px] font-bold">
                            Why is our fee lower?
                        </span>
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative items-stretch">
                        {/* Tier 1: Government */}
                        <div className="bg-slate-800/50 p-5 rounded-xl border-t-4 border-slate-500 shadow-sm opacity-60 flex flex-col">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h5 className="font-bold text-slate-300">Tier 1: 政府買單型</h5>
                                    <p className="text-xs text-slate-500">Saudi, Tokyo, London</p>
                                </div>
                                <Landmark className="w-5 h-5 text-slate-500" />
                            </div>
                            <div className="text-2xl font-bold text-slate-200 mb-1 font-mono tracking-tight">€12M - €15M</div>
                            <div className="text-xs text-slate-500 mb-4 font-mono">(約 {eurToTwd(12000000)} - {eurToTwd(15000000)} TWD)</div>
                            <ul className="space-y-2 flex-1">
                                <li className="flex items-center text-xs text-slate-400">
                                    <CheckCircle2 className="w-3 h-3 mr-2 text-slate-500" /> 政府全額資助，不計盈虧
                                </li>
                                <li className="flex items-center text-xs text-slate-400">
                                    <CheckCircle2 className="w-3 h-3 mr-2 text-slate-500" /> 城市街道賽，FE 建置成本高
                                </li>
                            </ul>
                        </div>

                        {/* Tier 2: Hybrid */}
                        <div className="bg-slate-800/50 p-5 rounded-xl border-t-4 border-cyan-500/50 shadow-sm opacity-80 flex flex-col">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h5 className="font-bold text-slate-300">Tier 2: 混合型</h5>
                                    <p className="text-xs text-slate-500">Berlin, Mexico City</p>
                                </div>
                                <Users className="w-5 h-5 text-cyan-500/70" />
                            </div>
                            <div className="text-2xl font-bold text-slate-200 mb-1 font-mono tracking-tight">€6M - €8M</div>
                            <div className="text-xs text-slate-500 mb-4 font-mono">(約 {eurToTwd(6000000)} - {eurToTwd(8000000)} TWD)</div>
                            <ul className="space-y-2 flex-1">
                                <li className="flex items-center text-xs text-slate-400">
                                    <CheckCircle2 className="w-3 h-3 mr-2 text-cyan-500/70" /> 機場/公園賽道，建置成本中等
                                </li>
                                <li className="flex items-center text-xs text-slate-400">
                                    <CheckCircle2 className="w-3 h-3 mr-2 text-cyan-500/70" /> 政府補助 + 門票收入
                                </li>
                            </ul>
                        </div>

                        {/* Tier 3: Motivibes (The Target) */}
                        <div className="bg-slate-800 p-5 rounded-xl border-t-4 border-emerald-500 shadow-xl ring-2 ring-emerald-500/20 transform scale-105 z-10 relative overflow-hidden flex flex-col">
                            <div className="absolute top-0 right-0 bg-emerald-500 text-slate-900 text-[10px] font-bold px-3 py-1 rounded-bl-lg tracking-wider">
                                OUR TARGET
                            </div>
                            <div className="flex justify-between items-start mb-3 mt-2">
                                <div>
                                    <h5 className="font-bold text-white text-base">Tier 3: 商業推廣型</h5>
                                    <p className="text-xs text-emerald-400/80">Taiwan (Motivibes), Portland</p>
                                </div>
                                <TrendingUp className="w-6 h-6 text-emerald-400" />
                            </div>
                            <div className="text-3xl font-bold text-emerald-400 mb-1 font-mono tracking-tight">€{(globalVars.feLicenseTarget / 1000000).toFixed(1)}M - €{((globalVars.feLicenseTarget * 1.125) / 1000000).toFixed(1)}M</div>
                            <div className="text-xs text-slate-400 mb-4 font-mono">(約 {eurToTwd(globalVars.feLicenseTarget)} - {eurToTwd(globalVars.feLicenseTarget * 1.125)} TWD)</div>

                            <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-700/50 mb-3">
                                <div className="text-xs font-bold text-emerald-300 mb-2">低價理由 (Reasoning):</div>
                                <ul className="space-y-3">
                                    <li className="flex items-start text-xs text-slate-300 leading-relaxed">
                                        <Zap className="w-3 h-3 mr-2 text-emerald-500 mt-0.5 flex-shrink-0" />
                                        <span><strong className="text-emerald-200">永久賽道優勢：</strong>麗寶賽道設施現成，FE 省下鉅額鋪路與圍欄成本 (CAPEX Savings)。</span>
                                    </li>
                                    <li className="flex items-start text-xs text-slate-300 leading-relaxed">
                                        <Lock className="w-3 h-3 mr-2 text-emerald-500 mt-0.5 flex-shrink-0" />
                                        <span><strong className="text-emerald-200">自負盈虧風險：</strong>我們是私人公司，FE 願意用低底薪換取台灣科技產業的贊助分潤。</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* SECTION 2: THE MARKET GAP (F1 Analysis) */}
                <div className="p-6 bg-slate-900 border-b border-slate-700/50">
                    <h4 className="text-sm font-bold text-slate-200 mb-4 flex items-center tracking-tight">
                        <span className="w-6 h-6 rounded-full bg-rose-900/30 text-rose-400 border border-rose-500/30 flex items-center justify-center mr-3 text-xs font-bold">2</span>
                        市場缺口：F1 的結構性弱點 (The Gap)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                        {f1Challenges.map((item) => (
                            <div key={item.id} className="bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 shadow-sm relative overflow-hidden group hover:border-slate-600 transition-colors flex flex-col">
                                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-slate-700/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                <div className="flex items-center mb-3">
                                    <div className="bg-slate-900 p-2 rounded-lg border border-slate-700">
                                        {item.icon}
                                    </div>
                                    <h5 className="font-bold text-slate-200 text-sm ml-3">{item.title}</h5>
                                </div>
                                <div className="text-xs text-slate-400 mb-4 leading-relaxed min-h-[40px] flex-1">
                                    <span className="text-rose-400 font-bold mr-1">痛點:</span>{item.f1_issue}
                                </div>
                                <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-700/50">
                                    <div className="text-xs text-emerald-400 font-bold flex items-center">
                                        <CheckCircle2 className="w-4 h-4 mr-2" />
                                        {item.strategy}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CONNECTOR */}
                <div className="relative h-12 bg-slate-900 flex items-center justify-center">
                    <div className="absolute inset-x-0 top-1/2 h-px bg-slate-800"></div>
                    <div className="relative bg-slate-900 px-5 py-1.5 rounded-full border border-slate-700 text-xs font-bold text-slate-400 flex items-center shadow-lg tracking-widest uppercase">
                        Motivibes Optimization Strategy
                        <ArrowRight className="w-4 h-4 ml-2 text-cyan-500" />
                    </div>
                </div>

                {/* SECTION 3: BUSINESS PIVOTS (The Solution) */}
                <div className="p-6 bg-slate-900 border-b border-slate-700/50">
                    <h4 className="text-sm font-bold text-slate-200 mb-6 flex items-center tracking-tight">
                        <span className="w-6 h-6 rounded-full bg-cyan-900/30 text-cyan-400 border border-cyan-500/30 flex items-center justify-center mr-3 text-xs font-bold">3</span>
                        營運解方：針對痛點的商業轉型 (The Pivot)
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
                        {/* Pivot 1: License */}
                        <div className="group relative bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 hover:border-cyan-500/50 hover:bg-slate-800 transition-all shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <h5 className="font-bold text-slate-200 text-sm">授權金 Smart Deal</h5>
                                <div className="bg-slate-900 p-2 rounded-lg"><Handshake className="w-4 h-4 text-cyan-400" /></div>
                            </div>
                            <p className="text-xs text-slate-400 mb-4 min-h-[32px] leading-relaxed">
                                <span className="text-rose-400 font-bold">風險:</span> 原價 10M EUR 會導致贊助無法覆蓋成本。
                            </p>
                            <div className="border-t border-slate-700/50 pt-3">
                                <p className="text-xs font-bold text-cyan-300 mb-1">營收分潤制 (3.2M Entry)</p>
                                <p className="text-[10px] text-slate-500 leading-relaxed">首年談判至 320萬歐元 (1.12億)，確保「贊助 &gt; 權利金」之黃金比例。</p>
                            </div>
                        </div>

                        {/* Pivot 2: Seasonality */}
                        <div className="group relative bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 hover:border-emerald-500/50 hover:bg-slate-800 transition-all shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <h5 className="font-bold text-slate-200 text-sm">淡旺季平衡</h5>
                                <div className="bg-slate-900 p-2 rounded-lg"><TrendingUp className="w-4 h-4 text-emerald-400" /></div>
                            </div>
                            <p className="text-xs text-slate-400 mb-4 min-h-[32px] leading-relaxed">
                                <span className="text-rose-400 font-bold">風險:</span> 營收集中在賽事週，平時閒置。
                            </p>
                            <div className="border-t border-slate-700/50 pt-3">
                                <p className="text-xs font-bold text-emerald-300 mb-1">B2B 全年營運</p>
                                <p className="text-[10px] text-slate-500 leading-relaxed">轉型企業 Team Building 與模擬器聯賽，創造週一至週五的 Recurring Revenue。</p>
                            </div>
                        </div>

                        {/* Pivot 3: LTV */}
                        <div className="group relative bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 hover:border-purple-500/50 hover:bg-slate-800 transition-all shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <h5 className="font-bold text-slate-200 text-sm">客戶留存 (LTV)</h5>
                                <div className="bg-slate-900 p-2 rounded-lg"><Repeat className="w-4 h-4 text-purple-400" /></div>
                            </div>
                            <p className="text-xs text-slate-400 mb-4 min-h-[32px] leading-relaxed">
                                <span className="text-rose-400 font-bold">風險:</span> 活動結束即斷聯，無法延續價值。
                            </p>
                            <div className="border-t border-slate-700/50 pt-3">
                                <p className="text-xs font-bold text-purple-300 mb-1">Club Motivibes</p>
                                <p className="text-[10px] text-slate-500 leading-relaxed">發行年度訂閱制會員卡，提供全年活動優先權，建立穩定 ARR。</p>
                            </div>
                        </div>

                        {/* Pivot 4: ESG Premium */}
                        <div className="group relative bg-slate-800/50 p-5 rounded-xl border border-slate-700/50 hover:border-yellow-500/50 hover:bg-slate-800 transition-all shadow-sm">
                            <div className="flex items-center justify-between mb-3">
                                <h5 className="font-bold text-slate-200 text-sm">碳焦慮解方</h5>
                                <div className="bg-slate-900 p-2 rounded-lg"><ShieldCheck className="w-4 h-4 text-yellow-400" /></div>
                            </div>
                            <p className="text-xs text-slate-400 mb-4 min-h-[32px] leading-relaxed">
                                <span className="text-rose-400 font-bold">風險:</span> 碳費開徵，企業縮減行銷預算。
                            </p>
                            <div className="border-t border-slate-700/50 pt-3">
                                <p className="text-xs font-bold text-yellow-300 mb-1">Scope 3 防禦</p>
                                <p className="text-[10px] text-slate-500 leading-relaxed">贊助 FE 不會增加範疇三碳排，是企業應對碳費與供應鏈稽核的最佳 ESG 投資。</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* SECTION 4: THE PLAYBOOK */}
                <div className="bg-slate-800 p-6 text-white pt-8">
                    <h4 className="text-sm font-bold text-emerald-400 mb-6 flex items-center tracking-tight">
                        <span className="w-6 h-6 rounded-full bg-emerald-900/40 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mr-3 text-xs font-bold">4</span>
                        贏家法則：賽事產業潛規則 (Insider Playbook)
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                        {/* Rule 1: Airport Rule */}
                        <div className="space-y-3">
                            <div className="flex items-center text-cyan-300">
                                <div className="bg-slate-900 p-1.5 rounded mr-2"><Plane className="w-4 h-4" /></div>
                                <h4 className="font-bold text-sm tracking-tight">法則 1: 機場為界<br /><span className="text-xs font-normal opacity-80">(Airport Rule)</span></h4>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed pl-3 border-l-2 border-slate-700">
                                <strong className="text-slate-200">「授權費包國際物流」。</strong>談判底線是 320萬歐元必須包含 CIF 條款。賽車與器材的國際空運與人員機票由 FE 買單，我們只負責落地後的內陸段。
                            </p>
                        </div>

                        {/* Rule 2: VIK */}
                        <div className="space-y-3">
                            <div className="flex items-center text-yellow-300">
                                <div className="bg-slate-900 p-1.5 rounded mr-2"><Truck className="w-4 h-4" /></div>
                                <h4 className="font-bold text-sm tracking-tight">法則 2: VIK<br /><span className="text-xs font-normal opacity-80">(以物易物)</span></h4>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed pl-3 border-l-2 border-slate-700">
                                <strong className="text-slate-200">「能不付現，就不付現」。</strong>車手住宿用飯店贊助換；接駁用車廠贊助換。目標是讓 COGS 下降 15-20%。
                            </p>
                        </div>

                        {/* Rule 3: Hospitality */}
                        <div className="space-y-3">
                            <div className="flex items-center text-purple-300">
                                <div className="bg-slate-900 p-1.5 rounded mr-2"><Wine className="w-4 h-4" /></div>
                                <h4 className="font-bold text-sm tracking-tight">法則 3: 住宿混合制<br /><span className="text-xs font-normal opacity-80">(Hybrid Hotel)</span></h4>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed pl-3 border-l-2 border-slate-700">
                                <strong className="text-slate-200">「車手免費，技師自費」。</strong>我們只招待 Tier 1 (車手/高層)；300多位技師的住宿費由車隊自付，我們僅協助談判官方優惠價。
                            </p>
                        </div>

                        {/* Rule 4: Destination Marketing */}
                        <div className="space-y-3">
                            <div className="flex items-center text-emerald-300">
                                <div className="bg-slate-900 p-1.5 rounded mr-2"><Landmark className="w-4 h-4" /></div>
                                <h4 className="font-bold text-sm tracking-tight">法則 4: 城市行銷<br /><span className="text-xs font-normal opacity-80">(City Promo)</span></h4>
                            </div>
                            <p className="text-xs text-slate-400 leading-relaxed pl-3 border-l-2 border-slate-700">
                                <strong className="text-slate-200">「政府買的是國際廣告」。</strong>不乞求補助，而是販售城市行銷服務。FE 的全球轉播是觀光局願意買單的主因。
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StrategicMasterplan;
