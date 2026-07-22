import React, { useState, useEffect } from 'react';
import { processCaesarCipher } from './lib/cipher';
import { Copy, ShieldCheck } from 'lucide-react';

export default function App() {
  const [input, setInput] = useState('');
  const [shift, setShift] = useState(13);
  const [mode, setMode] = useState<'encrypt' | 'decrypt'>('encrypt');
  const [output, setOutput] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setOutput(processCaesarCipher(input, shift, mode));
  }, [input, shift, mode]);

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-bg text-text-main font-sans flex items-center justify-center p-4 md:p-8 overflow-y-auto">
      <div className="app-container-bg w-full max-w-5xl rounded-3xl p-6 md:p-10 flex flex-col gap-8 shadow-2xl border border-white/5 min-h-[800px]">
        
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between md:items-end border-b border-white/10 pb-6 gap-4 md:gap-0">
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-[0.4em] text-accent font-bold">Cryptographic Suite v.2.4</p>
            <h1 className="text-4xl md:text-5xl font-black tracking-tighter">CAESAR<span className="text-accent">.</span>CIPHER</h1>
          </div>
          <div className="md:text-right">
            <p className="text-[10px] uppercase tracking-widest text-text-dim">Security Protocol</p>
            <p className="font-mono text-sm text-text-main">ENCR-TYPE: SYMMETRIC_SHIFT</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* I/O Area */}
          <div className="md:col-span-8 flex flex-col gap-6">
            
            {/* Input Section */}
            <div className="flex-1 glass rounded-2xl p-6 relative overflow-hidden flex flex-col min-h-[200px]">
              <div className="flex justify-between items-center mb-4">
                <label htmlFor="input" className="text-[10px] uppercase tracking-widest text-accent font-bold">
                  {mode === 'encrypt' ? 'Plaintext Input' : 'Ciphertext Input'}
                </label>
                <span className="text-[10px] font-mono text-text-main/40">Chars: {input.length}</span>
              </div>
              <textarea
                id="input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter text to process..."
                className="bg-transparent border-none resize-none flex-1 font-mono text-xl md:text-2xl leading-relaxed text-white/80 outline-none"
              />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-accent/20"></div>
            </div>

            {/* Output Section */}
            <div className="flex-1 glass rounded-2xl p-6 relative overflow-hidden flex flex-col min-h-[200px]">
              <div className="flex justify-between items-center mb-4">
                <label htmlFor="output" className="text-[10px] uppercase tracking-widest text-accent font-bold">
                  {mode === 'encrypt' ? 'Ciphertext Output' : 'Plaintext Output'}
                </label>
                <div className="flex gap-2 items-center">
                  <span className="px-2 py-1 bg-accent/10 text-accent rounded text-[10px] font-bold">
                    {mode === 'encrypt' ? 'ENCRYPTED' : 'DECRYPTED'}
                  </span>
                  <button
                    onClick={handleCopy}
                    disabled={!output}
                    className="flex items-center px-2 py-1 text-[10px] font-bold uppercase tracking-widest text-text-main hover:text-accent transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Copy output"
                  >
                    <Copy className="w-3 h-3 mr-1" />
                    {copied ? 'COPIED' : 'COPY'}
                  </button>
                </div>
              </div>
              <textarea
                id="output"
                value={output}
                readOnly
                placeholder="Awaiting input..."
                className="flex-1 font-mono text-xl md:text-2xl leading-relaxed text-accent bg-transparent border-none resize-none outline-none"
              />
              <div className="absolute bottom-0 left-0 w-full h-1 bg-accent"></div>
            </div>
            
          </div>

          {/* Sidebar Controls */}
          <aside className="md:col-span-4 flex flex-col gap-6">
            
            {/* Main Controls Panel */}
            <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center space-y-6 flex-1">
              <div 
                className="cipher-wheel w-[180px] h-[180px] md:w-[220px] md:h-[220px] rounded-full flex items-center justify-center relative opacity-30 transition-transform duration-500 ease-in-out" 
                data-label={`ROT-${shift}`}
                style={{ transform: `rotate(${shift * (360 / 26)}deg)` }}
              >
                <div 
                  className="text-4xl md:text-5xl font-black text-white transition-transform duration-500 ease-in-out"
                  style={{ transform: `rotate(${-shift * (360 / 26)}deg)` }}
                >
                  {shift}
                </div>
              </div>
              
              <div className="w-full space-y-4 pt-4">
                <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest">
                  <span className="text-text-dim">Shift Offset</span>
                  <span className="text-accent">Key: {shift}</span>
                </div>
                
                <input
                  type="range"
                  min="0"
                  max="25"
                  value={shift}
                  onChange={(e) => setShift(parseInt(e.target.value))}
                  className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accent"
                />

                <div className="grid grid-cols-2 gap-4 mt-8 pt-4">
                  <button 
                    onClick={() => setMode('encrypt')} 
                    className={`py-3 rounded-lg text-[11px] uppercase font-bold tracking-widest transition-all ${mode === 'encrypt' ? 'border border-accent/30 text-accent bg-accent/10' : 'bg-white/5 border border-white/10 text-text-dim hover:text-white'}`}
                  >
                    Encrypt
                  </button>
                  <button 
                    onClick={() => setMode('decrypt')} 
                    className={`py-3 rounded-lg text-[11px] uppercase font-bold tracking-widest transition-all ${mode === 'decrypt' ? 'border border-accent/30 text-accent bg-accent/10' : 'bg-white/5 border border-white/10 text-text-dim hover:text-white'}`}
                  >
                    Decrypt
                  </button>
                </div>
              </div>
            </div>

            {/* Metadata Panel */}
            <div className="glass rounded-2xl p-6 space-y-4">
              <h3 className="text-[10px] uppercase font-bold tracking-widest text-text-dim flex items-center">
                <ShieldCheck className="w-3 h-3 mr-2" />
                Metadata Analysis
              </h3>
              <div className="space-y-3 font-mono text-xs">
                <div className="flex justify-between items-center">
                  <span className="opacity-40">Status:</span>
                  <span className="text-text-main">{input.length > 0 ? 'Active Processing' : 'Awaiting Input'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-40">Direction:</span>
                  <span className="text-accent">{mode === 'encrypt' ? 'Plain → Cipher' : 'Cipher → Plain'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="opacity-40">Security:</span>
                  <span className="text-red-400">Vulnerable (Brute)</span>
                </div>
              </div>
            </div>

          </aside>
        </main>

        {/* Footer */}
        <footer className="flex flex-col md:flex-row justify-between items-center gap-2 md:gap-0 text-[9px] uppercase tracking-[0.2em] text-text-dim pt-4 border-t border-white/5 text-center md:text-left">
          <p>© 2024 VESTIGE SECURE SYSTEMS</p>
          <p>Operational Status: <span className="text-accent">NOMINAL</span></p>
          <p>Node: SHIFT_RELAY_01</p>
        </footer>

      </div>
    </div>
  );
}
