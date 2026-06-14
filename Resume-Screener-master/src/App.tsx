import { useState } from 'react';
import { Sparkles /*, BrainCircuit, Activity, Settings2*/ } from 'lucide-react';
import { SettingsModal } from './components/SettingsModal';
import { EvaluationForm } from './components/EvaluationForm';
import { ResultsView } from './components/ResultsView';
import type { EvaluationResult } from './components/ResultsView';
import { extractTextFromPDF } from './lib/pdfParser';
import { matchKeywords } from './lib/keywordMatcher';
import { evaluateWithAI } from './lib/aiService';
import './App.css';

function App() {
  const [useAI /*, setUseAI*/] = useState(false); // default off to prevent friction
  const [showSettings, setShowSettings] = useState(false);
  const [apiKey, setApiKey] = useState(localStorage.getItem('openai_api_key') || '');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<EvaluationResult | null>(null);

  const handleSaveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('openai_api_key', key);
  };

  const handleEvaluate = async (jd: string, file: File) => {
    setIsLoading(true);
    setResult(null);
    try {
      if (useAI && !apiKey) {
        alert("Please set your OpenAI API key in settings first.");
        setShowSettings(true);
        setIsLoading(false);
        return;
      }

      const pdfUrl = URL.createObjectURL(file);
      // Extract PDF
      const resumeText = await extractTextFromPDF(file);

      let finalResult;
      if (useAI) {
        finalResult = await evaluateWithAI(jd, resumeText, apiKey);
      } else {
        finalResult = matchKeywords(jd, resumeText);
      }

      setResult({ ...finalResult, resumeText, pdfUrl });
    } catch (err: any) {
      alert("Error: " + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app-container animate-fade-in" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {showSettings && (
        <SettingsModal 
          apiKey={apiKey} 
          setApiKey={handleSaveApiKey} 
          onClose={() => setShowSettings(false)} 
        />
      )}

      <header className="flex-between glass" style={{ marginBottom: '3rem', padding: '16px 32px', borderRadius: '100px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div className="flex-center" style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--accent-color)' }}>
            <Sparkles size={20} color="white" />
          </div>
          <h1 style={{ fontSize: '1.5rem', margin: 0 }}>Resume Screener</h1>
        </div>
        
        {/* AI Features commented out for later use
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className="flex-center" style={{ padding: '6px 8px', gap: '8px', background: 'rgba(0,0,0,0.2)', borderRadius: '100px', border: '1px solid var(--surface-border)' }}>
            <span style={{ fontSize: '0.85rem', color: useAI ? 'var(--text-primary)' : 'var(--text-secondary)', paddingLeft: '8px', fontWeight: 500 }}>AI Analysis</span>
            <button 
              className={`btn ${useAI ? 'btn-primary' : 'btn-secondary'}`}
              style={{ borderRadius: '100px', padding: '6px 12px', fontSize: '0.85rem' }}
              onClick={() => setUseAI(!useAI)}
            >
              {useAI ? <BrainCircuit size={14} /> : <Activity size={14} />}
              {useAI ? 'ON' : 'OFF'}
            </button>
          </div>
          
          <button 
            className="btn btn-secondary flex-center" 
            style={{ width: '40px', height: '40px', padding: 0, borderRadius: '50%' }} 
            onClick={() => setShowSettings(true)}
            aria-label="Settings"
          >
            <Settings2 size={18} />
          </button>
        </div>
        */}
      </header>

      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {!result ? (
          <EvaluationForm onEvaluate={handleEvaluate} isLoading={isLoading} />
        ) : (
          <ResultsView result={result} onReset={() => setResult(null)} />
        )}
      </main>
    </div>
  );
}

export default App;
