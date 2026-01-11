
import React from 'react';

const FeatureCard: React.FC<{
  title: string;
  subtitle: string;
  description: string;
  items: string[];
  index: number;
}> = ({ title, subtitle, description, items, index }) => (
  <div className="group border-void bg-neutral-900/20 p-8 md:p-12 hover:bg-neutral-900/40 transition-all">
    <div className="text-white/20 font-black text-6xl mb-6">0{index}</div>
    <h3 className="text-3xl font-bold mb-2 uppercase tracking-tight">{title}</h3>
    <h4 className="text-white/50 font-semibold mb-6 text-sm uppercase tracking-widest">{subtitle}</h4>
    <p className="text-white/70 mb-8 leading-relaxed font-light">{description}</p>
    <ul className="space-y-4">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 group-hover:translate-x-1 transition-transform">
          <div className="w-1.5 h-1.5 bg-white mt-1.5 shrink-0"></div>
          <span className="text-white/90 font-medium leading-tight" dangerouslySetInnerHTML={{ __html: item }}></span>
        </li>
      ))}
    </ul>
  </div>
);

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 px-6 border-t border-white/10 bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <FeatureCard 
            index={1}
            title="O Rigging do Futuro"
            subtitle="Powered by Moho Intelligence"
            description="Esqueça meses de aprendizado. O Mr. Void automatiza a estrutura técnica para você focar na atuação."
            items={[
              "<strong>Smart Bones Web-Engine:</strong> Crie seletores visuais para expressões e giros de cabeça com um clique.",
              "<strong>Vitruvian Bones:</strong> Alterne entre mãos, pés e ângulos de braço instantaneamente na mesma timeline.",
              "<strong>Física em Tempo Real:</strong> Ative a gravidade em cabelos e roupas automaticamente enquanto move o personagem."
            ]}
          />
          <FeatureCard 
            index={2}
            title="Arte Sem Compromissos"
            subtitle="Harmony Pro Engine"
            description="A sensibilidade do papel com o poder do vetor. Sinta a fluidez do traço profissional diretamente no browser."
            items={[
              "<strong>Pincéis de Textura Bitmap:</strong> Pressão real com texturas de grafite, giz e óleo de alta fidelidade.",
              "<strong>Sistema de 4 Camadas:</strong> Organize sua arte com Line, Color, Overlay e Underlay como os grandes estúdios.",
              "<strong>Vetorização Inteligente:</strong> Desenhe à mão livre e deixe nosso motor transformar tudo em vetores limpos."
            ]}
          />
          <FeatureCard 
            index={3}
            title="A 'Void Node View'"
            subtitle="Composição de Elite"
            description="O controle total do seu fluxo de trabalho através de uma interface de nós visual extremamente potente."
            items={[
              "<strong>Efeitos de Pós-Produção:</strong> Glow, partículas e desfoque via conexão de módulos visuais.",
              "<strong>Z-Depth Ilimitado:</strong> Posicione elementos em espaço 3D real para criar paralaxes cinematográficos.",
              "<strong>Master Controllers:</strong> Widgets personalizados na tela para controlar animações complexas intuitivamente."
            ]}
          />
        </div>
      </div>
    </section>
  );
};
