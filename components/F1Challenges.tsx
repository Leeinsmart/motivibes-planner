
import React from 'react';
import { AlertTriangle, CheckCircle2, Zap, Leaf, Users, Gauge, ArrowRight } from 'lucide-react';

const F1Challenges: React.FC = () => {
  const challenges = [
    {
      id: 1,
      title: '比賽沈悶與可預測性 (Predictability)',
      f1_issue: 'F1 近年因 Red Bull 獨大，比賽缺乏懸念，導致非硬核觀眾流失。超車次數少，淪為「巡遊」。',
      fe_solution: '統一底盤 (Spec Chassis) + 攻擊模式 (Attack Mode)。FE 平均每場超車次數是 F1 的 5 倍以上。',
      strategy: '娛樂化包裝',
      strategy_desc: '不只賣賽車，賣「不可預測的劇情」。結合現場大螢幕數據視覺化，強調「攻擊模式」啟動時的遊戲感 (Gamification)。',
      icon: <Gauge className="w-6 h-6 text-red-500" />
    },
    {
      id: 2,
      title: '漂綠與碳排爭議 (Greenwashing)',
      f1_issue: 'F1 雖然推動 Hybrid，但其全球物流與燃油本質仍受環保團體詬病，企業 ESG 預算難以名正言順投入。',
      fe_solution: 'FE 是全球唯一認證「淨零碳排 (Net Zero)」賽事。電動車符合全球能源轉型政策。',
      strategy: 'ESG 抵稅紅利',
      strategy_desc: '利用 FE 的純電屬性，讓贊助商名正言順申請「運動產業發展條例」150% 抵稅，這是 F1 做不到的商業誘因。',
      icon: <Leaf className="w-6 h-6 text-green-500" />
    },
    {
      id: 3,
      title: '高昂門檻與菁英主義 (Elitism)',
      f1_issue: 'F1 票價昂貴且過於強調奢華，與講求平權、共享的 Z 世代價值觀漸行漸遠。',
      fe_solution: 'FE 定位為「屬於大眾的街道派對」。強調科技普惠與年輕化。',
      strategy: '普惠定價 + 學生票',
      strategy_desc: 'L5 看台區設定 $1,800 親民價，並結合 Sim Racing 電競聯賽，將賽車從「貴族運動」轉型為「潮牌運動」。',
      icon: <Users className="w-6 h-6 text-blue-500" />
    },
    {
      id: 4,
      title: '缺乏聲音的感官刺激 (No Noise)',
      f1_issue: 'F1 迷戀 V10/V12 引擎聲浪。電動車的安靜被傳統車迷視為缺點。',
      fe_solution: '不與 F1 比大聲，改比「音樂」。將安靜的賽道轉化為音樂節場域。',
      strategy: 'Coachella 賽車節',
      strategy_desc: '既然賽車安靜，我們就讓 DJ 與演唱會更大聲。將缺點轉化為「亦賽亦歌」的雙軌體驗，吸引女性與家庭客群。',
      icon: <Zap className="w-6 h-6 text-yellow-500" />
    }
  ];

  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
      <div className="px-6 py-5 border-b border-gray-200 bg-gray-900 text-white flex items-center justify-between">
        <div className="flex items-center">
          <AlertTriangle className="h-6 w-6 text-red-500 mr-3" />
          <div>
            <h3 className="text-lg font-bold">競品分析：F1 經營痛點 vs. Motivibes 解方</h3>
            <p className="text-xs text-gray-400">為何投資 Formula E 而非 F1？戰略差異化分析</p>
          </div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {challenges.map((item) => (
          <div key={item.id} className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            {/* Header */}
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-100 flex items-center">
              {item.icon}
              <h4 className="ml-2 font-bold text-gray-800 text-sm">{item.title}</h4>
            </div>
            
            <div className="p-4 space-y-4">
              {/* F1 Pain Point */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-0.5">
                   <div className="w-4 h-4 rounded-full bg-red-100 flex items-center justify-center text-[10px] font-bold text-red-600">F1</div>
                </div>
                <div className="ml-3">
                  <p className="text-xs text-gray-500 leading-snug">
                    <span className="font-bold text-red-600 block mb-1">痛點 (Pain Point):</span>
                    {item.f1_issue}
                  </p>
                </div>
              </div>

              {/* Arrow Divider */}
              <div className="flex items-center justify-center text-gray-300">
                 <ArrowRight className="w-4 h-4 transform rotate-90 md:rotate-0"/>
              </div>

              {/* FE Solution */}
              <div className="flex items-start">
                <div className="flex-shrink-0 mt-0.5">
                   <div className="w-4 h-4 rounded-full bg-electric-100 flex items-center justify-center text-[10px] font-bold text-electric-600">FE</div>
                </div>
                <div className="ml-3">
                  <p className="text-xs text-gray-500 leading-snug">
                     <span className="font-bold text-electric-600 block mb-1">FE 優勢 (Advantage):</span>
                     {item.fe_solution}
                  </p>
                </div>
              </div>

              {/* Motivibes Strategy Box */}
              <div className="mt-2 bg-gradient-to-r from-gray-900 to-gray-800 rounded-lg p-3 text-white">
                <div className="flex items-center mb-1">
                   <CheckCircle2 className="w-3 h-3 text-green-400 mr-1.5"/>
                   <span className="text-xs font-bold text-green-400">Motivibes 戰略: {item.strategy}</span>
                </div>
                <p className="text-[10px] text-gray-300 leading-relaxed pl-4 border-l border-gray-600 ml-1.5">
                  {item.strategy_desc}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <p className="text-xs text-gray-500 italic text-center">
            * 此分析表可用於回答投資人：「如果 F1 這麼紅，為什麼我們要投 Formula E？」的核心質疑。
          </p>
      </div>
    </div>
  );
};

export default F1Challenges;
