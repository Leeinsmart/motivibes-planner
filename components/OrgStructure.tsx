
import React, { useState } from 'react';
import { Users, Briefcase, TrendingUp, Shield, Zap, Anchor, DollarSign, PieChart, CheckCircle2 } from 'lucide-react';
import { formatCurrency, formatCompactNumber } from '../utils/formatters';

const OrgStructure: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'roles' | 'compensation'>('roles');

  const departments = [
    {
      id: 'ceo',
      name: '執行長辦公室 (CEO Office)',
      icon: <Anchor className="w-5 h-5 text-white" />,
      color: 'bg-gray-900',
      head: 'CEO (執行長)',
      focus: '募資、FE 總部談判、願景',
      roles: [
        { title: 'Government Relations (政府關係總監)', tag: 'Critical', desc: '負責體育署抵稅專案 & 台中市路權' },
        { title: 'Chief of Staff (幕僚長)', tag: '', desc: '跨部門專案管理 (FIA 認證進度)' },
      ]
    },
    {
      id: 'commercial',
      name: '商務開發 (Commercial)',
      icon: <TrendingUp className="w-5 h-5 text-white" />,
      color: 'bg-yellow-600',
      head: 'CCO (商務長)',
      focus: '贊助業績 ($2.5億/年)、ESG 銷售',
      roles: [
        { title: 'Head of Sponsorship', tag: 'Revenue', desc: '開發 Title/Platinum 級客戶' },
        { title: 'VVIP Hospitality Mgr', tag: 'High Margin', desc: 'Paddock Club & 包廂銷售' },
      ]
    },
    {
      id: 'finance',
      name: '財務與行政 (Finance)',
      icon: <Briefcase className="w-5 h-5 text-white" />,
      color: 'bg-emerald-600',
      head: 'CFO (財務長)',
      focus: '現金流控管、過橋貸款、外匯',
      roles: [
        { title: 'Finance Controller', tag: 'Risk', desc: '預算控制與 VIK (以物易物) 稽核' },
        { title: 'Legal Counsel', tag: '', desc: '授權合約審閱 & 保險' },
      ]
    },
    {
      id: 'ops',
      name: '賽事營運 (Operations)',
      icon: <Shield className="w-5 h-5 text-white" />,
      color: 'bg-blue-600',
      head: 'COO (營運長)',
      focus: '賽道工程、賽事執行、安全',
      roles: [
        { title: 'Track Manager', tag: 'Tech', desc: 'FIA 賽道認證 & 土木工程' },
        { title: 'Sustainability Lead', tag: 'ESG', desc: 'ISO 20121 認證 & 碳盤查' },
      ]
    },
    {
      id: 'marketing',
      name: '行銷與娛樂 (Marketing)',
      icon: <Zap className="w-5 h-5 text-white" />,
      color: 'bg-purple-600',
      head: 'CMO (行銷長)',
      focus: '票務銷售、品牌聲量、嘉年華',
      roles: [
        { title: 'E-Village Manager', tag: 'Lifestyle', desc: '藝人統籌、嘉年華策展' },
        { title: 'Digital Lead', tag: 'Data', desc: '售票數據分析 & 社群操盤' },
      ]
    },
  ];

  const salaryBenchmarks = [
    {
      role: 'CEO (執行長)',
      range: '360萬 - 500萬',
      monthly: '30萬/月',
      note: '需具備國際 IP 談判能力與法人代表風險承擔。',
      impact: 'High'
    },
    {
      role: 'CFO (財務長)',
      range: '250萬 - 350萬',
      monthly: '22萬/月',
      note: '關鍵職位。需處理過橋貸款、複雜現金流與外匯避險。',
      impact: 'Critical'
    },
    {
      role: 'CCO (商務長)',
      range: '200萬 (底) + 佣金',
      monthly: '16萬/月 + Comm',
      note: '結構為低底薪高獎金 (OTE > 400萬)，需扛 3億業績。',
      impact: 'Revenue'
    },
    {
      role: 'COO (營運長)',
      range: '250萬 - 320萬',
      monthly: '20萬/月',
      note: '需具備大型工程控管與 FIA 認證對接經驗。',
      impact: 'Ops'
    },
    {
      role: 'CMO (行銷長)',
      range: '220萬 - 280萬',
      monthly: '18萬/月',
      note: '需具備跨國品牌 (FMCG/Tech) 操作經驗。',
      impact: 'Brand'
    },
  ];

  const headcountPlan = [
    { year: '2026', count: 8, cost: 12000000, phase: '核心團隊 (Core)', note: '僅 C-Level 與 2-3 位特助' },
    { year: '2027', count: 18, cost: 25000000, phase: '籌備擴張 (Scale)', note: '工程團隊與商務團隊到位 (數字已對齊財報)' },
    { year: '2028', count: 35, cost: 35000000, phase: '全編制運作 (Ops)', note: '賽事執行全體人員' },
  ];

  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100 mt-8">
      <div className="px-6 py-5 border-b border-gray-200 bg-gray-50 flex items-center justify-between">
        <div className="flex items-center">
          <Users className="h-6 w-6 text-gray-700 mr-3" />
          <div>
            <h3 className="text-lg font-bold text-gray-900">組織架構與人力預算 (Organization & HR)</h3>
            <p className="text-xs text-gray-500">菁英團隊編制與薪資結構分析</p>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex space-x-1 bg-gray-200 p-1 rounded-lg">
          <button
            onClick={() => setActiveTab('roles')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${activeTab === 'roles'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            組織職責
          </button>
          <button
            onClick={() => setActiveTab('compensation')}
            className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all flex items-center ${activeTab === 'compensation'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
              }`}
          >
            薪資結構
            <DollarSign className="w-3 h-3 ml-1" />
          </button>
        </div>
      </div>

      <div className="p-6">

        {activeTab === 'roles' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {departments.map((dept) => (
              <div key={dept.id} className="border border-gray-200 rounded-xl overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                <div className={`${dept.color} p-3 flex items-center justify-between`}>
                  <span className="text-white font-bold text-sm truncate mr-2">{dept.name}</span>
                  {dept.icon}
                </div>
                <div className="p-3 flex-1 bg-white">
                  <div className="text-sm font-bold text-gray-900 mb-1">{dept.head}</div>
                  <div className="text-xs text-gray-500 mb-3 h-8 leading-tight">{dept.focus}</div>

                  <div className="space-y-2">
                    {dept.roles.map((role, idx) => (
                      <div key={idx} className="bg-gray-50 p-2 rounded border border-gray-100">
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-xs font-bold text-gray-800">{role.title}</span>
                          {role.tag && (
                            <span className={`text-[8px] px-1 py-0.5 rounded text-white font-bold
                                            ${role.tag === 'Critical' ? 'bg-red-500' :
                                role.tag === 'Revenue' ? 'bg-yellow-500' :
                                  role.tag === 'Risk' ? 'bg-emerald-500' : 'bg-gray-400'}`
                            }>
                              {role.tag}
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-gray-500 leading-tight">{role.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'compensation' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Left: Salary Benchmarks */}
            <div className="lg:col-span-2">
              <h4 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
                <DollarSign className="w-4 h-4 mr-2 text-electric-600" />
                C-Level 薪資行情 (Market Benchmark)
              </h4>
              <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">職位</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">年薪範圍 (TWD)</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">月薪基準</th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">關鍵職能</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {salaryBenchmarks.map((item, idx) => (
                      <tr key={idx} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm font-bold text-gray-900">{item.role}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm text-electric-700 font-bold">{item.range}</div>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap hidden sm:table-cell">
                          <div className="text-xs text-gray-500">{item.monthly}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-xs text-gray-600">{item.note}</div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-2 text-[10px] text-gray-400 italic">
                * 參照標準：外商台灣分公司 (MNC Taiwan) 或 頂級顧問業 (Tier 1 Consulting) 行情。此薪資水平為確保能吸引具備全英文談判與國際賽事營運能力之人才。
              </p>
            </div>

            {/* Right: Budget Validation */}
            <div>
              <h4 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
                <PieChart className="w-4 h-4 mr-2 text-electric-600" />
                預算編列驗證 (Budget Validation)
              </h4>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-4">
                <div className="flex justify-between items-end">
                  <div className="text-xs text-gray-500">2026 核心團隊預估總薪資</div>
                  <div className="text-sm font-bold text-gray-900">~1,280 萬</div>
                </div>
                {/* Mini Bar for Visual */}
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-gray-400 h-2.5 rounded-full" style={{ width: '95%' }}></div>
                </div>

                <div className="flex justify-between items-end">
                  <div className="text-xs text-gray-500">財務模型設定值 (Financial Model)</div>
                  <div className="text-lg font-bold text-electric-600">1,200 萬</div>
                </div>
                {/* Mini Bar for Visual */}
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                  <div className="bg-electric-500 h-2.5 rounded-full" style={{ width: '90%' }}></div>
                </div>

                <div className="mt-4 bg-green-50 p-3 rounded border border-green-100 flex items-start">
                  <CheckCircle2 className="w-4 h-4 text-green-600 mr-2 mt-0.5" />
                  <div className="text-xs text-green-800 leading-snug">
                    <strong>預算合理性驗證：</strong> <br />
                    財務模型中的 1200 萬與市價估算 (1280萬) 相符。
                    <br /><br />
                    差異 80 萬代表創始團隊承諾在第一年接受略低於市價的薪資 (Sweat Equity)，以換取初期現金流穩健。
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Headcount & Cost Table (Always Visible at bottom of Compensation tab, or separate section) */}
        <div className="mt-8 bg-gray-50 rounded-xl p-4 border border-gray-200">
          <div className="flex items-center mb-3">
            <DollarSign className="w-4 h-4 text-gray-600 mr-2" />
            <h4 className="text-sm font-bold text-gray-800">年度人力成本擴張計劃 (Total Salary Projection)</h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {headcountPlan.map((plan, idx) => (
              <div key={idx} className="bg-white p-3 rounded-lg border border-gray-200 shadow-sm">
                <div className="flex justify-between mb-2">
                  <div className="text-lg font-bold text-gray-900">{plan.year}</div>
                  <div className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600 font-medium">{plan.phase}</div>
                </div>
                <div className="text-xl font-bold text-electric-600 mb-1">{formatCompactNumber(plan.cost)}</div>
                <div className="text-xs text-gray-400 border-t border-gray-100 pt-2 mt-1">{plan.note}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default OrgStructure;
