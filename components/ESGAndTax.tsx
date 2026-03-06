import React from 'react';
import { ShieldCheck, Leaf, Factory, AlertTriangle, ArrowRight, Scale, BarChart3, CloudFog } from 'lucide-react';

const ESGAndTax: React.FC = () => {
    return (
        <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
            <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-emerald-900 to-teal-900 text-white flex items-center justify-between">
                <div className="flex items-center">
                    <Leaf className="h-6 w-6 text-emerald-400 mr-3" />
                    <div>
                        <h3 className="text-lg font-bold">ESG 碳戰略：氣候變遷因應法與範疇三防禦</h3>
                        <p className="text-xs text-emerald-200">Motivibes 獲利核心：協助企業降低「範疇三碳排風險」並應對碳費衝擊</p>
                    </div>
                </div>
            </div>

            <div className="p-6">

                {/* STRATEGY 1: SCOPE 3 DEFENSE (The Core Differentiator) */}
                <div className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="p-2 bg-red-100 rounded-lg mr-3">
                            <CloudFog className="w-6 h-6 text-red-700" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-gray-900">痛點分析：贊助 F1 的「碳負債」風險</h4>
                            <p className="text-sm text-gray-500">
                                依據金管會規定，上市櫃公司須揭露<strong>範疇三 (Scope 3)</strong> 碳排。贊助高碳排賽事會惡化企業的 ESG 評級。
                            </p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* F1 Scenario */}
                        <div className="bg-white p-5 rounded-xl border-l-4 border-red-500 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-2 opacity-10">
                                <AlertTriangle className="w-24 h-24 text-red-500" />
                            </div>
                            <h5 className="font-bold text-red-700 mb-2 flex items-center">
                                <span className="bg-red-100 px-2 py-0.5 rounded text-xs mr-2">F1 贊助商</span>
                                碳排增加 (Carbon Liability)
                            </h5>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-start">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 mr-2 flex-shrink-0"></span>
                                    <span><strong>全球物流碳足跡：</strong>F1 全年空運與海運產生的巨大碳排，會依贊助比例算入企業的範疇三 (類別：購買的商品與服務)。</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 mr-2 flex-shrink-0"></span>
                                    <span><strong>碳費成本風險：</strong>隨著台灣徵收碳費，高碳排供應鏈夥伴會被檢討。贊助 F1 與減碳目標背道而馳。</span>
                                </li>
                            </ul>
                        </div>

                        {/* FE Scenario */}
                        <div className="bg-white p-5 rounded-xl border-l-4 border-emerald-500 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-2 opacity-10">
                                <ShieldCheck className="w-24 h-24 text-emerald-500" />
                            </div>
                            <h5 className="font-bold text-emerald-700 mb-2 flex items-center">
                                <span className="bg-emerald-100 px-2 py-0.5 rounded text-xs mr-2">FE 贊助商</span>
                                主動型溢價定價 (Premium Pricing Engine)
                            </h5>
                            <ul className="space-y-3 text-sm text-gray-600">
                                <li className="flex items-start">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 mr-2 flex-shrink-0"></span>
                                    <span><strong>免除範疇三碳排：</strong>FE 是全球唯一從創立即認證「淨零碳排」的賽事。贊助 FE <span className="underline decoration-emerald-500 font-bold">不會增加</span> 企業的範疇三碳排。</span>
                                </li>
                                <li className="flex items-start">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 mr-2 flex-shrink-0"></span>
                                    <span><strong>創造溢價空間：</strong>對於台積電、台達電等一線科技巨頭，ESG 不是成本，而是行銷剛需。我們不賣廣告看板，我們賣的是「沒有碳負債的頂級公關資產」，這讓我們擁有<strong>絕對的定價權 (Pricing Power)</strong>。</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 my-6"></div>

                {/* STRATEGY 2: TAIWAN REGULATION & CARBON FEE */}
                <div>
                    <div className="flex items-center mb-4">
                        <div className="p-2 bg-blue-100 rounded-lg mr-3">
                            <Factory className="w-6 h-6 text-blue-700" />
                        </div>
                        <div>
                            <h4 className="text-lg font-bold text-gray-900">戰略二：碳焦慮解方 (The Carbon Anxiety Solution)</h4>
                            <p className="text-sm text-gray-500">針對將於 2025 年開徵碳費的 500+ 家排碳大戶，提供具備政策誘因的贊助方案。</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Tactic 1 */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <div className="flex items-center mb-2 text-blue-800 font-bold text-sm">
                                <Scale className="w-4 h-4 mr-2" />
                                碳中和活動證書 (PAS 2060)
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed mb-3">
                                我們將購買 <strong>台灣碳權交易所 (TCX)</strong> 之碳權，抵換賽事期間所有排放，並發給贊助商「碳中和參與證書」。
                            </p>
                            <div className="bg-white p-2 rounded border border-gray-100 text-[10px] text-gray-500">
                                <strong>效益：</strong>企業可將此證書用於 ESG 報告書，證明其行銷活動符合碳中和標準。
                            </div>
                        </div>

                        {/* Tactic 2 */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <div className="flex items-center mb-2 text-blue-800 font-bold text-sm">
                                <BarChart3 className="w-4 h-4 mr-2" />
                                DJSI 道瓊永續指數加分
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed mb-3">
                                在 DJSI 評鑑中，「品牌與聲譽管理」及「氣候策略」是關鍵題組。FE 的 <span className="text-emerald-600 font-bold">Girls on Track (性別平權)</span> 與 <span className="text-emerald-600 font-bold">Better Futures (弱勢扶助)</span> 計劃直接對應 S (社會) 指標。
                            </p>
                            <div className="bg-white p-2 rounded border border-gray-100 text-[10px] text-gray-500">
                                <strong>效益：</strong>一筆贊助費，同時滿足 E (環境) 與 S (社會) 兩項 KPI。
                            </div>
                        </div>

                        {/* Tactic 3 */}
                        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                            <div className="flex items-center mb-2 text-blue-800 font-bold text-sm">
                                <ArrowRight className="w-4 h-4 mr-2" />
                                財務槓桿：26-2 條 + 碳預算
                            </div>
                            <p className="text-xs text-gray-600 leading-relaxed mb-3">
                                <strong>這是最後一哩路：</strong> 當企業為了 ESG 決定選擇 FE 後，我們再祭出「運產條例 26-2 條」的 150% 抵稅優惠，作為財務部門放行的臨門一腳。
                            </p>
                            <div className="bg-white p-2 rounded border border-gray-100 text-[10px] text-gray-500">
                                <strong>效益：</strong>將原本單純的費用支出，轉化為具備 1.5 倍節稅效益的 ESG 投資。
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ESGAndTax;