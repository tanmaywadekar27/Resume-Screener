import { CheckCircle2, AlertCircle, RefreshCw, FileText } from 'lucide-react';
import { useCallback, useState } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

// Provide local worker for PDF.js inside Vite
pdfjs.GlobalWorkerOptions.workerSrc = pdfWorker;

export interface EvaluationResult {
  score: number;
  matchingStrengths: string[];
  missingSkills: string[];
  matchedKeywords: string[];
  verdict: string;
  resumeText: string;
  pdfUrl?: string;
}

interface ResultsViewProps {
  result: EvaluationResult;
  onReset: () => void;
}

function PDFViewerWithHighlights({ fileUrl, keywords }: { fileUrl: string; keywords: string[] }) {
  const [numPages, setNumPages] = useState<number>();

  function onDocumentLoadSuccess({ numPages }: { numPages: number }): void {
    setNumPages(numPages);
  }

  const textRenderer = useCallback((textItem: any) => {
    const text = textItem.str;
    if (!keywords || keywords.length === 0 || !text) return text;
    
    // Regex matching logic
    const sortedKeywords = [...keywords].sort((a, b) => b.length - a.length);
    const escapedKeywords = sortedKeywords.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regexPattern = new RegExp(`(${escapedKeywords.join('|')})`, 'gi');
    
    const parts = text.split(regexPattern);

    return parts.map((part: string) => {
      const isMatch = sortedKeywords.some(k => k.toLowerCase() === part.toLowerCase());
      if (isMatch) {
        return `<mark style="background-color: rgba(16, 185, 129, 0.4); color: transparent; border-radius: 2px;">${part}</mark>`;
      }
      return part;
    }).join('');
  }, [keywords]);

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Document file={fileUrl} onLoadSuccess={onDocumentLoadSuccess}>
        {Array.from(new Array(numPages || 0), (_, index) => (
          <div key={`page_${index + 1}`} style={{ marginBottom: '16px', boxShadow: '0 4px 12px rgba(0,0,0,0.15)', borderRadius: '4px', overflow: 'hidden' }}>
             <Page 
                pageNumber={index + 1} 
                customTextRenderer={textRenderer}
                renderTextLayer={true}
                renderAnnotationLayer={false}
                width={450} 
             />
          </div>
        ))}
      </Document>
    </div>
  );
}

export function ResultsView({ result, onReset }: ResultsViewProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'var(--success-color)';
    if (score >= 50) return 'var(--warning-color)';
    return 'var(--error-color)';
  };

  const scoreColor = getScoreColor(result.score);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', alignItems: 'start' }}>
      {/* Left side: Evaluation Results */}
      <div className="glass glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <div className="flex-between" style={{ paddingBottom: '24px', borderBottom: '1px solid var(--surface-border)' }}>
          <div>
            <h2 style={{ margin: 0 }}>Evaluation Complete</h2>
            <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>{result.verdict}</p>
          </div>
          
          <div className="flex-center" style={{ position: 'relative', width: '100px', height: '100px', flexShrink: 0 }}>
            <svg width="100" height="100" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
              <circle 
                cx="50" cy="50" r="40" 
                fill="none" 
                stroke={scoreColor} 
                strokeWidth="8" 
                strokeDasharray={`${251.2 * (result.score / 100)} 251.2`}
                strokeLinecap="round"
                transform="rotate(-90 50 50)"
                style={{ transition: 'stroke-dasharray 1s ease-out' }}
              />
            </svg>
            <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 700, color: scoreColor }}>{result.score}</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px' }}>
          <div style={{ background: 'rgba(16, 185, 129, 0.05)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.15)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--success-color)' }}>
              <CheckCircle2 size={18} /> Strengths / Matches
            </h4>
            <ul style={{ marginTop: '16px', paddingLeft: '24px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
              {result.matchingStrengths.length > 0 ? result.matchingStrengths.map((s, i) => (
                <li key={i} style={{ marginBottom: '8px' }}>{s}</li>
              )) : <li style={{ color: 'var(--text-secondary)' }}>No specific strengths identified.</li>}
            </ul>
          </div>

          <div style={{ background: 'rgba(239, 68, 68, 0.05)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(239, 68, 68, 0.15)' }}>
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--error-color)' }}>
              <AlertCircle size={18} /> Missing Skills / Gaps
            </h4>
            <ul style={{ marginTop: '16px', paddingLeft: '24px', color: 'var(--text-primary)', lineHeight: 1.6 }}>
              {result.missingSkills.length > 0 ? result.missingSkills.map((s, i) => (
                <li key={i} style={{ marginBottom: '8px' }}>{s}</li>
              )) : <li style={{ color: 'var(--text-secondary)' }}>No critical gaps identified.</li>}
            </ul>
          </div>
        </div>

        <div className="flex-center" style={{ paddingTop: '16px' }}>
           <button className="btn btn-secondary" onClick={onReset} style={{ width: '100%' }}>
             <RefreshCw size={16} /> Evaluate Another
           </button>
        </div>
      </div>

      {/* Right side: Native Highlighted PDF Preview */}
      <div className="glass glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxHeight: '650px', height: '100%' }}>
        <div className="flex-between" style={{ paddingBottom: '16px', borderBottom: '1px solid var(--surface-border)' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem' }}>
            <FileText size={18} color="var(--accent-color)" />
            Resume Preview
          </h3>
          
          <span style={{ fontSize: '0.8rem', color: 'var(--success-color)', background: 'rgba(16, 185, 129, 0.1)', padding: '4px 8px', borderRadius: '4px' }}>
            {result.matchedKeywords?.length || 0} Matches Highlighted
          </span>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }} className="custom-scrollbar">
           {result.pdfUrl && (
             <PDFViewerWithHighlights fileUrl={result.pdfUrl} keywords={result.matchedKeywords || []} />
           )}
        </div>
      </div>
    </div>
  );
}
