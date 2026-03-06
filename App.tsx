import React, { useEffect } from 'react';
import Header from './components/Header';
import SummaryCards from './components/SummaryCards';
import FinancialCharts from './components/FinancialCharts';
import FinancialTable from './components/FinancialTable';
import CashFlowStatement from './components/CashFlowStatement';
import TicketPricingTable from './components/TicketPricingTable';
import SponsorshipBreakdown from './components/SponsorshipBreakdown';
import BenchmarkSection from './components/BenchmarkSection';
import InvestorAnalysis from './components/InvestorAnalysis';
import ESGAndTax from './components/ESGAndTax';
import GovernmentGrants from './components/GovernmentGrants';
import OrgStructure from './components/OrgStructure';
import ConcertDetailTable from './components/ConcertDetailTable';
import RaceDetailTable from './components/RaceDetailTable';
import ExecutionGantt from './components/ExecutionGantt';
import StrategicMasterplan from './components/StrategicMasterplan';
import AdminExpensesBreakdown from './components/AdminExpensesBreakdown';
import SensitivityAnalysis from './components/SensitivityAnalysis';
import NavigationDock from './components/NavigationDock';
import PitchDeckSlides from './components/PitchDeckSlides';
import ControlPanel from './components/ui/ControlPanel';
import { useStore } from './store';

