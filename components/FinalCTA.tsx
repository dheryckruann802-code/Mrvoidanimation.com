
import React from 'react';

interface FinalCTAProps {
  onOpenEditor: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenEditor }) => {
  return (
    <section className="py-32 px-6 bg-white text-black text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter mb-8 leading-none">
          Pronto para preencher o vácuo com a sua arte?
        </h2>
        <p className="text-lg md:text-2xl font-medium mb-12 text-black/60 max-w-2xl mx-auto">
          Junte-se a milhares de animadores que já migraram para a liberdade. O <strong>Mr. Void</strong> é o seu estúdio profissional, onde quer que você esteja.
        </p>
        <button 
          onClick={onOpenEditor}
          className="bg-black text-white px-12 py-6 text-xl font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl"
        >
          Criar minha primeira cena agora
        </button>
      </div>
      
      <div className="absolute -bottom-10 left-0 right-0 pointer-events-none opacity-[0.03] text-[20vw] font-black uppercase tracking-tighter leading-none whitespace-nowrap overflow-hidden">
        VOID VOID VOID VOID
      </div>
    </section>
  );
};
