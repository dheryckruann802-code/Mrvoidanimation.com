
import React from 'react';

interface TopBarProps {
  onExit: () => void;
  onOpenExport: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onExit, onOpenExport }) => {
  return (
    <div className="h-10 bg-[#000] border-b border-white/10 flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-6">
        <button onClick={onExit} className="text-sm font-black tracking-tighter hover:text-white/80">MR. VOID</button>
        <div className="flex gap-4 text-[10px] font-bold uppercase tracking-widest text-white/40">
          {['Arquivo', 'Editar', 'Cena', 'Nós', 'Áudio', 'Janela'].map(item => (
            <button key={item} className="hover:text-white transition-colors">{item}</button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-white/10 text-[9px] font-black uppercase tracking-widest text-white/60 hover:border-white/30 cursor-pointer">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
          Colaboração Online
        </div>
        <button 
          onClick={onOpenExport}
          className="bg-white text-black px-4 h-7 text-[10px] font-black uppercase tracking-widest hover:bg-neutral-200 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,255,255,0.1)]"
        >
          Renderizar
        </button>
      </div>
    </div>
  );
};
