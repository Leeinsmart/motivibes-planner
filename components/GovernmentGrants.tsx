
import React from 'react';
import { Landmark, Calendar, AlertCircle, CheckCircle2, FileText, Split, Coins, Lightbulb } from 'lucide-react';

const GovernmentGrants: React.FC = () => {
  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
      <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-slate-800 to-slate-900 text-white flex items-center justify-between">
        <div className="flex items-center">
          <Landmark className="h-6 w-6 text-yellow-400 mr-3" />
          <div>
            <h3 className="text-lg font-bold">政府補助申請戰略 (Government Grants Roadmap)</h3>
            <p className="text-xs text-slate-300">依據提供的 PDF 政策文件整理之申請順序與衝突迴避指南</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        
        {/* SECTION 1: CONFLICT STRATEGY (The most important part) */}
        <div className="mb-8 bg-orange-50 rounded-xl p-5 border border-orange-200">
             <div className="flex items-start mb-4">
                <AlertCircle className="w-5 h-5 text-orange-600 mr-2 mt-0.5" />
                <div>
                    <h4 className="font-bold text-orange-900 text-sm">關鍵天條：衝突迴避與核銷規則 (Conflict Avoidance)</h4>
                    <p className="text-xs text-orange-800 mt-1 leading-relaxed">
                        政府補助皆有<strong>「不得重複核銷 (Double Dipping)」</strong>之規定。同一張發票只能報一個單位。
                        若要同時申請多項，必須採用<strong>「預算切盤 (Budget Slicing)」</strong>策略。
                    </p>
                </div>
             </div>

             <div className="bg-white p-4 rounded-lg border border-orange-100 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-slate-50 rounded border border-slate-200">
                    <div className="text-xs font-bold text-gray-500 mb-1">預算 A 盤 (License & Ops)</div>
                    <div className="text-sm font-bold text-slate-800 mb-2">權利金、賽道工程</div>
                    <Split className="w-4 h-4 text-gray-400 mx-auto mb-2"/>
                    <div className="text-xs font-bold text-blue-600 bg-blue-50 py-1 rounded">申請：體育署 (國際賽事)</div>
                </div>
                <div className="p-3 bg-slate-50 rounded border border-slate-200">
                    <div className="text-xs font-bold text-gray-500 mb-1">預算 B 盤 (Marketing)</div>
                    <div className="text-sm font-bold text-slate-800 mb-2">場地租金、住宿、行銷</div>
                    <Split className="w-4 h-4 text-gray-400 mx-auto mb-2"/>
                    <div className="text-xs font-bold text-purple-600 bg-purple-50 py-1 rounded">申請：台中市府 (MICE)</div>
                </div>
                <div className="p-3 bg-slate-50 rounded border border-slate-200">
                    <div className="text-xs font-bold text-gray-500 mb-1">預算 C 盤 (Innovation)</div>
                    <div className="text-sm font-bold text-slate-800 mb-2">ESG 系統、AR 體驗設計</div>
                    <Split className="w-4 h-4 text-gray-400 mx-auto mb-2"/>
                    <div className="text-xs font-bold text-green-600 bg-green-50 py-1 rounded">申請：經濟部 (SIIR)</div>
                </div>
             </div>
        </div>

        {/* SECTION 2: PRIORITY & TIMELINE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            {/* Priority List */}
            <div>
                <h4 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
                    <Coins className="w-4 h-4 mr-2 text-yellow-600"/>
                    申請優先順序 (Priority Ranking)
                </h4>
                <div className="space-y-3">
                    {/* Item 1 */}
                    <div className="flex group">
                        <div className="flex-shrink-0 mr-3 flex flex-col items-center">
                            <div className="w-6 h-6 rounded-full bg-red-600 text-white text-xs font-bold flex items-center justify-center">1</div>
                            <div className="h-full w-0.5 bg-gray-200 my-1 group-last:hidden"></div>
                        </div>
                        <div className="pb-4">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-sm text-gray-900">體育署：國際賽事舉辦補助</span>
                                <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded font-bold">現金補貼</span>
                            </div>
                            <p className="text-xs text-gray-600 mb-1">直接補貼賽事執行費用 (OpEx)。這是金額最大的一筆。</p>
                            <div className="flex items-center text-[10px] text-gray-500 bg-gray-50 px-2 py-1 rounded w-fit">
                                <Calendar className="w-3 h-3 mr-1"/> 申請期：前一年 Q4 (10-12月) 或當年 1月
                            </div>
                        </div>
                    </div>

                    {/* Item 2 */}
                    <div className="flex group">
                        <div className="flex-shrink-0 mr-3 flex flex-col items-center">
                            <div className="w-6 h-6 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center">2</div>
                            <div className="h-full w-0.5 bg-gray-200 my-1 group-last:hidden"></div>
                        </div>
                        <div className="pb-4">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-sm text-gray-900">體育署：運產條例 26-2 抵稅</span>
                                <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-bold">營收槓桿</span>
                            </div>
                            <p className="text-xs text-gray-600 mb-1">雖然不是給公司的現金，但能讓贊助商獲得 150% 抵稅，是談判最強籌碼。</p>
                            <div className="flex items-center text-[10px] text-gray-500 bg-gray-50 px-2 py-1 rounded w-fit">
                                <Calendar className="w-3 h-3 mr-1"/> 申請期：全年皆可 (需賽前取得賽事認可)
                            </div>
                        </div>
                    </div>

                    {/* Item 3 */}
                    <div className="flex group">
                        <div className="flex-shrink-0 mr-3 flex flex-col items-center">
                            <div className="w-6 h-6 rounded-full bg-blue-500 text-white text-xs font-bold flex items-center justify-center">3</div>
                            <div className="h-full w-0.5 bg-gray-200 my-1 group-last:hidden"></div>
                        </div>
                        <div className="pb-4">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-sm text-gray-900">台中市府：MICE/觀光補助</span>
                                <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold">在地支援</span>
                            </div>
                            <p className="text-xs text-gray-600 mb-1">針對麗寶賽道的「場地租金」與周邊「住宿消費」進行補貼。</p>
                            <div className="flex items-center text-[10px] text-gray-500 bg-gray-50 px-2 py-1 rounded w-fit">
                                <Calendar className="w-3 h-3 mr-1"/> 申請期：依市府公告 (通常隨到隨審或分梯)
                            </div>
                        </div>
                    </div>
                    
                    {/* Item 4 */}
                    <div className="flex group">
                        <div className="flex-shrink-0 mr-3 flex flex-col items-center">
                            <div className="w-6 h-6 rounded-full bg-green-500 text-white text-xs font-bold flex items-center justify-center">4</div>
                        </div>
                        <div className="pb-4">
                            <div className="flex justify-between items-center mb-1">
                                <span className="font-bold text-sm text-gray-900">經濟部：SIIR 服務創新研發</span>
                                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold">商模創新</span>
                            </div>
                            <div className="bg-green-50 border border-green-200 rounded p-2 mb-1">
                                <div className="flex items-center text-xs font-bold text-green-800 mb-1">
                                    <Lightbulb className="w-3 h-3 mr-1"/>
                                    不只是 App！重點是「服務流程」：
                                </div>
                                <ul className="text-[10px] text-green-700 list-disc list-inside leading-tight space-y-1">
                                    <li><strong>ESG 觀賽旅程：</strong> 計算觀眾交通碳足跡並回饋碳幣。</li>
                                    <li><strong>沉浸式體驗：</strong> AR 賽道資訊疊加、虛擬加油。</li>
                                    <li><strong>訂閱制會員：</strong> 跨年度權益整合平台。</li>
                                </ul>
                            </div>
                            <div className="flex items-center text-[10px] text-gray-500 bg-gray-50 px-2 py-1 rounded w-fit">
                                <Calendar className="w-3 h-3 mr-1"/> 申請期：每年 Q1 (1-2月)
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Application Check List */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-200">
                <h4 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
                    <FileText className="w-4 h-4 mr-2 text-gray-600"/>
                    申請準備檢核點 (Action Items)
                </h4>
                <div className="space-y-4">
                    <div className="flex items-start">
                         <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-0.5"/>
                         <div className="text-xs text-gray-700">
                             <strong>專案切割 (Project Splitting):</strong> 現在就要請財務長建立 3 套預算代號 (Cost Center)，將發票預先分類。
                         </div>
                    </div>
                    <div className="flex items-start">
                         <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-0.5"/>
                         <div className="text-xs text-gray-700">
                             <strong>賽事認可函:</strong> 必須先取得 FIA 授權書，才能向體育署申請「國際賽事認可」，這是 26-2 抵稅的前提。
                         </div>
                    </div>
                    <div className="flex items-start">
                         <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 mt-0.5"/>
                         <div className="text-xs text-gray-700">
                             <strong>碳權資產 (Carbon Credit):</strong> 雖然 PDF 提到碳權基金，但因活動已淨零，建議策略轉為「購買抵換」而非「申請減量專案」(後者行政成本過高且適用製造業居多)。
                         </div>
                    </div>
                </div>
                
                <div className="mt-6 pt-4 border-t border-gray-200">
                     <p className="text-[10px] text-gray-500 leading-relaxed italic">
                        * 財務長備註：補助款通常為「後付 (Reimbursement)」或「分期撥款」。請勿將其視為前期啟動資金 (Seed Money)，而應視為後期的現金流回補 (Rebate)。
                     </p>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default GovernmentGrants;
