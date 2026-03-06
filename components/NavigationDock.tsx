
import React, { useState, useEffect, useCallback } from 'react';
import { LayoutDashboard, Map, Coins, Briefcase, FileText, Lightbulb, PieChart, Banknote } from 'lucide-react';

const navItems = [
  { id: 'section-vision', label: '投資論點', icon: <Lightbulb className="w-4 h-4" />, number: '1' },
  { id: 'section-why-taiwan', label: '商業模式', icon: <LayoutDashboard className="w-4 h-4" />, number: '2' },
  { id: 'section-roadmap', label: '執行路徑', icon: <Map className="w-4 h-4" />, number: '3' },
  { id: 'section-unit-economics', label: '單位經濟', icon: <PieChart className="w-4 h-4" />, number: '4' },
  { id: 'section-revenue', label: '營收引擎', icon: <Coins className="w-4 h-4" />, number: '5' },
  { id: 'section-ops', label: '組織營運', icon: <Briefcase className="w-4 h-4" />, number: '6' },
  { id: 'section-financials', label: '財務總表', icon: <FileText className="w-4 h-4" />, number: '7' },
  { id: 'section-fundraising', label: '募資計畫', icon: <Banknote className="w-4 h-4" />, number: '8' },
];

const NavigationDock: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('section-vision');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleScroll = useCallback(() => {
    // Progress calculation
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
    setScrollProgress(progress);

    // Active section detection
    const scrollPosition = window.scrollY + 250;
    let currentActive = navItems[0].id;

    for (const item of navItems) {
      const element = document.getElementById(item.id);
      if (element) {
        const { offsetTop } = element;
        if (scrollPosition >= offsetTop) {
          currentActive = item.id;
        }
      }
    }
    setActiveSection(currentActive);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const activeIndex = navItems.findIndex(item => item.id === activeSection);

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40 w-[95%] max-w-2xl no-print">
      {/* Progress Bar */}
      <div className="h-[3px] w-full bg-slate-800/80 rounded-full mb-1.5 overflow-hidden backdrop-blur-sm">
        <div
          className="h-full rounded-full transition-all duration-300 ease-out"
          style={{
            width: `${scrollProgress * 100}%`,
            background: 'linear-gradient(90deg, #22d3ee, #34d399, #a78bfa)',
          }}
        />
      </div>

      {/* Navigation Bar */}
      <div className="bg-slate-900/90 backdrop-blur-xl rounded-2xl shadow-2xl border border-slate-700/50 px-1 py-1.5 flex justify-between items-center relative">
        {/* Active Background Pill (Animated) */}
        <div
          className="absolute top-1.5 bottom-1.5 rounded-xl bg-white/10 border border-white/5 transition-all duration-300 ease-out pointer-events-none"
          style={{
            left: `${(activeIndex / navItems.length) * 100}%`,
            width: `${100 / navItems.length}%`,
          }}
        />

        {navItems.map((item, index) => {
          const isActive = activeSection === item.id;
          const isPast = index < activeIndex;
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-1 rounded-xl transition-all duration-300 w-full relative z-10 group ${isActive
                ? 'text-cyan-400'
                : isPast
                  ? 'text-slate-400 hover:text-slate-200'
                  : 'text-slate-500 hover:text-slate-300'
                }`}
              title={`${item.number}. ${item.label}`}
            >
              {/* Step Number Badge */}
              <div className={`absolute -top-0.5 right-1/2 translate-x-1/2 text-[8px] font-bold transition-all duration-300 ${isActive ? 'text-cyan-400 opacity-100' : 'opacity-0'
                }`}>
                {item.number}/8
              </div>

              <div className={`transition-all duration-300 ${isActive ? 'scale-110 -translate-y-0.5' : 'group-hover:scale-105'}`}>
                {item.icon}
              </div>

              <span className={`text-[9px] mt-0.5 font-semibold tracking-tight transition-all duration-300 ${isActive ? 'opacity-100 max-h-4' : 'opacity-0 max-h-0 overflow-hidden'
                }`}>
                {item.label}
              </span>

              {/* Active Dot Indicator */}
              {isActive && (
                <div className="absolute -bottom-0.5 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_6px_rgba(34,211,238,0.8)]" />
              )}

              {/* Past Checkmark */}
              {isPast && (
                <div className="absolute -top-0.5 right-1 w-1.5 h-1.5 bg-emerald-500/60 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default NavigationDock;
