
import React from 'react';
import { MapPin, Globe, Gamepad2, Building2, Bot, Cpu, LineChart, Sparkles } from 'lucide-react';

const GlobalInnovation: React.FC = () => {
  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
      <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-blue-900 to-electric-900 text-white flex items-center justify-between">
        <div className="flex items-center">
          <Globe className="h-6 w-6 text-blue-400 mr-3" />
          <div>
            <h3 className="text-lg font-bold">全球賽事創新標竿 (Global Benchmark Models)</h3>
            <p className="text-xs text-blue-200">參考 Tokyo, London, F1 成功案例之在地化應用</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        
        {/* EXISTING MODELS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {/* 1. Twin-City Model */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-pink-100 rounded-bl-full -mr-4 -mt-4 z-0 opacity-50"></div>
            <div className="relative z-10">
                <div className="flex items-center mb-3">
                    <div className="p-2 bg-pink-100 rounded-lg mr-3">
                        <MapPin className="w-5 h-5 text-pink-600" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm">雙城戰略 (Twin-City)</h4>
                        <span className="text-[10px] uppercase font-bold text-gray-400">Taipei x Taichung</span>
                    </div>
                </div>
                <div className="text-xs text-gray-600 mb-4 min-h-[60px]">
                    利用高鐵一日生活圈優勢，串聯台灣最大的「娛樂消費市場 (台北)」與「專業賽車場域 (台中)」。
                </div>
                <div className="bg-gray-50 p-3 rounded border border-gray-100">
                    <div className="text-[10px] font-bold text-gray-500 mb-1 uppercase">Operational Strategy</div>
                    <p className="text-sm font-bold text-gray-800">週五台北開唱，週六台中開賽</p>
                    <p className="text-xs text-gray-500 mt-1">
                        <strong>週五：</strong>於台北大巨蛋舉辦開幕演唱會，利用 10% 票房抽成結構創造高毛利。<br/>
                        <strong>週六：</strong>全體移師台中麗寶，進行 Formula E 正規賽。
                    </p>
                </div>
            </div>
            </div>

            {/* 2. London Model */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100 rounded-bl-full -mr-4 -mt-4 z-0 opacity-50"></div>
            <div className="relative z-10">
                <div className="flex items-center mb-3">
                    <div className="p-2 bg-blue-100 rounded-lg mr-3">
                        <Building2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm">FE 倫敦模式 (London)</h4>
                        <span className="text-[10px] uppercase font-bold text-gray-400">B2B Conference</span>
                    </div>
                </div>
                <div className="text-xs text-gray-600 mb-4 min-h-[60px]">
                    利用 ExCeL 場館優勢，於週五舉辦 Climate Tech Summit，連結政府與綠能企業。
                </div>
                <div className="bg-gray-50 p-3 rounded border border-gray-100">
                    <div className="text-[10px] font-bold text-gray-500 mb-1 uppercase">Motivibes Strategy</div>
                    <p className="text-sm font-bold text-gray-800">綠色科技高峰會</p>
                    <p className="text-xs text-gray-500 mt-1">
                        舉辦賽前 B2B 論壇，銷售高價企業票 ($10k+)，並由科技大廠贊助，最大化<strong>非賽事日 (Friday)</strong> 產值。
                    </p>
                </div>
            </div>
            </div>

            {/* 3. F1 Model */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-lg transition-shadow relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-green-100 rounded-bl-full -mr-4 -mt-4 z-0 opacity-50"></div>
            <div className="relative z-10">
                <div className="flex items-center mb-3">
                    <div className="p-2 bg-green-100 rounded-lg mr-3">
                        <Gamepad2 className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm">F1 Arcade 模式</h4>
                        <span className="text-[10px] uppercase font-bold text-gray-400">Gamification</span>
                    </div>
                </div>
                <div className="text-xs text-gray-600 mb-4 min-h-[60px]">
                    結合實體餐飲與模擬賽車 (Sim Racing)，將觀賽體驗轉化為「主動參與」。
                </div>
                <div className="bg-gray-50 p-3 rounded border border-gray-100">
                    <div className="text-[10px] font-bold text-gray-500 mb-1 uppercase">Motivibes Strategy</div>
                    <p className="text-sm font-bold text-gray-800">E-Sports 聯賽</p>
                    <p className="text-xs text-gray-500 mt-1">
                        舉辦官方模擬器大賽，收取報名費並與硬體商合作。這是吸引<strong>年輕 Z 世代</strong>入場的關鍵。
                    </p>
                </div>
            </div>
            </div>
        </div>

        {/* NEW AI SECTION */}
        <div className="border-t border-gray-200 pt-6">
            <div className="flex items-center mb-4">
                 <div className="p-2 bg-purple-100 rounded-lg mr-3">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                 </div>
                 <h4 className="font-bold text-gray-900 text-lg">AI 賦能戰略 (AI Integration Roadmap)</h4>
                 <span className="ml-3 text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-bold">
                    SIIR 補助加分項
                 </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* AI Case 1: Fan Engagement */}
                <div className="flex flex-col">
                    <div className="flex items-center mb-2">
                         <Bot className="w-4 h-4 text-gray-600 mr-2"/>
                         <h5 className="font-bold text-gray-800 text-sm">AI 賽事陪看員 (Fan Companion)</h5>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 flex-1">
                        <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            <strong className="text-purple-700">痛點：</strong> FE 規則複雜 (攻擊模式/電量)，一日車迷看不懂。
                        </p>
                        <p className="text-xs text-gray-600 leading-relaxed">
                            <strong className="text-purple-700">解方：</strong> App 內建 AI 語音賽評。觀眾對著賽道掃描，AI 即時解說戰術：「現在減速是為了回充能量，準備下一圈攻擊」。
                        </p>
                    </div>
                </div>

                {/* AI Case 2: Revenue */}
                <div className="flex flex-col">
                    <div className="flex items-center mb-2">
                         <LineChart className="w-4 h-4 text-gray-600 mr-2"/>
                         <h5 className="font-bold text-gray-800 text-sm">動態定價引擎 (Dynamic Pricing)</h5>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex-1">
                        <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            <strong className="text-blue-700">痛點：</strong> 固定票價無法最大化營收，且容易產生黃牛。
                        </p>
                         <p className="text-xs text-gray-600 leading-relaxed">
                            <strong className="text-blue-700">解方：</strong> 導入機票式算法。根據即時瀏覽量與庫存，每 15 分鐘微調票價，預計提升 <strong>15% 票房收益</strong>。
                        </p>
                    </div>
                </div>

                {/* AI Case 3: ESG */}
                <div className="flex flex-col">
                    <div className="flex items-center mb-2">
                         <Cpu className="w-4 h-4 text-gray-600 mr-2"/>
                         <h5 className="font-bold text-gray-800 text-sm">AI 碳排精算 (ESG Tracker)</h5>
                    </div>
                    <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex-1">
                        <p className="text-xs text-gray-600 leading-relaxed mb-3">
                            <strong className="text-green-700">痛點：</strong> 贊助商需要精確數據來撰寫永續報告書。
                        </p>
                         <p className="text-xs text-gray-600 leading-relaxed">
                            <strong className="text-green-700">解方：</strong> 結合現場 CCTV 人流辨識與 App 交通調查，AI 自動生成「活動碳足跡報告書」，作為 B2B 贊助的高價加值服務。
                        </p>
                    </div>
                </div>

            </div>
        </div>

      </div>
    </div>
  );
};

export default GlobalInnovation;
