
import React from 'react';

interface HeroProps {
  onOpenEditor: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenEditor }) => {
  return (
    <section className="relative pt-40 pb-24 px-6 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.1)_0,transparent_70%)]"></div>
      </div>
      
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="text-5xl md:text-8xl font-black tracking-tight leading-none mb-8">
          O Fim das Limitações.<br />
          <span className="text-white/40">O Início do Vácuo Criativo.</span>
        </h2>
        
        <p className="text-xl md:text-2xl font-light text-white/80 mb-6 max-w-3xl mx-auto leading-relaxed">
          O primeiro software de animação 2D de classe mundial, <span className="font-bold text-white underline underline-offset-4">100% web</span> e totalmente gratuito.
        </p>
        
        <p className="text-lg md:text-xl text-white/40 mb-12 max-w-2xl mx-auto">
          A precisão dos nós do <span className="text-white/70">Harmony</span> encontra a inteligência dos ossos do <span className="text-white/70">Moho</span>. Tudo no seu navegador.
        </p>
        
        <div className="flex flex-col items-center gap-4">
          <button 
            onClick={onOpenEditor}
            className="bg-white text-black px-12 py-5 text-lg font-black uppercase tracking-widest hover:bg-neutral-200 transition-all transform hover:-translate-y-1 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.2)]"
          >
            Abrir Editor Agora
          </button>
          <p className="text-xs uppercase tracking-[0.3em] text-white/30 font-bold">
            Sem downloads • Sem assinaturas • Sem limites
          </p>
        </div>
      </div>

      <div className="mt-24 max-w-6xl mx-auto border border-white/10 bg-neutral-900/40 rounded-xl overflow-hidden shadow-2xl cursor-pointer group" onClick={onOpenEditor}>
        <div className="h-10 bg-neutral-900 border-b border-white/10 flex items-center px-4 gap-2">
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
          <div className="w-2 h-2 rounded-full bg-white/20"></div>
          <div className="ml-4 text-[10px] text-white/30 font-bold uppercase tracking-widest">PROJETO_DEMO.void</div>
        </div>
        <div className="aspect-video bg-black relative flex items-center justify-center overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2000&auto=format&fit=crop" 
            alt="Editor Preview" 
            className="w-full h-full object-cover opacity-40 group-hover:opacity-50 transition-opacity"
          />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-20 h-20 border-2 border-white/20 flex items-center justify-center rotate-45 group-hover:rotate-90 transition-transform duration-700">
               <div className="w-10 h-10 bg-white"></div>
             </div>
          </div>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-white text-black text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            Clique para Entrar no Editor
          </div>
        </div>
      </div>
    </section>
  );
};
