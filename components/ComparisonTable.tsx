
import React from 'react';

export const ComparisonTable: React.FC = () => {
  return (
    <section className="py-24 px-6 bg-white text-black">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4">Por que escolher o Mr. Void?</h2>
          <p className="text-black/50 font-medium">A comparação que os grandes softwares não querem que você veja.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse border-2 border-black">
            <thead>
              <tr className="bg-black text-white">
                <th className="p-6 border-b border-white/20 font-black uppercase text-sm tracking-widest">Recurso</th>
                <th className="p-6 border-b border-white/20 font-black uppercase text-sm tracking-widest">Softwares Tradicionais</th>
                <th className="p-6 border-b border-white/20 font-black uppercase text-sm tracking-widest">Mr. Void</th>
              </tr>
            </thead>
            <tbody className="font-bold text-sm">
              <tr className="border-b-2 border-black">
                <td className="p-6 uppercase">Custo</td>
                <td className="p-6 text-red-600">R$ 3.000+/ano</td>
                <td className="p-6 bg-black text-white">R$ 0,00</td>
              </tr>
              <tr className="border-b-2 border-black">
                <td className="p-6 uppercase">Acesso</td>
                <td className="p-6">Instalação pesada</td>
                <td className="p-6 bg-black text-white">Qualquer navegador</td>
              </tr>
              <tr className="border-b-2 border-black">
                <td className="p-6 uppercase">Rigging</td>
                <td className="p-6">Manual e demorado</td>
                <td className="p-6 bg-black text-white">Smart Bones Automáticos</td>
              </tr>
              <tr className="border-b-2 border-black">
                <td className="p-6 uppercase">VFX</td>
                <td className="p-6">Requer plugins pagos</td>
                <td className="p-6 bg-black text-white">Nós de Composição Nativos</td>
              </tr>
              <tr className="border-b-2 border-black">
                <td className="p-6 uppercase">Colaboração</td>
                <td className="p-6">Arquivos locais</td>
                <td className="p-6 bg-black text-white">Multiplayer em Tempo Real</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
