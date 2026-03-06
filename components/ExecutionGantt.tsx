
import React from 'react';
import { Flag, Hammer, DollarSign, Megaphone, Calendar, CheckCircle2 } from 'lucide-react';

const ExecutionGantt: React.FC = () => {
  // Timeline setup: 3 Years * 4 Quarters = 12 Slots
  // Updated schedule:
  // 2026 Q4: City Confirm
  // 2027 Q1: Launch Event (Feb)
  // 2027 Q2: Track Map Confirm (May)
  // 2028 Q3: Race 1
  const quarters = [
    { year: 2026, q: 'Q1', label: '' }, { year: 2026, q: 'Q2', label: '評估' }, { year: 2026, q: 'Q3', label: '談判' }, { year: 2026, q: 'Q4', label: '城市定案' },
    { year: 2027, q: 'Q1', label: '發布(2月)' }, { year: 2027, q: 'Q2', label: '賽道(5月)' }, { year: 2027, q: 'Q3', label: '工程' }, { year: 2027, q: 'Q4', label: '售票' },
    { year: 2028, q: 'Q1', label: '完工' }, { year: 2028, q: 'Q2', label: '' }, { year: 2028, q: 'Q3', label: '賽事' }, { year: 2028, q: 'Q4', label: '' },
  ];

  const tracks = [
    {
      id: 'milestones',
      title: '關鍵里程碑 (Key Milestones)',
      icon: <Flag className="w-4 h-4 text-red-500" />,
      items: [
        { name: '確定主辦城市 (City LOI)', start: 3, duration: 1, color: 'bg-gray-800', type: 'Corp' }, // 2026 Dec
        { name: '發布會 (Launch Event)', start: 4, duration: 1, color: 'bg-purple-600', type: 'Event' }, // 2027 Feb
        { name: '確定賽道圖 (Track Map)', start: 5, duration: 1, color: 'bg-red-600', type: 'License' }, // 2027 May
        { name: 'Formula E 台灣站 (Main Event)', start: 10, duration: 1, color: 'bg-electric-600', type: 'Race' }, // 2028 Q3
      ]
    },
    {
      id: 'engineering',
      title: '賽道工程與合規 (Engineering & Compliance)',
      icon: <Hammer className="w-4 h-4 text-orange-500" />,
      items: [
        { name: '可行性評估 (Feasibility Study)', start: 1, duration: 2, color: 'bg-orange-300', type: 'Study' },
        { name: 'FIA 賽道認證 (Homologation)', start: 4, duration: 2, color: 'bg-orange-400', type: 'Design' }, // Align with May 2027
        { name: '土木工程施工 (CAPEX Deployment)', start: 6, duration: 3, color: 'bg-orange-500', type: 'Const' },
        { name: 'FIA 最終路檢 (Final Inspection)', start: 9, duration: 1, color: 'bg-orange-600', type: 'Check' },
      ]
    },
    {
      id: 'commercial',
      title: '商務開發與資本運作 (Commercial & Capital)',
      icon: <DollarSign className="w-4 h-4 text-green-500" />,
      items: [
        { name: '天使輪募資 (Seed Round)', start: 4, duration: 2, color: 'bg-green-400', type: 'Fund' }, // Post Launch
        { name: '冠名贊助招商 (Title Sponsor)', start: 5, duration: 4, color: 'bg-yellow-500', type: 'Sales' },
        { name: '超早鳥售票 (Early Bird)', start: 7, duration: 2, color: 'bg-blue-400', type: 'Ticket' },
        { name: '正式售票 (General Admission)', start: 9, duration: 2, color: 'bg-blue-600', type: 'Ticket' },
      ]
    },
    {
      id: 'marketing',
      title: '市場行銷與公關 (Marketing & PR)',
      icon: <Megaphone className="w-4 h-4 text-pink-500" />,
      items: [
        { name: '發布會造勢 (PR Campaign)', start: 3, duration: 2, color: 'bg-pink-400', type: 'Promo' },
        { name: 'City Takeover (Activation)', start: 9, duration: 2, color: 'bg-pink-600', type: 'Promo' },
      ]
    }
  ];

  return (
    <div className="bg-slate-900 shadow-xl rounded-2xl overflow-hidden border border-slate-700/50 mt-8">
      <div className="px-6 py-5 border-b border-slate-700/50 bg-slate-800 flex items-center justify-between">
        <div className="flex items-center">
          <Calendar className="h-6 w-6 text-emerald-400 mr-3" />
          <div>
            <h3 className="text-lg font-bold text-white tracking-tight">執行路徑與甘特圖 (Execution Roadmap)</h3>
            <p className="text-xs text-slate-400">{"2026 談判期 (Negotiation) -> 2027 籌備期 (Preparation) -> 2028 落地期 (Execution)"}</p>
          </div>
        </div>
        <div className="flex items-center text-xs text-slate-300 bg-slate-900/50 px-3 py-1 rounded border border-slate-700">
          <div className="w-2 h-2 rounded-full bg-cyan-500 mr-2"></div>
          關鍵節點：2026/12 城市 LOI, 2027/05 賽道定案
        </div>
      </div>

      <div className="p-6 overflow-x-auto">
        <div className="min-w-[800px]">
          {/* Timeline Header */}
          <div className="grid grid-cols-12 gap-1 mb-4 border-b border-slate-700/50 pb-2">
            {quarters.map((q, idx) => (
              <div key={idx} className="text-center">
                <div className={`text-xs font-bold ${q.year === 2026 ? 'text-slate-200' : 'text-slate-500'}`}>
                  {q.year} {q.q}
                </div>
                {q.label && <div className="text-[10px] text-cyan-400 mt-1 font-bold">{q.label}</div>}
              </div>
            ))}
          </div>

          {/* Gantt Rows */}
          <div className="space-y-6">
            {tracks.map((track) => {
              // --- Row packing: assign each item to the first row where it doesn't overlap ---
              const rows: { start: number; end: number }[][] = [];
              const itemRows: number[] = [];

              track.items.forEach((item) => {
                const itemEnd = item.start + item.duration;
                let placed = false;
                for (let r = 0; r < rows.length; r++) {
                  const hasConflict = rows[r].some(
                    (existing) => item.start < existing.end && itemEnd > existing.start
                  );
                  if (!hasConflict) {
                    rows[r].push({ start: item.start, end: itemEnd });
                    itemRows.push(r);
                    placed = true;
                    break;
                  }
                }
                if (!placed) {
                  rows.push([{ start: item.start, end: itemEnd }]);
                  itemRows.push(rows.length - 1);
                }
              });

              const rowCount = Math.max(rows.length, 1);
              const rowHeight = 32; // px per row
              const trackHeight = rowCount * rowHeight + 16; // padding

              return (
                <div key={track.id} className="relative">
                  {/* Track Label */}
                  <div className="flex items-center mb-2">
                    {track.icon}
                    <span className="text-sm font-bold text-slate-200 ml-2 tracking-tight">{track.title}</span>
                  </div>

                  {/* Track Grid Background */}
                  <div className="relative bg-slate-800/50 rounded-lg border border-slate-700/50" style={{ height: `${trackHeight}px` }}>
                    {/* Vertical Grid Lines */}
                    <div className="absolute inset-0 grid grid-cols-12 gap-1 pointer-events-none">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div key={i} className={`border-r border-slate-700/30 h-full ${i % 4 === 3 ? 'border-r-slate-600/50 border-r-2' : ''}`}></div>
                      ))}
                    </div>

                    {/* Task Bars */}
                    {track.items.map((item, idx) => {
                      const row = itemRows[idx];
                      const topOffset = 8 + row * rowHeight; // 8px initial padding + row offset
                      return (
                        <div
                          key={idx}
                          className={`absolute h-7 rounded-md shadow-sm flex items-center justify-center px-2 text-white text-[10px] font-bold cursor-pointer hover:brightness-110 transition-all z-10 overflow-hidden whitespace-nowrap ${item.color}`}
                          style={{
                            left: `${(item.start / 12) * 100}%`,
                            width: `${(item.duration / 12) * 100}%`,
                            top: `${topOffset}px`,
                            marginLeft: '2px',
                            marginRight: '2px'
                          }}
                          title={`${item.name}`}
                        >
                          {item.name}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer Legend */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-700/50 pt-4">
            <div className="bg-rose-900/20 p-3 rounded border border-rose-500/30 flex items-start">
              <CheckCircle2 className="w-4 h-4 text-rose-400 mr-2 mt-0.5" />
              <div className="text-xs text-rose-200">
                <strong className="text-rose-400">合規死線 (Compliance Deadline)：</strong> 必須於 2027 年 5 月提交定案賽道圖予 FIA，以確保後續 12 個月之工程與認證期 (Lead Time)。
              </div>
            </div>
            <div className="bg-cyan-900/20 p-3 rounded border border-cyan-500/30 flex items-start">
              <CheckCircle2 className="w-4 h-4 text-cyan-400 mr-2 mt-0.5" />
              <div className="text-xs text-cyan-200">
                <strong className="text-cyan-400">政治與法規節點 (Regulatory Node)：</strong> 2026 年 12 月需取得主辦城市意向書 (LOI)，為 2027 年 2 月發布會提供法規背書。
              </div>
            </div>
            <div className="bg-emerald-900/20 p-3 rounded border border-emerald-500/30 flex items-start">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 mr-2 mt-0.5" />
              <div className="text-xs text-emerald-200">
                <strong className="text-emerald-400">資本市場催化劑 (Catalyst)：</strong> 發布會定於 2027 年 2 月，旨在極大化媒體聲量 (Media Value)，並啟動天使輪募資 (Seed Round)。
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExecutionGantt;
