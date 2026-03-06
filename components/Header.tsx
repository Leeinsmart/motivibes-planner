
import React from 'react';
import { Zap } from 'lucide-react';
import DownloadReportButton from './DownloadReportButton';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50 transition-all duration-300 no-print-sticky">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 bg-gradient-to-br from-electric-600 to-electric-800 p-2 rounded-lg shadow-sm">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div className="ml-3">
              <h1 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center">
                MOTIVIBES
                <span className="ml-2 text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full border border-gray-200 hidden sm:inline-block">
                  Confidential
                </span>
              </h1>
              <p className="text-xs text-electric-600 font-bold uppercase tracking-wider">
                Formula E Taiwan Operations
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <DownloadReportButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
