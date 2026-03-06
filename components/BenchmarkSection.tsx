
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts';
import { MapPin, Ruler, Users } from 'lucide-react';

const benchmarkData = [
  {
    name: '🇯🇵 東京 2025 (Tokyo)',
    length: 2.58,
    capacity: 26000,
    type: '街道賽 (擴增席位)',
    color: '#94a3b8' // gray-400
  },
  {
    name: '🇩🇪 柏林 (Berlin)',
    length: 2.35,
    capacity: 24000,
    type: '機場賽道',
    color: '#94a3b8'
  },
  {
    name: '🇺🇸 波特蘭 (Portland)',
    length: 3.19,
    capacity: 30000,
    type: '永久賽道',
    color: '#94a3b8'
  },
  {
    name: '🇮🇹 米薩諾 (Misano)',
    length: 3.38,
    capacity: 28000,
    type: '永久賽道',
    color: '#94a3b8'
  },
  {
    name: '🇹🇼 台中麗寶 (Lihpao)',
    length: 3.50,
    capacity: 30000,
    type: '永久賽道',
    color: '#0ea5e9' // electric-500 (Highlight)
  },
];

const BenchmarkSection: React.FC = () => {
  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
      <div className="px-6 py-5 border-b border-gray-200 bg-gray-50">
        <div className="flex items-center justify-between">
            <div className="flex items-center">
                <MapPin className="h-6 w-6 text-electric-600 mr-3" />
                <div>
                    <h3 className="text-lg font-bold text-gray-900">國際賽道對標分析 (Global Benchmark)</h3>
                    <p className="text-xs text-gray-500">驗證 30,000 人流設定的合理性：對比相同量級之國際 Formula E 賽道</p>
                </div>
            </div>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Text Analysis */}
        <div className="lg:col-span-1 space-y-6">
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <h4 className="font-bold text-blue-900 mb-2 flex items-center">
                    <Ruler className="w-4 h-4 mr-2"/>
                    賽道長度優勢
                </h4>
                <p className="text-sm text-blue-800 leading-relaxed">
                    麗寶賽道全長 <strong>3.5km</strong>，長於 FE 平均賽道 (2.5km)。較長的賽道意味著擁有更多的賽道邊沿 (Trackside) 空間可設置臨時看台與站票區 (Berms)。
                </p>
            </div>

            <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                <h4 className="font-bold text-green-900 mb-2 flex items-center">
                    <Users className="w-4 h-4 mr-2"/>
                    市場趨勢驗證
                </h4>
                <p className="text-sm text-green-800 leading-relaxed">
                    東京站因需求強勁，2025年已宣布擴增至 <strong>2.6 萬人</strong>。這證實了亞洲舉辦 FE 賽事的黃金人數水位約為 2.6-3 萬。我們設定的 <strong>3 萬人</strong> (1萬預售+2萬正賽) 與國際波特蘭站(3萬人)規模吻合，是兼具營收爆發力與安全性的最佳甜蜜點。
                </p>
            </div>
        </div>

        {/* Chart */}
        <div className="lg:col-span-2 h-64">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart
                    layout="vertical"
                    data={benchmarkData}
                    margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                >
                    <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={true} stroke="#f1f5f9" />
                    <XAxis type="number" hide />
                    <YAxis 
                        dataKey="name" 
                        type="category" 
                        width={120} 
                        tick={{fontSize: 12, fontWeight: 600}} 
                    />
                    <Tooltip 
                        cursor={{fill: 'transparent'}}
                        content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                            const data = payload[0].payload;
                            return (
                                <div className="bg-gray-900 text-white p-3 rounded shadow-lg text-xs">
                                <p className="font-bold mb-1">{data.name}</p>
                                <p>賽道長度: {data.length} km</p>
                                <p>賽事容量: {data.capacity.toLocaleString()} 人</p>
                                <p>類型: {data.type}</p>
                                </div>
                            );
                            }
                            return null;
                        }}
                    />
                    <Bar dataKey="capacity" name="賽事容量 (人)" barSize={24} radius={[0, 4, 4, 0]}>
                        {benchmarkData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                    </Bar>
                    {/* Reference line for our target */}
                    <ReferenceLine x={30000} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'top', value: 'Target', fill: '#ef4444', fontSize: 10 }} />
                </BarChart>
            </ResponsiveContainer>
            <div className="text-center mt-2 text-xs text-gray-400">
                圖表更新：納入東京 2025 擴增計畫與波特蘭數據，顯示 3 萬人規劃符合國際趨勢
            </div>
        </div>
      </div>
    </div>
  );
};

export default BenchmarkSection;
