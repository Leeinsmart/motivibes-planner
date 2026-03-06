
import React, { useState, useEffect } from 'react';
import { YearlyFinancials } from '../types';
import { calculateMetrics, formatCurrency, formatCompactNumber } from '../utils/formatters';
import { Info } from 'lucide-react';

interface FinancialTableProps {
  data: YearlyFinancials[];
  onUpdate: (updatedData: YearlyFinancials[]) => void;
}

// Internal component to handle compact display (30M) vs editing (30000000)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const MoneyInput = ({ value, onChange }: { value: number, onChange: (val: number) => void }) => {
  const [isFocused, setIsFocused] = useState(false);
  const [localValue, setLocalValue] = useState(formatCompactNumber(value));

  // Sync with prop value when not focused to keep "30M" up to date
  useEffect(() => {
    if (!isFocused) {
      setLocalValue(formatCompactNumber(value));
    }
  }, [value, isFocused]);

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    // On focus, show the clean number string for easy editing
    setLocalValue(value.toString());
    e.target.select();
  };

  const handleBlur = () => {
    setIsFocused(false);
    // On blur, the useEffect will trigger and re-format to "30M"
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalValue(val);

    // Parse shortcuts: k=1000, m=1000000, b=1000000000
    const cleanValue = val.toLowerCase().replace(/,/g, '').trim();
    let multiplier = 1;
    if (cleanValue.endsWith('k')) multiplier = 1000;
    else if (cleanValue.endsWith('m')) multiplier = 1000000;
    else if (cleanValue.endsWith('b')) multiplier = 1000000000;

    const num = parseFloat(cleanValue.replace(/[kmb]/g, ''));

    if (!isNaN(num)) {
      onChange(num * multiplier);
    } else if (cleanValue === '' || cleanValue === '-') {
      onChange(0); // Temporary zero for empty input
    }
  };

  return (
    <input
      type="text"
      value={localValue}
      onChange={handleChange}
      onFocus={handleFocus}
      onBlur={handleBlur}
      className="w-full bg-transparent border-b border-transparent hover:border-gray-300 focus:border-electric-500 focus:outline-none text-right font-mono transition-all text-xs sm:text-sm"
    />
  );
};

