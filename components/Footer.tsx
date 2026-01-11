
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 bg-black border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <h2 className="text-xl font-black mb-2 tracking-tighter">MR. VOID</h2>
          <p className="text-xs text-white/40 font-medium">
            Desenvolvido por animadores, para animadores.<br />
            Créditos a <span className="text-white/60">Dheryck Ruann</span>, criador.
          </p>
        </div>
        
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-[10px] font-black uppercase tracking-widest text-white/40">
          <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          <a href="#" className="hover:text-white transition-colors">Termos de Uso</a>
          <a href="#" className="hover:text-white transition-colors">API para Desenvolvedores</a>
          <a href="#" className="hover:text-white transition-colors">GitHub do Projeto</a>
        </nav>
        
        <div className="text-[10px] text-white/20 font-bold uppercase tracking-[0.2em]">
          &copy; {new Date().getFullYear()} VOID ANIMATION TECH.
        </div>
      </div>
    </footer>
  );
};
