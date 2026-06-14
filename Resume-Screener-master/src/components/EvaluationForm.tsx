import { useCallback, useState } from 'react';
import type { DragEvent, ChangeEvent } from 'react';
import { UploadCloud, FileText, CheckCircle2, Sparkles } from 'lucide-react';

interface EvaluationFormProps {
  onEvaluate: (jd: string, file: File) => void;
  isLoading: boolean;
}

export function EvaluationForm({ onEvaluate, isLoading }: EvaluationFormProps) {
  const [jd, setJd] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrag = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setIsDragging(true);
    } else if (e.type === 'dragleave') {
      setIsDragging(false);
    }
  }, []);

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type === 'application/pdf') {
        setFile(droppedFile);
      } else {
        alert('Please upload a PDF file.');
      }
    }
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  return (
    <div className="glass glass-card animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div>
        <h3 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FileText size={20} color="var(--accent-color)" />
          Job Description
        </h3>
        <textarea 
          className="input" 
          rows={6} 
          placeholder="Paste the full job description here..."
          value={jd}
          onChange={(e) => setJd(e.target.value)}
          style={{ resize: 'vertical' }}
        />
      </div>

      <div>
        <h3 style={{ marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <UploadCloud size={20} color="var(--accent-color)" />
          Candidate Resume (PDF)
        </h3>
        <div 
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          style={{
            border: `2px dashed ${isDragging ? 'var(--accent-color)' : 'var(--surface-border)'}`,
            borderRadius: '12px',
            padding: '40px 20px',
            textAlign: 'center',
            background: isDragging ? 'rgba(59, 130, 246, 0.05)' : 'rgba(0,0,0,0.1)',
            transition: 'var(--transition)',
            cursor: 'pointer'
          }}
          onClick={() => document.getElementById('file-upload')?.click()}
        >
          <input 
            id="file-upload" 
            type="file" 
            accept="application/pdf" 
            style={{ display: 'none' }} 
            onChange={handleFileChange}
          />
          {file ? (
            <div className="flex-center" style={{ flexDirection: 'column', gap: '12px' }}>
              <div className="flex-center" style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.1)' }}>
                <CheckCircle2 color="var(--success-color)" size={24} />
              </div>
              <p style={{ color: 'var(--text-primary)', margin: 0, fontWeight: 500 }}>{file.name}</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Click or drag to replace</p>
            </div>
          ) : (
            <div className="flex-center" style={{ flexDirection: 'column', gap: '12px' }}>
              <UploadCloud size={32} color="var(--text-secondary)" />
              <p style={{ color: 'var(--text-primary)', margin: 0 }}>Drag & drop your PDF here</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>or click to browse files</p>
            </div>
          )}
        </div>
      </div>

      <button 
        className="btn btn-primary" 
        style={{ padding: '16px', fontSize: '1.1rem', marginTop: '8px' }}
        disabled={!jd.trim() || !file || isLoading}
        onClick={() => onEvaluate(jd, file!)}
      >
        <Sparkles size={20} />
        {isLoading ? 'Analyzing Fit...' : 'Evaluate Candidate'}
      </button>
    </div>
  );
}