const FinancialTable: React.FC<FinancialTableProps> = ({ data, onUpdate }) => {
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const handleInputChange = (
    yearIndex: number,
    category: 'revenues' | 'cogs' | 'opex',
    fieldId: string,
    newValue: number
  ) => {
    const updatedData = [...data];

    // Type assertion hack to access dynamic property safely
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const categoryObj = updatedData[yearIndex][category] as Record<string, any>;

    // Find key by field ID since we don't know the exact key name
    const key = Object.keys(categoryObj).find(k => categoryObj[k].id === fieldId);

    if (key) {
      categoryObj[key] = {
        ...categoryObj[key],
        value: newValue
      };
      onUpdate(updatedData);
    }
  };

  const renderRow = (
    label: string,
    category: 'revenues' | 'cogs' | 'opex',
    itemKey: string,
    isTotal: boolean = false
  ) => {
    return (
      <tr className={`group hover:bg-gray-50 transition-colors ${isTotal ? 'bg-gray-100 font-bold' : 'border-b border-gray-100'}`}>
        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-700 bg-white group-hover:bg-gray-50 border-r border-gray-100">
          <div className="flex items-center font-medium truncate" title={label}>
            {label}
          </div>
        </td>
        {data.map((yearData, idx) => {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const item = (yearData[category] as any)[itemKey];
          return (
            <td key={yearData.year} className="px-2 py-3 whitespace-nowrap text-sm text-gray-900">
              <div className="flex items-center justify-end relative">
                <MoneyInput
                  value={item.value}
                  onChange={(val) => handleInputChange(idx, category, item.id, val)}
                />
                {item.description && (
                  <div className="ml-1 relative group/tooltip">
                    <Info
                      className="w-3 h-3 text-gray-300 hover:text-electric-500 cursor-help transition-colors"
                      onMouseEnter={() => setActiveTooltip(`${yearData.year}-${item.id}`)}
                      onMouseLeave={() => setActiveTooltip(null)}
                    />
                    {activeTooltip === `${yearData.year}-${item.id}` && (
                      <div className="absolute bottom-full right-0 mb-2 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl z-50 text-left leading-relaxed border border-gray-700 whitespace-normal">
                        {item.description}
                        <div className="absolute top-full right-1.5 border-4 border-transparent border-t-gray-900"></div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </td>
          );
        })}
      </tr>
    );
  };

  // Calculations for totals rows
  const getTotals = (type: 'revenue' | 'cogs' | 'opex') => {
    return data.map(year => {
      const metrics = calculateMetrics(year);
      if (type === 'revenue') return metrics.totalRevenue;
      if (type === 'cogs') return metrics.totalCOGS;
      return metrics.totalOpEx;
    });
  };

  const getMetrics = (key: keyof import('../types').FinancialMetrics) => {
    return data.map(year => calculateMetrics(year)[key]);
  }

  return (
    <div className="bg-white shadow-xl rounded-2xl overflow-hidden border border-gray-100">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 table-fixed">
          {/* Reduced Column Widths further to fit 5 years better in PDF with short numbers */}
          <colgroup>
            <col className="w-[240px]" /> {/* Item Name */}
            <col className="w-[100px]" /> {/* Years - Reduced to 100px due to '30M' format */}
            <col className="w-[100px]" />
            <col className="w-[100px]" />
            <col className="w-[100px]" />
            <col className="w-[100px]" />
          </colgroup>
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-4 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider bg-gray-50 border-r border-gray-200">
                項目 (Item)
              </th>
              {data.map(year => (
                <th key={year.year} scope="col" className="px-2 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">
                  {year.yearLabel.split(' ')[0]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {/* REVENUE SECTION */}
            <tr className="bg-electric-50/50">
              <td colSpan={data.length + 1} className="px-4 py-2 text-xs font-bold text-electric-800 uppercase tracking-wider border-b border-electric-100">
                營業收入 (Revenues)
              </td>
            </tr>
            {renderRow('週六賽事門票 (Sat Race)', 'revenues', 'feTicketSales')}
            {renderRow('週五演唱會 (Fri Concert)', 'revenues', 'annualConcert')}
            {renderRow('FE 贊助 & 版權 (Sponsorship)', 'revenues', 'feSponsorship')}
            {renderRow('賽車學院 (Racing Academy)', 'revenues', 'academy')}
            {renderRow('VVIP 海外旅程 (VVIP Trip)', 'revenues', 'vvipTrip')}
            {renderRow('周邊商品 (Merchandise)', 'revenues', 'merchandise')}
            {renderRow('科技高峰會 (Tech Summit)', 'revenues', 'techSummit')}
            {renderRow('E-Village 嘉年華 (Festival)', 'revenues', 'eVillage')}

            <tr className="bg-gray-100 font-bold">
              <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">總營收 (Total Revenue)</td>
              {getTotals('revenue').map((val, i) => (
                <td key={i} className="px-2 py-3 text-right text-electric-700 font-mono text-sm">{formatCompactNumber(val)}</td>
              ))}
            </tr>

            {/* COGS SECTION */}
            <tr className="bg-red-50/50">
              <td colSpan={data.length + 1} className="px-4 py-2 text-xs font-bold text-red-800 uppercase tracking-wider border-y border-red-100 mt-4">
                營業成本 (COGS)
              </td>
            </tr>
            {renderRow('FE 授權權利金 (License Fee)', 'cogs', 'feLicense')}
            {renderRow('大巨蛋場租 (僅週五演唱會)', 'cogs', 'domeRent')}
            {renderRow('演唱會製作費 (Concert Prod.)', 'cogs', 'concertCost')}
            {renderRow('賽事營運成本 (Race Ops)', 'cogs', 'eventOps')}
            {renderRow('學院成本 (Academy Cost)', 'cogs', 'academyOps')}
            {renderRow('VVIP 旅程成本 (VVIP Cost)', 'cogs', 'vvipOps')}
            {renderRow('商品成本 (Merch Cost)', 'cogs', 'merchandiseCost')}

            <tr className="bg-gray-100 font-bold">
              <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">總營業成本 (Total COGS)</td>
              {getTotals('cogs').map((val, i) => (
                <td key={i} className="px-2 py-3 text-right text-red-700 font-mono text-sm">{formatCompactNumber(val)}</td>
              ))}
            </tr>

            {/* GROSS PROFIT */}
            <tr className="bg-indigo-50 font-bold border-t-2 border-indigo-100">
              <td className="px-4 py-3 text-sm text-indigo-900 border-r border-indigo-200">營業毛利 (Gross Profit)</td>
              {getMetrics('grossProfit').map((val, i) => (
                <td key={i} className="px-2 py-3 text-right text-indigo-700 font-mono text-sm">{formatCompactNumber(val)}</td>
              ))}
            </tr>

            {/* OPEX SECTION */}
            <tr className="bg-orange-50/50">
              <td colSpan={data.length + 1} className="px-4 py-2 text-xs font-bold text-orange-800 uppercase tracking-wider border-y border-orange-100 mt-4">
                營業費用 (OpEx)
              </td>
            </tr>
            {renderRow('行銷推廣 (Marketing)', 'opex', 'marketing')}
            {renderRow('人事薪資 (Salaries)', 'opex', 'salaries')}
            {renderRow('行政雜支 (Admin)', 'opex', 'adminAndLegal')}
            {renderRow('財務成本 (Interest)', 'opex', 'financialCosts')}

            <tr className="bg-gray-100 font-bold">
              <td className="px-4 py-3 text-sm text-gray-900 border-r border-gray-200">總營業費用 (Total OpEx)</td>
              {getTotals('opex').map((val, i) => (
                <td key={i} className="px-2 py-3 text-right text-orange-700 font-mono text-sm">{formatCompactNumber(val)}</td>
              ))}
            </tr>

            {/* NET INCOME */}
            <tr className="bg-gray-900 text-white font-bold text-lg border-t-4 border-gray-600">
              <td className="px-4 py-4 shadow-[2px_0_5px_-2px_rgba(255,255,255,0.1)]">稅前淨利 (Net Income)</td>
              {getMetrics('netIncome').map((val, i) => (
                <td key={i} className={`px-2 py-4 text-right font-mono text-base ${val >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {formatCompactNumber(val)}
                </td>
              ))}
            </tr>
            <tr className="bg-gray-800 text-gray-300 font-medium text-sm">
              <td className="px-4 py-2">淨利率 (Net Margin)</td>
              {getMetrics('netMargin').map((val, i) => (
                <td key={i} className="px-2 py-2 text-right font-mono text-xs">
                  {val.toFixed(1)}%
                </td>
              ))}
            </tr>

          </tbody>
        </table>
      </div>
      <div className="bg-gray-50 px-6 py-4 text-xs text-gray-500 border-t border-gray-200 flex justify-between items-center">
        <p>備註：總表數字使用簡寫 (例: 30M = 3000萬)。點擊數字可進行編輯，支援輸入 'k', 'm', 'b'。</p>
        <p>匯率假設：1 EUR = 35 TWD</p>
      </div>
    </div>
  );
};

export default FinancialTable;
