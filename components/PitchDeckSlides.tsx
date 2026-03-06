
import React from 'react';
import { AlertTriangle, TrendingUp, Zap, Gem, Plane, GraduationCap, ArrowRight, BarChart3, Users, Crown, Anchor } from 'lucide-react';

const PitchDeckSlides: React.FC = () => {
  return (
    <div className="space-y-12">

      {/* SLIDE 1: MARKET GAP */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 relative">
        <div className="absolute top-0 left-0 w-2 h-full bg-red-500"></div>
        <div className="p-8">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-4">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">市場痛點 (The Market Gap)</h2>
              <p className="text-sm text-gray-500 font-medium">台灣賽車市場的結構性失衡：硬體有餘，IP 不足</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Gap 1 */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-red-200 transition-colors flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-gray-800">產品缺口 (IP Void)</h3>
                <span className="text-xs font-bold bg-gray-200 text-gray-600 px-2 py-1 rounded">Supply</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                台灣有麗寶、大鵬灣等國際級賽道，卻缺乏 FIA 世界級賽事 IP。現有活動多為本土俱樂部競技，無法吸引大眾目光與國際贊助。
              </p>
            </div>
            {/* Gap 2 */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-red-200 transition-colors flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-gray-800">體驗缺口 (Experience)</h3>
                <span className="text-xs font-bold bg-gray-200 text-gray-600 px-2 py-1 rounded">Product</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                傳統賽車嚴肅且門檻高，缺乏「娛樂化 (Sportainment)」包裝。大眾只把賽車當體育看，而非當作「週末嘉年華」來參與。
              </p>
            </div>
            {/* Gap 3 */}
            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 hover:border-red-200 transition-colors flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg text-gray-800">消費缺口 (Spending Gap)</h3>
                <span className="text-xs font-bold bg-gray-200 text-gray-600 px-2 py-1 rounded">Demand</span>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">
                台灣 HNWI (高淨值人士) 密度亞洲前三，但頂級休閒支出外流嚴重。MotiVibes 的終極目標是建立「在地的高奢體驗網」，攔截這波流向海外 (如新加坡 F1) 的 Premium Spending。
              </p>
            </div>
          </div>

          <div className="mt-6 bg-red-50 p-4 rounded-lg border border-red-100 text-center">
            <p className="text-red-800 font-bold text-sm">
              結論：我們不缺看熱鬧的觀眾，缺的是能讓他們掏錢的「國際級娛樂載體」。
            </p>
          </div>
        </div>
      </div>

      {/* SLIDE 2: TREND SHIFT */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 relative">
        <div className="absolute top-0 left-0 w-2 h-full bg-electric-500"></div>
        <div className="p-8">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-electric-100 rounded-full flex items-center justify-center mr-4">
              <TrendingUp className="w-6 h-6 text-electric-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">趨勢紅利 (The Paradigm Shift)</h2>
              <p className="text-sm text-gray-500 font-medium">從「轉播收視」到「現場體驗」：被 Netflix 重塑的賽車經濟</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="bg-gray-900 text-white p-5 rounded-xl shadow-lg transform hover:-translate-y-1 transition-transform">
                <h4 className="text-electric-400 font-bold text-sm mb-2 uppercase tracking-wider">The Netflix Effect</h4>
                <div className="flex items-end mb-2">
                  <span className="text-4xl font-bold mr-2">+63%</span>
                  <span className="text-sm text-gray-400 mb-1">粉絲增長</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed">
                  串流媒體打破了同溫層。新一代粉絲關注的是「人物敘事」與「生活風格」。全球 F1 女性粉絲佔比已達 <strong>42%</strong>，主力為 16-35 歲高消費族群。
                </p>
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-white p-5 rounded-xl border border-yellow-200">
                <h4 className="text-yellow-700 font-bold text-sm mb-2 uppercase tracking-wider">The Singapore Model</h4>
                <div className="flex items-center mb-2">
                  <span className="text-2xl font-bold text-yellow-600 mr-2">+45%</span>
                  <span className="text-xs text-yellow-800">消費力溢價</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  拒絕「免費仔」，擁抱體驗經濟。數據顯示，賽事期間富裕旅客消費比平時高出 45%。MotiVibes 將複製此模式，打造城市嘉年華。
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 h-full flex flex-col justify-center border border-gray-200">
              <h4 className="text-center font-bold text-gray-800 mb-4">MotiVibes 策略定錨</h4>
              <div className="flex justify-center items-center space-x-2 text-sm font-bold text-gray-400">
                <span>傳統競技</span>
                <ArrowRight className="w-4 h-4" />
                <span className="text-electric-600 bg-electric-50 px-3 py-1 rounded-full border border-electric-200">Sportainment 平台</span>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2 text-center">
                <div className="p-2">
                  <div className="mx-auto w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mb-2">
                    <Zap className="w-4 h-4 text-purple-600" />
                  </div>
                  <span className="text-xs font-bold text-gray-700">流行文化</span>
                </div>
                <div className="p-2 border-x border-gray-200">
                  <div className="mx-auto w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mb-2">
                    <BarChart3 className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-xs font-bold text-gray-700">科技展示</span>
                </div>
                <div className="p-2">
                  <div className="mx-auto w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center mb-2">
                    <Users className="w-4 h-4 text-yellow-600" />
                  </div>
                  <span className="text-xs font-bold text-gray-700">高端社交</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDE 3: THE SOLUTION */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 relative">
        <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
        <div className="p-8">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
              <Anchor className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">商業解方 (The Solution)</h2>
              <p className="text-sm text-gray-500 font-medium">Wonder Charge：以 Formula E 為核心的城市娛樂生態系</p>
            </div>
          </div>

          <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-center text-lg font-bold text-slate-800 mb-6">獨特的「雙引擎」獲利策略</h3>

            <div className="flex flex-col md:flex-row gap-4 items-stretch">
              {/* Engine 1 */}
              <div className="flex-1 bg-white p-5 rounded-xl shadow-sm border-t-4 border-pink-500">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-gray-900">1. 流量引擎 (Traffic)</h4>
                  <span className="bg-pink-100 text-pink-700 text-[10px] font-bold px-2 py-1 rounded">K-Pop Concert</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  利用韓流明星 (The Black Label) 的秒殺實力，確保大巨蛋 <strong>4 萬張門票</strong> 的基本盤，解決賽車初期冷啟動問題。
                </p>
                <div className="text-xs font-bold text-pink-600 bg-pink-50 p-2 rounded">
                  效益：快速現金流回補 + 大眾曝光
                </div>
              </div>

              {/* Connector */}
              <div className="flex items-center justify-center text-slate-400">
                <div className="p-2 bg-slate-200 rounded-full">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>

              {/* Engine 2 */}
              <div className="flex-1 bg-white p-5 rounded-xl shadow-sm border-t-4 border-electric-500">
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-gray-900">2. 營收引擎 (Revenue)</h4>
                  <span className="bg-electric-100 text-electric-700 text-[10px] font-bold px-2 py-1 rounded">Formula E</span>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed mb-3">
                  利用其「城市街道賽」與「低噪音」特性，攻佔市中心 (信義區/亞灣區)。這是 F1 做不到的優勢。
                </p>
                <div className="text-xs font-bold text-electric-600 bg-electric-50 p-2 rounded">
                  效益：高客單價 VVIP + 國際贊助
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-start bg-indigo-50 p-4 rounded-lg border border-indigo-100">
              <Gem className="w-5 h-5 text-indigo-600 mr-3 mt-0.5" />
              <div className="text-sm text-indigo-900">
                <strong>場域優勢：</strong> 鎖定台北大巨蛋 (Taipei Dome)，將氣候風險降至零，並最大化商業坪效。
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SLIDE 4: BUSINESS LINES */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100 relative">
        <div className="absolute top-0 left-0 w-2 h-full bg-yellow-500"></div>
        <div className="p-8">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
              <Crown className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">營收矩陣 (Revenue Matrix)</h2>
              <p className="text-sm text-gray-500 font-medium">超越門票收入，打造全年度、全客層的獲利產品線</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Line 1 */}
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow flex flex-col">
              <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                <TrendingUp className="w-4 h-4 text-blue-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">1. 旗艦賽事 IP</h3>
              <ul className="text-xs text-gray-600 space-y-2 list-disc list-inside flex-1">
                <li><strong>Formula E Taiwan E-Prix：</strong> 結合演唱會，最大化門票與贊助。</li>
                <li><strong>FIA 多元賽事：</strong> 未來擴充至其他娛樂型賽事 (如電動卡丁)。</li>
              </ul>
            </div>

            {/* Line 2 */}
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow bg-gradient-to-b from-white to-yellow-50/50 flex flex-col">
              <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center mb-3">
                <Plane className="w-4 h-4 text-yellow-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">2. VVIP 高端旅遊</h3>
              <ul className="text-xs text-gray-600 space-y-2 list-disc list-inside flex-1">
                <li><strong>Inbound (入境)：</strong> "Race Weekend in Taiwan" 打包大巨蛋包廂與五星飯店。</li>
                <li><strong>Outbound (出境)：</strong> "Global Circuit Tour" 帶領台灣 VVIP 前往摩納哥體驗原廠 Paddock。</li>
              </ul>
            </div>

            {/* Line 3 */}
            <div className="border border-gray-200 rounded-xl p-5 hover:shadow-lg transition-shadow flex flex-col">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mb-3">
                <GraduationCap className="w-4 h-4 text-green-600" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">3. 體驗與教育</h3>
              <ul className="text-xs text-gray-600 space-y-2 list-disc list-inside flex-1">
                <li><strong>EV Racing School：</strong> 填補台灣電動車高性能駕訓空白 (Porsche/Jaguar 車主)。</li>
                <li><strong>STEM 教育：</strong> "Driving Force" 計劃，培養下一代車迷。</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default PitchDeckSlides;
