
import React, { useState } from 'react';

export const ExportModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState('Geral');
  const [isExporting, setIsExporting] = useState(false);

  const tabs = ['Geral', 'Câmera', 'Qualidade', 'Áudio', 'Destino'];

  const handleStartRender = () => {
    setIsExporting(true);
    setTimeout(() => {
      setIsExporting(false);
      onClose();
      alert('Render enviado para a Void Cloud! Você receberá um link por e-mail.');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-6">
      <div className="w-full max-w-2xl bg-black border border-white/10 shadow-[0_0_100px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col h-[500px]">
        {/* Modal Header */}
        <div className="h-12 border-b border-white/10 px-6 flex items-center justify-between bg-neutral-900/20">
           <h2 className="text-xs font-black uppercase tracking-widest flex items-center gap-3">
             <span className="w-2 h-2 bg-white rounded-full"></span>
             The Void Publisher
           </h2>
           <button onClick={onClose} className="text-white/40 hover:text-white transition-colors text-lg">×</button>
        </div>

        {/* Modal Content Wrapper */}
        <div className="flex-1 flex overflow-hidden">
           {/* Sidebar Tabs */}
           <div className="w-32 border-r border-white/10 flex flex-col">
              {tabs.map(tab => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 text-[9px] font-black uppercase tracking-widest border-b border-white/5 transition-all ${activeTab === tab ? 'bg-white text-black' : 'text-white/40 hover:text-white/60 hover:bg-white/5'}`}
                >
                  {tab}
                </button>
              ))}
           </div>

           {/* Tab Details */}
           <div className="flex-1 p-8 overflow-y-auto">
              {activeTab === 'Geral' && (
                <div className="space-y-6 animate-fade-in">
                   <div>
                     <label className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-2 block">Nome do Ficheiro</label>
                     <input type="text" className="w-full bg-neutral-900 border border-white/10 p-3 text-sm font-bold focus:outline-none focus:border-white/30" defaultValue="SCENE_FINAL_FINAL_01" />
                   </div>
                   <div>
                     <label className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-2 block">Formato de Saída</label>
                     <select className="w-full bg-neutral-900 border border-white/10 p-3 text-sm font-bold focus:outline-none appearance-none cursor-pointer">
                        <option>MP4 (H.265 High Efficiency)</option>
                        <option>Apple ProRes 4444 (Alpha)</option>
                        <option>Lottie JSON (Web Optimized)</option>
                        <option>PNG Sequence (EXR)</option>
                        <option>SVG Animado</option>
                     </select>
                   </div>
                </div>
              )}

              {activeTab === 'Qualidade' && (
                <div className="space-y-6 animate-fade-in">
                   <div>
                     <label className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-2 block">Resolução de Render</label>
                     <div className="grid grid-cols-2 gap-2">
                        {['1080p (FHD)', '4K (Ultra HD)', '8K Raw', 'Custom'].map(r => (
                          <button key={r} className={`p-3 text-[10px] font-bold border ${r === '1080p (FHD)' ? 'border-white bg-white/5' : 'border-white/10 text-white/40'}`}>
                            {r}
                          </button>
                        ))}
                     </div>
                   </div>
                   <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <label className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-2 block">Anti-Aliasing</label>
                        <input type="range" className="w-full accent-white" />
                      </div>
                      <div className="flex-1">
                        <label className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-2 block">Bit Depth</label>
                        <select className="w-full bg-neutral-900 border border-white/10 p-2 text-[10px] font-bold">
                           <option>8-bit (Standard)</option>
                           <option>16-bit (Pro)</option>
                           <option>32-bit (Float/HDR)</option>
                        </select>
                      </div>
                   </div>
                </div>
              )}

              {activeTab === 'Áudio' && (
                <div className="space-y-4 animate-fade-in">
                   <div className="flex items-center gap-3 p-4 bg-white/5 border border-white/10">
                      <input type="checkbox" defaultChecked />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Incluir Áudio no Render</span>
                   </div>
                   <div>
                     <label className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-2 block">Taxa de Amostragem</label>
                     <select className="w-full bg-neutral-900 border border-white/10 p-3 text-xs font-bold">
                        <option>44100 Hz (CD)</option>
                        <option selected>48000 Hz (Studio)</option>
                        <option>96000 Hz (Ultra HD Audio)</option>
                     </select>
                   </div>
                </div>
              )}

              {activeTab === 'Destino' && (
                <div className="space-y-4 animate-fade-in">
                   {['Download Local', 'The Void Cloud (Permanente)', 'Google Drive', 'Dropbox'].map(dest => (
                     <div key={dest} className="flex items-center justify-between p-4 border border-white/10 hover:border-white/30 cursor-pointer group">
                        <span className="text-[10px] font-bold uppercase tracking-widest">{dest}</span>
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                     </div>
                   ))}
                </div>
              )}
           </div>
        </div>

        {/* Modal Footer */}
        <div className="h-16 border-t border-white/10 px-8 flex items-center justify-between bg-neutral-900/40">
           <div className="text-[9px] font-bold text-white/30 uppercase tracking-[0.2em]">
             ESTIMADO: 14m @ Void Render Farm
           </div>
           <button 
             onClick={handleStartRender}
             disabled={isExporting}
             className={`px-10 h-10 bg-white text-black text-[10px] font-black uppercase tracking-[0.3em] hover:bg-neutral-200 transition-all flex items-center gap-3 ${isExporting ? 'opacity-50 cursor-not-allowed' : ''}`}
           >
             {isExporting ? (
               <>
                 <div className="w-3 h-3 border-2 border-black border-t-transparent animate-spin rounded-full"></div>
                 Processando...
               </>
             ) : (
               'Send to Void Farm'
             )}
           </button>
        </div>
      </div>
    </div>
  );
};
