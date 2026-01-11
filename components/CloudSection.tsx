
import React from 'react';

export const CloudSection: React.FC = () => {
  return (
    <section className="py-24 px-6 border-t border-white/10 bg-black relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 blur-[120px] rounded-full -mr-48 -mt-48"></div>
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <div className="inline-block px-3 py-1 bg-white text-black text-[10px] font-black uppercase tracking-widest mb-6">Processamento Externo</div>
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 leading-none">
            04. Renderização na Nuvem
            <br />
            <span className="text-white/30">(The Void Cloud)</span>
          </h2>
          <p className="text-xl text-white/70 font-light leading-relaxed mb-8">
            Não queime seu computador. Deixe nossos servidores processarem seus vídeos em 4K, 8K ou formatos vetoriais exportáveis (SVG, Lottie, MP4, Prores).
          </p>
          <div className="flex gap-4">
            {['SVG', 'LOTTIE', 'MP4', 'PRORES', '8K RAW'].map((format) => (
              <span key={format} className="border border-white/20 px-3 py-1 text-[10px] font-bold text-white/50">{format}</span>
            ))}
          </div>
        </div>
        <div className="md:w-1/2 relative">
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square bg-neutral-900 border border-white/10 flex items-center justify-center flex-col p-8 group hover:border-white/40 transition-colors">
               <div className="text-4xl font-black mb-2">98%</div>
               <div className="text-[10px] uppercase font-bold text-white/40 text-center">Menos carga na sua CPU local</div>
            </div>
            <div className="aspect-square bg-neutral-900 border border-white/10 flex items-center justify-center flex-col p-8 group hover:border-white/40 transition-colors">
               <div className="text-4xl font-black mb-2">∞</div>
               <div className="text-[10px] uppercase font-bold text-white/40 text-center">Fila de Renderização Ilimitada</div>
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none"></div>
        </div>
      </div>
    </section>
  );
};
