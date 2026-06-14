import { useState } from 'react';
import { X, Key, Save } from 'lucide-react';

interface SettingsModalProps {
  onClose: () => void;
  apiKey: string;
  setApiKey: (key: string) => void;
}

export function SettingsModal({ onClose, apiKey, setApiKey }: SettingsModalProps) {
  const [localKey, setLocalKey] = useState(apiKey);

  const handleSave = () => {
    setApiKey(localKey);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.6)',
      backdropFilter: 'blur(4px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div className="glass glass-card animate-fade-in" style={{ width: '400px', maxWidth: '90%' }}>
        <div className="flex-between" style={{ marginBottom: '24px' }}>
          <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Key size={20} color="var(--accent-color)" />
            AI Settings
          </h3>
          <button className="btn btn-secondary" style={{ padding: '4px', borderRadius: '50%' }} onClick={onClose} aria-label="Close Settings">
            <X size={16} />
          </button>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>OpenAI API Key</label>
          <input 
            type="password" 
            className="input" 
            placeholder="sk-..." 
            value={localKey}
            onChange={(e) => setLocalKey(e.target.value)}
          />
          <p style={{ fontSize: '0.85rem', marginTop: '8px', color: 'var(--text-secondary)' }}>
            Stored locally in your browser to evaluate candidates via AI.
          </p>
        </div>

        <button className="btn btn-primary" style={{ width: '100%', padding: '12px' }} onClick={handleSave}>
          <Save size={18} />
          Save Settings
        </button>
      </div>
    </div>
  );
}
