
import React, { useState } from 'react';
import { Building, Wifi, FileText, Coffee, Plane, Laptop, Scale, ShieldCheck, Receipt, Monitor, Ticket } from 'lucide-react';
import { formatCurrency, formatCompactNumber } from '../utils/formatters';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const AdminExpensesBreakdown: React.FC = () => {
  const [activeYear, setActiveYear] = useState<number>(2028);

  // Expense Data Structure
  // Updated: Separated Hardware costs from Rent based on Headcount plan (2026:8, 2027:18, 2028:35)
  const expenseData = {
    2026: [
      { id: 'rent', name: '辦公室租金 (Rent)', value: 1320000, category: 'Fixed', icon: <Building className="w-4 h-4"/>, note: '台北共用空間 (WeWork 8人)' },
      { id: 'hardware', name: '資訊設備與硬體 (IT Hardware)', value: 480000, category: 'Capex', icon: <Monitor className="w-4 h-4"/>, note: '首批核心團隊筆電 (8台 x $6萬)' },
      { id: 'util', name: '水電與網路 (Utilities)', value: 240000, category: 'Fixed', icon: <Wifi className="w-4 h-4"/>, note: '含光纖專線' },
      { id: 'saas', name: '軟體訂閱 (SaaS)', value: 360000, category: 'IT', icon: <Laptop className="w-4 h-4"/>, note: 'Google Workspace, Slack, Notion' },
      { id: 'legal', name: '法務與會計 (Professional)', value: 4500000, category: 'Service', icon: <Scale className="w-4 h-4"/>, note: '公司設立 + FE 合約審閱 (高)' },
      { id: 'travel', name: '行政差旅 (Travel)', value: 600000, category: 'Ops', icon: <Plane className="w-4 h-4"/>, note: '總部拜訪 (London)' },
      { id: 'misc', name: '庶務與雜支 (General)', value: 500000, category: 'Ops', icon: <Coffee className="w-4 h-4"/>, note: '茶水間、文具、快遞' },
    ],
    2027: [
      { id: 'rent', name: '辦公室租金與裝修 (Rent)', value: 3000000, category: 'Fixed', icon: <Building className="w-4 h-4"/>, note: '信義區 + 台中籌備處 (擴編)' },
      { id: 'hardware', name: '資訊設備與硬體 (IT Hardware)', value: 600000, category: 'Capex', icon: <Monitor className="w-4 h-4"/>, note: '新進人員配備 (10人 + 會議設備)' },
      { id: 'util', name: '水電與網路 (Utilities)', value: 600000, category: 'Fixed', icon: <Wifi className="w-4 h-4"/>, note: '兩地辦公室' },
      { id: 'saas', name: '軟體訂閱 (SaaS)', value: 800000, category: 'IT', icon: <Laptop className="w-4 h-4"/>, note: '新增 CRM, Adobe 全家桶' },
      { id: 'legal', name: '法務與會計 (Professional)', value: 2500000, category: 'Service', icon: <Scale className="w-4 h-4"/>, note: '常年法律顧問 + 四大記帳' },
      { id: 'travel', name: '行政差旅 (Travel)', value: 1000000, category: 'Ops', icon: <Plane className="w-4 h-4"/>, note: '台北-台中高鐵通勤 (頻繁)' },
      { id: 'misc', name: '庶務與雜支 (General)', value: 500000, category: 'Ops', icon: <Coffee className="w-4 h-4"/>, note: '' },
    ],
    2028: [
      { id: 'rent', name: '辦公室租金與倉儲 (Rent)', value: 3200000, category: 'Fixed', icon: <Building className="w-4 h-4"/>, note: '全編制運作 (含設備倉庫)' },
      { id: 'hardware', name: '資訊設備與硬體 (IT Hardware)', value: 1000000, category: 'Capex', icon: <Monitor className="w-4 h-4"/>, note: '新進人員 (17人) + 賽事現場 IT' },
      { id: 'sys_fee', name: '售票系統與金流服務費 (Variable)', value: 20000000, category: 'Variable', icon: <Ticket className="w-4 h-4"/>, note: '上調: 總票收(3.7億)之 5.5% (含系統/稅/金流)' },
      { id: 'util', name: '水電與網路 (Utilities)', value: 720000, category: 'Fixed', icon: <Wifi className="w-4 h-4"/>, note: '' },
      { id: 'saas', name: '軟體訂閱 (SaaS)', value: 1200000, category: 'IT', icon: <Laptop className="w-4 h-4"/>, note: '專案管理系統, ERP' },
      { id: 'legal', name: '法務與會計 (Professional)', value: 2000000, category: 'Service', icon: <Scale className="w-4 h-4"/>, note: '年度稽核簽證 (IPO 準備)' },
      { id: 'travel', name: '行政差旅 (Travel)', value: 1200000, category: 'Ops', icon: <Plane className="w-4 h-4"/>, note: '' },
      { id: 'misc', name: '庶務與雜支 (General)', value: 680000, category: 'Ops', icon: <Coffee className="w-4 h-4"/>, note: '含商業保險' },
    ]
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const currentData = (expenseData as any)[activeYear];
  const totalAmount = currentData.reduce((sum: number, item: any) => sum + item.value, 0);

  const COLORS = ['#3b82f6', '#10b981', '#ef4444', '#06b6d4', '#8b5cf6', '#f59e0b', '#ec4899', '#64748b'];

  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
      <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
        <div className="flex items-center">
          <Receipt className="h-6 w-6 text-gray-700 mr-3" />
          <div>
            <h3 className="text-lg font-bold text-gray-900">行政與辦公室營運費用 (G&A Breakdown)</h3>
            <p className="text-xs text-gray-500">損益表「行政與法務」項目之細節拆解</p>
          </div>
        </div>
        
        <div className="flex bg-white border border-gray-200 rounded-lg p-1">
            {[2026, 2027, 2028].map((year) => (
                <button
                    key={year}
                    onClick={() => setActiveYear(year)}
                    className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${
                        activeYear === year 
                        ? 'bg-gray-800 text-white shadow' 
                        : 'text-gray-500 hover:bg-gray-100'
                    }`}
                >
                    {year}
                </button>
            ))}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row">
        
        {/* Left: Detailed List */}
        <div className="flex-1 p-0 border-r border-gray-200">
            <div className="bg-gray-50 px-6 py-3 border-b border-gray-200 flex justify-between items-center">
                <span className="text-xs font-bold text-gray-500 uppercase">費用項目 (Line Items)</span>
                <span className="text-sm font-bold text-gray-900">年度預算: {formatCompactNumber(totalAmount)}</span>
            </div>
            <div className="divide-y divide-gray-100">
                {currentData.map((item: any, idx: number) => (
                    <div key={item.id} className="px-6 py-4 hover:bg-gray-50 transition-colors flex items-center justify-between group">
                        <div className="flex items-start">
                            <div className={`p-2 rounded-lg mr-3 ${item.category === 'Variable' ? 'bg-red-50 text-red-600' : (item.category === 'Capex' ? 'bg-green-50 text-green-600' : (idx % 2 === 0 ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'))}`}>
                                {item.icon}
                            </div>
                            <div>
                                <div className="text-sm font-bold text-gray-800">{item.name}</div>
                                <div className="text-xs text-gray-500 mt-0.5">{item.note}</div>
                            </div>
                        </div>
                        <div className="text-right">
                             <div className="text-sm font-mono font-bold text-gray-900">{formatCurrency(item.value)}</div>
                             <div className="text-[10px] text-gray-400">{(item.value / 12 / 1000).toFixed(0)}k / 月</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>

        {/* Right: Visualization & Notes */}
        <div className="w-full lg:w-[40%] bg-gray-50 p-6 flex flex-col">
            <h4 className="text-sm font-bold text-gray-700 mb-4 flex items-center">
                <ShieldCheck className="w-4 h-4 mr-2 text-gray-500"/>
                費用結構分析 (Analysis)
            </h4>
            
            <div className="h-[180px] mb-6 flex justify-center">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={currentData}
                            cx="50%"
                            cy="50%"
                            innerRadius={55}
                            outerRadius={75}
                            paddingAngle={2}
                            dataKey="value"
                        >
                            {currentData.map((entry: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => formatCurrency(value)} contentStyle={{fontSize: '12px', borderRadius: '8px'}} />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            {/* Custom Grid Legend to avoid squeezing */}
            <div className="grid grid-cols-2 gap-3 mb-6">
                {currentData.map((entry: any, index: number) => (
                    <div key={index} className="flex items-start">
                        <div 
                            className="w-2.5 h-2.5 rounded-full mr-2 mt-0.5 flex-shrink-0" 
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <div className="flex flex-col">
                            <span className="text-[10px] font-bold text-gray-700 leading-tight">
                                {entry.name.split(' (')[0]}
                            </span>
                            <span className="text-[9px] text-gray-400">
                                {entry.name.match(/\((.*?)\)/)?.[1] || ''}
                            </span>
                             <span className="text-[10px] font-medium text-gray-900 mt-0.5">
                                {((entry.value / totalAmount) * 100).toFixed(1)}%
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="space-y-3">
                 {activeYear === 2028 && (
                    <div className="bg-red-50 p-3 rounded-lg border border-red-200 shadow-sm">
                        <div className="text-xs font-bold text-red-800 mb-1 flex items-center">
                            <Ticket className="w-3 h-3 mr-1"/>
                            變動費用佔比 (Variable Cost)
                        </div>
                        <p className="text-[10px] text-gray-600 leading-relaxed">
                            2028 年行政費用增至 3000 萬，主因是包含了 <strong>售票系統服務費</strong> 與 <strong>金流手續費</strong> (約 2000 萬)。這是隨 3.7億 總票收連動的必要支出。
                        </p>
                    </div>
                )}
                <div className="bg-green-50 p-3 rounded-lg border border-green-200 shadow-sm">
                    <div className="text-xs font-bold text-green-800 mb-1 flex items-center">
                        <Monitor className="w-3 h-3 mr-1"/>
                        硬體與設備預算 (IT Budget)
                    </div>
                    <p className="text-[10px] text-gray-600 leading-relaxed">
                        已將電腦硬體獨立編列：2026 年採購 8 台 (核心團隊)；2027 年增購 10 台 (擴編)；2028 年增購 17 台並建置現場機房。預算以每人 $60,000 (MacBook Pro 等級) 估算。
                    </p>
                </div>
                
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminExpensesBreakdown;
