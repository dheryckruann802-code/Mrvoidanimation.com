
import React from 'react';

interface HeaderProps {
  onOpenEditor: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenEditor }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <button onClick={() => window.scrollTo(0, 0)} className="text-2xl font-black tracking-tighter hover:opacity-80 transition-opacity">
            MR. VOID
          </button>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-white/60">
            <a href="#features" className="hover:text-white transition-colors">Funcionalidades</a>
            <a href="#community" className="hover:text-white transition-colors text-white/20 cursor-not-allowed">Comunidade</a>
            <a href="#docs" className="hover:text-white transition-colors text-white/20 cursor-not-allowed">Docs</a>
          </nav>
        </div>
        <button 
          onClick={onOpenEditor}
          className="bg-white text-black px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-neutral-200 transition-all active:scale-95"
        >
          Abrir Editor
        </button>
      </div>
    </header>
  );
};
