import React, { useState } from 'react';
import { Settings, RefreshCw, Save, Download, Upload, AlertTriangle, ChevronRight, Calculator, Link, Code } from 'lucide-react';
import { useStore } from '../../store';

const ControlPanel: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { taxConfig, globalVars, updateTaxConfig, updateGlobalVars, resetToDefault, isReadOnly } = useStore();

    const handleExport = () => {
        const state = useStore.getState();
        const dataStr = JSON.stringify({
            taxConfig: state.taxConfig,
            globalVars: state.globalVars,
            ticketData: state.ticketData,
            sponsorshipData: state.sponsorshipData
        }, null, 2);

        const blob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `motivibes-dashboard-state-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const importedState = JSON.parse(e.target?.result as string);
                    if (importedState.taxConfig && importedState.globalVars) {
                        useStore.setState(importedState);
                        useStore.getState().recalculateFinancials();
                        alert("✅ State loaded successfully!");
                    } else {
                        alert("❌ Invalid JSON schema.");
                    }
                } catch (error) {
                    alert("❌ Failed to parse JSON.");
                }
            };
            reader.readAsText(file);
        }
    };

    const handleCopyLink = () => {
        const url = new URL(window.location.href);
        url.searchParams.set('view', '1');
        navigator.clipboard.writeText(url.toString());
        alert("✅ Shareable link (Read-Only) copied to clipboard!");
    };

    const handleExportConstants = () => {
        const state = useStore.getState();
        const exportData = {
            INITIAL_DATA: state.financialData,
            INITIAL_TICKET_DATA: state.ticketData,
            INITIAL_SPONSORSHIP_DATA: state.sponsorshipData
        };
        const dataStr = `// Copy and paste this into constants.ts\n\n` +
            `export const INITIAL_DATA = ${JSON.stringify(exportData.INITIAL_DATA, null, 2)};\n\n` +
            `export const INITIAL_TICKET_DATA = ${JSON.stringify(exportData.INITIAL_TICKET_DATA, null, 2)};\n\n` +
            `export const INITIAL_SPONSORSHIP_DATA = ${JSON.stringify(exportData.INITIAL_SPONSORSHIP_DATA, null, 2)};`;

        navigator.clipboard.writeText(dataStr);
        alert("✅ Constants code copied! You can paste this into constants.ts to make these numbers permanent.");
    };

    // Warning thresholds for demonstration
    const showWarning = globalVars.exchangeRateEurTwd > 40 || globalVars.exchangeRateEurTwd < 30 || taxConfig.citRate < 0.1;

    return (
        <>
            {/* Toggle Button */}
            {!isReadOnly && (
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="fixed right-0 bottom-24 bg-slate-900 text-white p-3 rounded-l-2xl shadow-2xl z-50 hover:bg-slate-800 transition-colors border max-w-16 border-slate-700 flex flex-col items-center justify-center gap-2 group"
                    title="全局控制台設定"
                >
                    <Settings size={24} className="group-hover:rotate-90 transition-transform duration-500" />
                </button>
            )}

            {/* Read-only Badge */}
            {isReadOnly && (
                <div className="fixed top-4 right-4 bg-slate-900/80 backdrop-blur-md text-slate-400 px-4 py-2 rounded-full border border-slate-700 text-xs font-bold z-[70] flex items-center gap-2 shadow-xl">
                    <span className="w-2 h-2 rounded-full bg-slate-500"></span>
                    唯讀模式 (Read-Only)
                </div>
            )}

            {/* Slide-out Panel */}
            <div className={`fixed top-0 right-0 h-full w-80 sm:w-96 bg-slate-900/95 backdrop-blur-xl border-l border-slate-700 shadow-[0_0_40px_rgba(0,0,0,0.5)] z-[60] text-slate-200 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                <div className="flex flex-col h-full h-screen overflow-y-auto overflow-x-hidden">
                    {/* Header */}
                    <div className="sticky top-0 bg-slate-900/95 backdrop-blur-xl p-6 border-b border-slate-700 flex justify-between items-center z-10">
                        <div className="flex items-center gap-3">
                            <Calculator className="text-emerald-400" size={24} />
                            <h2 className="text-lg font-bold text-white">全局控制台 (Parameters)</h2>
                        </div>
                        <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors">
                            <ChevronRight size={24} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6 space-y-8 flex-1">

                        {/* Warning Alert */}
                        {showWarning && (
                            <div className="bg-rose-500/10 border border-rose-500/50 rounded-xl p-4 flex gap-3 text-rose-400 shadow-[0_0_15px_rgba(244,63,94,0.1)]">
                                <AlertTriangle className="shrink-0" size={20} />
                                <div className="text-sm shadow-text">
                                    <strong className="block text-rose-300 mb-1">極端變數警告</strong>
                                    輸入的參數已偏離常規範圍 (如匯率過高或稅率不合理)，可能會引發不合理的財務預估。
                                </div>
                            </div>
                        )}

                        {/* Macro Economic Variables */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold tracking-widest text-slate-400 uppercase border-b border-slate-700 pb-2">Macro Variables (總體經濟)</h3>

                            <div className="space-y-3">
                                <label className="flex flex-col gap-2">
                                    <div className="flex justify-between text-sm">
                                        <span className={globalVars.exchangeRateEurTwd > 38 ? "text-rose-400" : "text-slate-300"}>歐元匯率 (EUR to TWD)</span>
                                        <span className="font-mono text-emerald-400 font-bold">{globalVars.exchangeRateEurTwd.toFixed(2)}</span>
                                    </div>
                                    <input
                                        type="range" min="30" max="42" step="0.5"
                                        value={globalVars.exchangeRateEurTwd}
                                        onChange={(e) => updateGlobalVars({ exchangeRateEurTwd: parseFloat(e.target.value) })}
                                        className="w-full accent-emerald-500 cursor-pointer"
                                    />
                                </label>

                                <label className="flex flex-col gap-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-300">總行銷通膨率 (Inflation)</span>
                                        <span className="font-mono text-cyan-400 font-bold">{(globalVars.marketingInflation * 100).toFixed(0)}%</span>
                                    </div>
                                    <input
                                        type="range" min="0" max="0.1" step="0.01"
                                        value={globalVars.marketingInflation}
                                        onChange={(e) => updateGlobalVars({ marketingInflation: parseFloat(e.target.value) })}
                                        className="w-full accent-cyan-500 cursor-pointer"
                                    />
                                </label>
                            </div>
                        </div>

                        {/* Tax Engine */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold tracking-widest text-slate-400 uppercase border-b border-slate-700 pb-2">Tax Engine (稅務引擎)</h3>

                            <div className="space-y-3">
                                <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-colors">
                                    <span className="text-sm text-slate-300">營利事業所得稅 (CIT)</span>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number" step="0.01" min="0" max="0.5"
                                            value={taxConfig.citRate}
                                            onChange={(e) => updateTaxConfig({ citRate: parseFloat(e.target.value) })}
                                            className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-right w-20 text-emerald-400 font-mono focus:outline-none focus:border-emerald-500 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-colors">
                                    <span className="text-sm text-slate-300">海外藝人扣繳率 (WHT)</span>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number" step="0.01" min="0" max="0.5"
                                            value={taxConfig.whtRate}
                                            onChange={(e) => updateTaxConfig({ whtRate: parseFloat(e.target.value) })}
                                            className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-right w-20 text-emerald-400 font-mono focus:outline-none focus:border-emerald-500 transition-colors"
                                        />
                                    </div>
                                </div>

                                <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-colors">
                                    <span className="text-sm text-slate-300 truncate mr-2" title="運產條例26-2抵減率">運產條例(抵減)</span>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="number" step="0.1" min="1" max="2"
                                            value={taxConfig.taxDeduction}
                                            onChange={(e) => updateTaxConfig({ taxDeduction: parseFloat(e.target.value) })}
                                            className="bg-slate-900 border border-slate-600 rounded px-2 py-1 text-right w-20 text-cyan-400 font-mono focus:outline-none focus:border-cyan-500 transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Operations & Contracts */}
                        <div className="space-y-4">
                            <h3 className="text-sm font-bold tracking-widest text-slate-400 uppercase border-b border-slate-700 pb-2">Ops & Contracts (營運合約)</h3>

                            <div className="space-y-3">
                                <label className="flex flex-col gap-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-slate-300">大巨蛋票房抽成 (Dome Royalty)</span>
                                        <span className="font-mono text-rose-400 font-bold">{(globalVars.domeBoxOfficeCut * 100).toFixed(1)}%</span>
                                    </div>
                                    <input
                                        type="range" min="0" max="0.2" step="0.01"
                                        value={globalVars.domeBoxOfficeCut}
                                        onChange={(e) => updateGlobalVars({ domeBoxOfficeCut: parseFloat(e.target.value) })}
                                        className="w-full accent-rose-500 cursor-pointer"
                                    />
                                </label>
                            </div>
                        </div>

                        {!isReadOnly && (
                            <div className="space-y-4 pt-4 border-t border-slate-700">
                                <h3 className="text-sm font-bold tracking-widest text-slate-400 uppercase pb-2">Sharing & Persistence</h3>
                                <div className="grid grid-cols-1 gap-3">
                                    <button
                                        onClick={handleCopyLink}
                                        className="flex items-center justify-center gap-2 py-3 px-4 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-sm font-bold transition-colors"
                                    >
                                        <Link size={16} /> 複製分享連結 (Read-Only)
                                    </button>
                                    <button
                                        onClick={handleExportConstants}
                                        className="flex items-center justify-center gap-2 py-3 px-4 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-lg text-sm font-bold transition-colors"
                                    >
                                        <Code size={16} /> 複製永久化程式碼 (Export)
                                    </button>
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Footer Actions */}
                    <div className="sticky bottom-0 bg-slate-900/95 backdrop-blur-xl p-6 border-t border-slate-700 shrink-0">
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={handleExport}
                                className="flex items-center justify-center gap-2 py-2 px-4 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors border border-slate-600"
                            >
                                <Download size={16} /> 下載 (Export)
                            </button>

                            <label className="flex items-center justify-center gap-2 py-2 px-4 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors border border-slate-600 cursor-pointer">
                                <Upload size={16} /> 匯入 (Import)
                                <input type="file" accept=".json" className="hidden" onChange={handleImport} />
                            </label>

                            <button
                                onClick={() => {
                                    if (confirm("確定要重設所有參數到初始預設值嗎？")) {
                                        resetToDefault();
                                    }
                                }}
                                className="col-span-2 flex items-center justify-center gap-2 py-3 px-4 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 rounded-lg text-sm font-bold transition-colors"
                            >
                                <RefreshCw size={16} /> 重置所有預設值 (Reset All)
                            </button>
                        </div>
                    </div>

                </div>
            </div>

        </>
    );
};

export default ControlPanel;
