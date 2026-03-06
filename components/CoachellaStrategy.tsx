
import React from 'react';
import { Radio, Smartphone, Shirt, Hotel, MoveRight } from 'lucide-react';

const CoachellaStrategy: React.FC = () => {
  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
      <div className="px-6 py-5 border-b border-gray-200 bg-gradient-to-r from-indigo-900 to-purple-900 text-white flex items-center justify-between">
        <div className="flex items-center">
          <Radio className="h-6 w-6 text-pink-400 mr-3" />
          <div>
            <h3 className="text-lg font-bold">Coachella 模式：商業轉型應用 (Business Pivot)</h3>
            <p className="text-xs text-purple-200">汲取全球標竿音樂節經驗，擴大現金流來源</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 1. Data Monetization */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center mb-4">
                    <Smartphone className="w-5 h-5 text-pink-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">數據變現 (RFID Data)</h4>
                <p className="text-xs text-gray-500 mb-3 min-h-[40px]">
                    Coachella 利用手環追蹤觀眾熱點與消費。
                </p>
                <div className="bg-gray-50 p-3 rounded text-xs text-gray-700">
                    <strong>應用：</strong>我們銷售去識別化的「觀眾行為報告」給贊助商（如：開保時捷的人喜歡喝什麼飲料？）。
                </div>
            </div>

            {/* 2. Experience Economy */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                    <Hotel className="w-5 h-5 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">體驗經濟 (Not just Ads)</h4>
                <p className="text-xs text-gray-500 mb-3 min-h-[40px]">
                    品牌不再只買看板，而是買「體驗館 (Activation)」。
                </p>
                <div className="bg-gray-50 p-3 rounded text-xs text-gray-700">
                    <strong>應用：</strong>818 Tequila 案例。我們將贊助包裝成「品牌專屬 Lounge」或「賽道模擬器挑戰區」，提高單價。
                </div>
            </div>

            {/* 3. IP & Fashion */}
            <div className="bg-white p-5 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
                <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                    <Shirt className="w-5 h-5 text-indigo-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">IP 時尚化 (Lifestyle)</h4>
                <p className="text-xs text-gray-500 mb-3 min-h-[40px]">
                    不僅賣紀念品，而是與潮牌聯名 (Adidas/Palm Angels)。
                </p>
                <div className="bg-gray-50 p-3 rounded text-xs text-gray-700">
                    <strong>應用：</strong>Motivibes x 台灣設計師。讓賽車服飾成為非賽迷也想穿的「酷」象徵，延伸長尾營收。
                </div>
            </div>
        </div>

        {/* Cash Flow Strategy */}
        <div className="mt-6 bg-indigo-50 rounded-xl p-4 border border-indigo-100 flex items-start">
            <div className="mr-4 mt-1">
                <div className="w-8 h-8 bg-indigo-200 rounded-full flex items-center justify-center font-bold text-indigo-800">$</div>
            </div>
            <div>
                <h4 className="font-bold text-indigo-900 text-sm mb-1">高現金流運作策略 (The Float)</h4>
                <p className="text-xs text-indigo-800 leading-relaxed">
                    賽事具備「先收後付」特性。門票與贊助款於賽前 6 個月入帳，主要支出於賽後發生。我們將利用這 6 個月約 <strong>3-5 億元</strong> 的浮存金 (Float) 進行低風險理財（如美債/定存），創造額外的「業外收入」（已反映於財報「數位與數據」欄位）。
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CoachellaStrategy;
