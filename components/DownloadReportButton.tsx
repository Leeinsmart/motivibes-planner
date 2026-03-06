
import React, { useState } from 'react';
import { Download, FileText, Loader2, CheckCircle, MonitorPlay } from 'lucide-react';

// Declare html2pdf for TypeScript since it's loaded via CDN
declare const html2pdf: any;

const DownloadReportButton: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const handleDownload = async () => {
    setIsGenerating(true);
    
    // 1. Prepare DOM
    document.body.classList.add('pdf-mode');
    
    // Increased delay to ensure Recharts and layout fully reflow to the new width
    await new Promise(resolve => setTimeout(resolve, 1000));

    const element = document.getElementById('root'); 
    
    // 16:9 Aspect Ratio Setup
    // Standard A4 width is 297mm.
    // For 16:9, Height should be 297 / (16/9) = ~167mm.
    // This creates a "Presentation Slide" feel.
    const opt = {
      margin:       [10, 8, 10, 8], // top, left, bottom, right (mm) - slightly tighter margins
      filename:     `Motivibes_Presentation_Deck_${new Date().toISOString().split('T')[0]}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { 
          scale: 2, 
          useCORS: true, 
          logging: false,
          scrollY: 0, // Help with scrolling issues
      }, 
      jsPDF:        { 
          unit: 'mm', 
          format: [297, 167], // CUSTOM 16:9 FORMAT (Width, Height)
          orientation: 'landscape' 
      },
      // The 'avoid-all' mode combined with our CSS classes (.pdf-avoid-break) 
      // is what prevents cutting headers or charts in half.
      pagebreak:    { mode: ['avoid-all', 'css', 'legacy'] }
    };

    try {
        if (typeof html2pdf !== 'undefined') {
            await html2pdf().set(opt).from(element).save();
            setIsComplete(true);
            setTimeout(() => setIsComplete(false), 3000);
        } else {
            window.print();
        }
    } catch (e) {
        console.error('PDF Generation failed:', e);
        alert('PDF 生成失敗，將切換至瀏覽器列印模式。');
        window.print();
    } finally {
        document.body.classList.remove('pdf-mode');
        setIsGenerating(false);
    }
  };

  return (
    <button
      onClick={handleDownload}
      disabled={isGenerating}
      className={`group relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium rounded-lg transition-all duration-300 shadow-md hover:shadow-xl border no-print
        ${isGenerating 
            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' 
            : isComplete
                ? 'bg-green-600 text-white border-green-700'
                : 'bg-gray-900 text-white border-gray-700 hover:bg-electric-600 hover:border-electric-500'
        }`}
      title="下載 16:9 簡報格式 PDF"
    >
      {isGenerating ? (
        <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            <span>生成簡報中...</span>
        </>
      ) : isComplete ? (
        <>
            <CheckCircle className="w-4 h-4 mr-2" />
            <span>下載完成</span>
        </>
      ) : (
        <>
            <MonitorPlay className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
            <span>匯出簡報 (16:9 PDF)</span>
        </>
      )}
    </button>
  );
};

export default DownloadReportButton;
