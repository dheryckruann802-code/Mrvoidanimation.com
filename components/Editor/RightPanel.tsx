
import React, { useState } from 'react';
import { EditorTab } from './Editor';

export const RightPanel: React.FC<{ activeTab?: EditorTab }> = ({ activeTab = 'timeline' }) => {
  const [rigMode, setRigMode] = useState<'auto' | 'manual'>('auto');
  const [selectedBone, setSelectedBone] = useState<string | null>('Bone_Arm_L');

  const isAudioMode = activeTab === 'audio';

  return (
    <div className="w-72 bg-[#000] border-l border-white/10 flex flex-col shrink-0">
      {/* Dynamic Tab Title */}
      <div className="h-9 border-b border-white/10 flex text-[9px] font-black uppercase tracking-widest overflow-hidden">
        {isAudioMode ? (
          <>
            <button className="flex-1 bg-white text-black">Mixing</button>
            <button className="flex-1 text-white/40">Filters</button>
            <button className="flex-1 text-white/40">Master</button>
          </>
        ) : (
          <>
            <button className="flex-1 bg-white text-black">Rigging</button>
            <button className="flex-1 text-white/40">Props</button>
            <button className="flex-1 text-white/40">Assets</button>
          </>
        )}
      </div>

      {!isAudioMode && (
        <div className="p-2 border-b border-white/10 bg-neutral-900/40">
          <div className="flex bg-black p-1 border border-white/5 rounded-sm">
            <button 
              onClick={() => setRigMode('auto')}
              className={`flex-1 py-1.5 text-[9px] font-black uppercase tracking-widest transition-all ${rigMode === 'auto' ? 'bg-white text-black shadow-lg' : 'text-white/30 hover:text-white/60'}`}
            >
              IA Automático
            </button>
            <button 
              onClick={() => setRigMode('manual')}
              className={`flex-1 py-1.5 text-[9px] font-black uppercase tracking-widest transition-all ${rigMode === 'manual' ? 'bg-white text-black shadow-lg' : 'text-white/30 hover:text-white/60'}`}
            >
              Manual Pro
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 overflow-y-auto custom-scrollbar">
        {isAudioMode ? (
          <div className="p-4 space-y-6 animate-fade-in">
             <section>
               <h3 className="text-[10px] font-black uppercase tracking-widest mb-4">The Sonic Engine</h3>
               <div className="space-y-4">
                 <div>
                   <div className="flex justify-between text-[9px] font-bold text-white/40 mb-2 uppercase"><span>Volume Master</span><span>-3.4 dB</span></div>
                   <input type="range" className="w-full accent-white h-1 bg-white/10 rounded-full appearance-none" defaultValue="80" />
                 </div>
                 <div>
                   <div className="flex justify-between text-[9px] font-bold text-white/40 mb-2 uppercase"><span>3D Panning</span><span>0.0</span></div>
                   <input type="range" className="w-full accent-white h-1 bg-white/10 rounded-full appearance-none" defaultValue="50" />
                 </div>
               </div>
             </section>

             <section>
               <h3 className="text-[10px] font-black uppercase tracking-widest mb-4">Active Filters</h3>
               <div className="space-y-2">
                 {['Parametric EQ', 'Void Compressor', 'Pitch Shifter', 'Noise Gate'].map(filter => (
                   <div key={filter} className="flex items-center justify-between p-2 bg-neutral-900 border border-white/5 text-[9px] font-bold">
                     <span className="text-white/80">{filter}</span>
                     <div className="w-3 h-3 bg-green-500/50 rounded-full"></div>
                   </div>
                 ))}
                 <button className="w-full py-2 border border-dashed border-white/10 text-[8px] uppercase font-black text-white/20 hover:text-white/40">
                   + Adicionar Filtro
                 </button>
               </div>
             </section>

             <section>
               <h3 className="text-[10px] font-black uppercase tracking-widest mb-4">AI Lip Sync</h3>
               <div className="bg-white/5 p-4 border border-white/5 rounded-sm">
                  <p className="text-[9px] text-white/40 leading-relaxed mb-4">Selecione uma camada de Switch e arraste um nó de áudio para sincronizar automaticamente.</p>
                  <button className="w-full py-2 bg-white text-black text-[9px] font-black uppercase tracking-widest hover:bg-neutral-200">
                    Processar Áudio (IA)
                  </button>
               </div>
             </section>
          </div>
        ) : (
          /* Rigging Modes */
          rigMode === 'auto' ? (
            <div className="p-4 space-y-6 animate-fade-in">
              <header className="mb-4">
                <div className="text-[10px] font-black text-white/20 uppercase tracking-widest mb-1">Status</div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                  <span className="text-[11px] font-bold text-white/80">THE VOID SCANNER: ATIVO</span>
                </div>
              </header>

              <section className="space-y-3">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">Ações Inteligentes</h3>
                <button className="w-full py-3 px-4 bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all group">
                  <div className="text-[10px] font-black uppercase text-white mb-1 group-hover:translate-x-1 transition-transform">Gerar Rig Básico</div>
                  <div className="text-[9px] text-white/40 leading-tight">Cria estrutura IK/FK humanoid instantaneamente.</div>
                </button>
                <button className="w-full py-3 px-4 bg-white/5 border border-white/10 text-left hover:bg-white/10 transition-all group">
                  <div className="text-[10px] font-black uppercase text-white mb-1 group-hover:translate-x-1 transition-transform">Face Rig Inteligente</div>
                  <div className="text-[9px] text-white/40 leading-tight">Detecta olhos e boca para controle labial.</div>
                </button>
              </section>

              <section className="pt-4 border-t border-white/5">
                <div className="text-[10px] font-black uppercase text-white/30 mb-4">Ajuste de Influência</div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-[9px] font-bold text-white/60 mb-2"><span>FORÇA DO RIG</span><span>85%</span></div>
                    <input type="range" className="w-full accent-white h-1 bg-white/10 rounded-full appearance-none" defaultValue="85" />
                  </div>
                </div>
              </section>
            </div>
          ) : (
            <div className="p-0 animate-fade-in">
              <div className="p-4 border-b border-white/10 bg-neutral-900/20">
                <h3 className="text-[10px] font-black uppercase tracking-widest mb-4">Bone Hierarchy</h3>
                <div className="space-y-1 font-mono text-[10px]">
                  {[
                    { name: 'Root_Master', level: 0 },
                    { name: 'Spine_Base', level: 1 },
                    { name: 'Bone_Arm_L', level: 2, selected: true },
                    { name: 'Bone_Hand_L', level: 3 },
                    { name: 'Bone_Arm_R', level: 2 },
                  ].map(bone => (
                    <div 
                      key={bone.name} 
                      onClick={() => setSelectedBone(bone.name)}
                      className={`flex items-center gap-2 p-1.5 cursor-pointer transition-colors ${bone.selected ? 'bg-white/10 border-l-2 border-white text-white' : 'text-white/40 hover:text-white/60'}`}
                    >
                      <span style={{ marginLeft: `${bone.level * 8}px` }}>{bone.level > 0 ? '└─' : '●'}</span>
                      {bone.name}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-[10px] font-black uppercase tracking-widest mb-4">Bone Dynamics</h3>
                <div className="space-y-3">
                  {['Torque Force', 'Stiffness', 'Damping'].map(label => (
                    <div key={label}>
                      <div className="flex justify-between text-[9px] font-bold text-white/60 mb-1 uppercase"><span>{label}</span></div>
                      <input type="range" className="w-full accent-white h-0.5 bg-white/10 rounded-full appearance-none" defaultValue="40" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )
        )}
      </div>
      
      {/* Footer Utility */}
      <div className="p-4 border-t border-white/10 bg-neutral-900/40">
        <div className="flex gap-2">
          <button title="Pincel de Pesos" className="flex-1 aspect-square bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">🖌️</button>
          <button title="Mirror Rig" className="flex-1 aspect-square bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">🪞</button>
          <button title="Pannig View" className="flex-1 aspect-square bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-colors">🎯</button>
        </div>
      </div>
    </div>
  );
};