const App: React.FC = () => {
    const {
        financialData,
        ticketData,
        sponsorshipData,
        recalculateFinancials,
        updateTicketPrice,
        updateSponsorshipPrice,
        updateTaxConfig,
        globalVars,
        setIsReadOnly
    } = useStore();

    // Handle URL parameters for read-only mode
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const isReadMode = params.get('view') === '1' || params.get('readonly') === '1';
        setIsReadOnly(isReadMode);
    }, [setIsReadOnly]);

    // Recalculate financial outcomes whenever critical vars or tables change
    useEffect(() => {
        recalculateFinancials();
    }, [ticketData, sponsorshipData, globalVars, recalculateFinancials]);

    const handleFinancialUpdate = () => {
        // Financial table now reflects Zustand view. Direct edit via table cell inputs will be implemented later via actions.
        recalculateFinancials();
    };

    const handleTicketUpdate = (updatedTicketData: any) => {
        // Currently components manage inner state before calling this. We will hook controls properly as we build out ControlPanel.
        // For now, this serves merely for compatibility with child components that expect a function.
    };

    const handleSponsorshipUpdate = (updatedSponsorshipData: any) => {
        // Same as above
    }

    // --- STYLING HELPERS ---
    const SectionHeader = ({ number, title, subtitle }: { number: string, title: string, subtitle?: string }) => (
        <div className="flex items-start mb-6 border-b-2 border-slate-700/50 pb-4 pdf-header-group">
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold text-lg shadow-md mr-4">
                {number}
            </div>
            <div>
                <h3 className="text-xl font-bold text-slate-200 tracking-tight">{title}</h3>
                {subtitle && <p className="text-sm text-slate-400 mt-1">{subtitle}</p>}
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-950 pb-24 font-sans selection:bg-emerald-500/30 selection:text-emerald-200 flex flex-col text-slate-300">
            <Header />
            <NavigationDock />
            <ControlPanel />

            {/* HERO / INTRO SECTION */}
            <div className="bg-slate-900 border-b border-slate-700/50 pdf-avoid-break mt-16 md:mt-0 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative overflow-hidden">
                    {/* Abstract Background Pattern */}
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-emerald-500/5 to-transparent skew-x-12 translate-x-20 pointer-events-none"></div>
                    <div className="absolute -left-20 top-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="relative z-10">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                            <div>
                                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-2">
                                    財務預測儀表板 <span className="text-emerald-400 font-mono">Ver 5.2</span>
                                </h2>
                                <p className="text-slate-400 text-lg max-w-2xl">
                                    Formula E 台灣站營運模型：大巨蛋發布會 + 麗寶賽事雙引擎架構
                                </p>
                            </div>
                            <div className="mt-4 md:mt-0 flex space-x-2">
                                <span className="bg-rose-500/10 text-rose-400 text-xs px-3 py-1 rounded-full font-bold border border-rose-500/20 flex items-center shadow-lg">
                                    <span className="w-2 h-2 bg-rose-500 rounded-full mr-2 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.6)]"></span>
                                    路演模式 (Pitch Mode)
                                </span>
                            </div>
                        </div>

                        <div className="mt-4 text-slate-300 bg-slate-800/80 p-5 rounded-xl border border-slate-700 shadow-sm flex flex-col sm:flex-row gap-4 items-start sm:items-center backdrop-blur-sm">
                            <div className="flex-1 text-sm">
                                <strong className="text-emerald-400 block mb-2 flex items-center">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-2"></span>
                                    核心投資論點 (Investment Thesis)：
                                </strong>
                                <p className="text-xs text-slate-400 leading-relaxed pl-3.5 border-l border-slate-700">
                                    台灣擁有頂級消費力卻缺乏國際 IP。MotiVibes 透過「Wonder Charge」雙引擎模式（韓流演唱會 + 城市賽車），填補市場缺口並實現利潤最大化。
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-row relative h-full">
                {/* Main Content Area */}
                <main className="w-full mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-20 transition-all duration-300">

                    {/* SECTION 1: PITCH DECK & VISION */}
                    <section id="section-vision" className="scroll-mt-24">
                        <SectionHeader
                            number="1"
                            title="【起】市場痛點與投資亮點 (Investment Thesis & Market Gap)"
                            subtitle="Why Taiwan? 台灣高端育樂市場的結構性失衡與 MotiVibes 解決方案"
                        />
                        <div className="space-y-10">
                            <PitchDeckSlides />
                        </div>
                    </section>

                    {/* SECTION 2: WHY TAIWAN & STRATEGY */}
                    <section id="section-why-taiwan" className="scroll-mt-24">
                        <div className="pdf-page-break"></div>
                        <SectionHeader
                            number="2"
                            title="【承】商業模式與護城河 (Business Model & Moat)"
                            subtitle="雙引擎協同效應、全球對標驗證與去風險化 (De-risking) 策略"
                        />
                        <div className="space-y-10">
                            <div className="pdf-avoid-break"><BenchmarkSection /></div>
                            <div className="pdf-avoid-break"><StrategicMasterplan /></div>
                        </div>
                    </section>

                    {/* SECTION 3: ROADMAP */}
                    <section id="section-roadmap" className="scroll-mt-24">
                        <div className="pdf-page-break"></div>
                        <SectionHeader
                            number="3"
                            title="【轉】執行路徑與財務驗證 (Execution & Financials)"
                            subtitle="2026-2028 關鍵里程碑 (Milestones) 與甘特圖"
                        />
                        <div className="space-y-10">
                            <div className="pdf-avoid-break"><ExecutionGantt /></div>
                        </div>
                    </section>

                    {/* SECTION 4: UNIT ECONOMICS (The Details) */}
                    <section id="section-unit-economics" className="scroll-mt-24">
                        <div className="pdf-page-break"></div>
                        <SectionHeader
                            number="4"
                            title="【析】單位經濟學 (Unit Economics)"
                            subtitle="單一活動 P&L 拆解：固定成本與變動成本"
                        />
                        <div className="flex flex-col gap-10">
                            <div className="pdf-avoid-break"><ConcertDetailTable /></div>
                            <div className="pdf-avoid-break"><RaceDetailTable /></div>
                        </div>
                    </section>

                    {/* SECTION 5: REVENUE STRATEGY */}
                    <section id="section-revenue" className="scroll-mt-24">
                        <div className="pdf-page-break"></div>
                        <SectionHeader
                            number="5"
                            title="【攻】營收引擎與護城河 (Revenue Engines & Defense)"
                            subtitle="B2C 票務、B2B 贊助、政府補助與 ESG 碳中和策略"
                        />

                        <div className="space-y-12">
                            {/* Driver A: Tickets */}
                            <div className="pdf-avoid-break">
                                <div className="flex items-center justify-between mb-4 pl-2 border-l-4 border-purple-500">
                                    <h4 className="text-xl font-bold text-gray-800">5.1 票務定價策略</h4>
                                </div>
                                <TicketPricingTable ticketData={ticketData} onUpdate={handleTicketUpdate} />
                            </div>

                            {/* Driver B: Sponsorship */}
                            <div className="pdf-avoid-break">
                                <div className="flex items-center justify-between mb-4 pl-2 border-l-4 border-yellow-500">
                                    <h4 className="text-xl font-bold text-gray-800">5.2 贊助結構拆解</h4>
                                </div>
                                <SponsorshipBreakdown sponsorshipData={sponsorshipData} onUpdate={handleSponsorshipUpdate} />
                            </div>

                            {/* Driver C: Grants & ESG */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="pdf-avoid-break"><GovernmentGrants /></div>
                                <div className="pdf-avoid-break"><ESGAndTax /></div>
                            </div>
                        </div>
                    </section>

                    {/* SECTION 6: OPERATIONS */}
                    <section id="section-ops" className="scroll-mt-24">
                        <div className="pdf-page-break"></div>
                        <SectionHeader
                            number="6"
                            title="【守】組織與營運成本 (Operations & OPEX)"
                            subtitle="菁英團隊編制與行政費用結構 (Overhead Structure)"
                        />
                        <div className="flex flex-col gap-8">
                            <div className="pdf-avoid-break"><OrgStructure /></div>
                            <div className="pdf-avoid-break"><AdminExpensesBreakdown /></div>
                        </div>
                    </section>

                    {/* SECTION 7: FINANCIAL STATEMENTS */}
                    <section id="section-financials" className="scroll-mt-24">
                        <div className="pdf-page-break"></div>
                        <SectionHeader
                            number="7"
                            title="【轉】五年財測與損益預測 (5-Year Financial Projection)"
                            subtitle="2026-2030 完整 P&L、利潤率成長趨勢與敏感度分析"
                        />

                        <div className="space-y-8">
                            <div className="pdf-avoid-break"><SummaryCards data={financialData} /></div>
                            <div className="pdf-avoid-break"><FinancialCharts data={financialData} /></div>
                            <div className="pdf-avoid-break"><SensitivityAnalysis /></div>
                            <div className="pdf-avoid-break"><FinancialTable data={financialData} onUpdate={handleFinancialUpdate} /></div>
                        </div>
                    </section>

                    {/* SECTION 8: FUNDRAISING & CASH FLOW */}
                    <section id="section-fundraising" className="scroll-mt-24">
                        <div className="pdf-page-break"></div>
                        <SectionHeader
                            number="8"
                            title="【合】募資計畫與出場回報 (The Ask & Return)"
                            subtitle="資金用途分配 (Use of Funds)、股權釋出與現金流壓力測試"
                        />
                        <div className="space-y-10">
                            <div className="pdf-avoid-break"><InvestorAnalysis /></div>
                            <div className="pdf-avoid-break"><CashFlowStatement data={financialData} /></div>
                        </div>
                    </section>

                    <footer className="text-center text-slate-500 text-sm mt-24 pb-12 border-t border-slate-800 pt-8">
                        <p className="font-bold text-slate-400 mb-1">Motivibes Taiwan Operations</p>
                        <p>&copy; {new Date().getFullYear()} Confidential Financial Projections. For Internal Review Only.</p>
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default App;
