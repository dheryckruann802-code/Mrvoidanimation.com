
import React from 'react';
import { EditorTab } from './Editor';

export const BottomPanel: React.FC<{ 
  activeTab: EditorTab; 
  onTabChange: (tab: EditorTab) => void 
}> = ({ activeTab, onTabChange }) => {
  return (
    <div className="h-64 bg-[#000] border-t border-white/10 flex flex-col shrink-0 overflow-hidden">
      {/* Header / Tabs */}
      <div className="h-9 border-b border-white/10 flex items-center justify-between px-4 shrink-0">
        <div className="flex h-full text-[9px] font-black uppercase tracking-widest">
          <button 
            onClick={() => onTabChange('timeline')}
            className={`px-6 h-full border-r border-white/10 ${activeTab === 'timeline' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
          >
            Timeline & XSheet
          </button>
          <button 
            onClick={() => onTabChange('nodeview')}
            className={`px-6 h-full border-r border-white/10 ${activeTab === 'nodeview' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
          >
            Void Node View
          </button>
          <button 
            onClick={() => onTabChange('audio')}
            className={`px-6 h-full border-r border-white/10 ${activeTab === 'audio' ? 'bg-white text-black' : 'text-white/40 hover:text-white'}`}
          >
            The Sonic Engine
          </button>
        </div>
        
        <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-widest text-white/40">
           <div className="flex items-center gap-2">
             <span>Key:</span>
             <button className="w-4 h-4 bg-white/10 hover:bg-white/20 flex items-center justify-center">L</button>
           </div>
           <div className="flex items-center gap-2">
             <span>Sync:</span>
             <span className="text-white">AI_LIP_SYNC_ON</span>
           </div>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden flex">
        {activeTab === 'timeline' && (
          <div className="flex-1 flex flex-col font-mono text-[9px]">
            <div className="h-6 bg-neutral-900 border-b border-white/5 flex items-end">
               <div className="w-48 border-r border-white/10 h-full px-4 flex items-center text-[8px] opacity-40">LAYERS</div>
               <div className="flex-1 flex overflow-hidden">
                  {[...Array(50)].map((_, i) => (
                    <div key={i} className={`min-w-[20px] h-full border-r border-white/5 text-center flex items-center justify-center ${i % 5 === 0 ? 'text-white/40' : 'text-transparent'}`}>
                       {i}
                    </div>
                  ))}
               </div>
            </div>
            <div className="flex-1 overflow-y-auto overflow-x-hidden">
               {[
                 { name: 'Layer_Line_Main', type: 'Vect' },
                 { name: 'Layer_Color_Fill', type: 'Bitm' },
                 { name: 'Rig_Bone_Struct', type: 'Bone' },
                 { name: 'VFX_Glow_Node', type: 'Node' },
               ].map((layer, idx) => (
                 <div key={idx} className="h-6 border-b border-white/5 flex group hover:bg-white/5">
                    <div className="w-48 border-r border-white/10 px-3 flex items-center gap-2 bg-black shrink-0">
                       <span className="opacity-20">{layer.type}</span>
                       <span className="truncate">{layer.name}</span>
                    </div>
                    <div className="flex-1 flex bg-[#0d0d0d]/50 group-hover:bg-transparent">
                       <div className={`w-[20px] h-full ${idx === 0 ? 'bg-white/20 relative' : ''}`}>
                          {idx === 0 && <div className="absolute inset-1.5 bg-white rounded-full"></div>}
                       </div>
                       {[...Array(49)].map((_, i) => (
                         <div key={i} className={`min-w-[20px] h-full border-r border-white/5 ${idx === 0 && i < 12 ? 'bg-white/10' : ''}`}></div>
                       ))}
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}

        {activeTab === 'nodeview' && (
          <div className="flex-1 bg-[radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] relative">
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden scale-90">
              <div className="relative">
                <svg className="absolute inset-0 w-full h-full overflow-visible pointer-events-none">
                  <path d="M 0 0 L 100 50" stroke="white" strokeOpacity="0.2" fill="none" strokeWidth="1" />
                  <path d="M 0 100 L 100 60" stroke="white" strokeOpacity="0.2" fill="none" strokeWidth="1" />
                </svg>
                <div className="flex gap-12 items-center">
                  <div className="flex flex-col gap-8">
                     <div className="w-32 py-2 px-3 bg-neutral-900 border border-white/20 text-[9px] font-black uppercase tracking-widest text-center shadow-xl">Layer_Draw_01</div>
                     <div className="w-32 py-2 px-3 bg-neutral-900 border border-white/20 text-[9px] font-black uppercase tracking-widest text-center shadow-xl">Layer_Draw_02</div>
                  </div>
                  <div className="w-32 py-4 px-3 bg-white text-black text-[10px] font-black uppercase tracking-widest text-center shadow-[0_0_20px_rgba(255,255,255,0.2)]">Composite (C)</div>
                  <div className="w-32 py-2 px-3 bg-neutral-900 border border-blue-500/50 text-[9px] font-black uppercase tracking-widest text-center text-blue-400">VFX_GLOW_ENGINE</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'audio' && (
          <div className="flex-1 flex flex-col font-mono text-[9px] animate-fade-in">
             <div className="h-6 bg-neutral-900 border-b border-white/5 flex items-end">
               <div className="w-48 border-r border-white/10 h-full px-4 flex items-center text-[8px] opacity-40">SONIC_TRACKS</div>
               <div className="flex-1 flex overflow-hidden">
                  {[...Array(50)].map((_, i) => (
                    <div key={i} className="min-w-[20px] h-full border-r border-white/5 text-center flex items-center justify-center text-white/20">
                       {i}
                    </div>
                  ))}
               </div>
            </div>
            <div className="flex-1 overflow-y-auto">
               {[
                 { name: 'VO_Character_01', wave: true, color: 'bg-blue-500/20' },
                 { name: 'Ambient_Void_Loop', wave: true, color: 'bg-green-500/10' },
                 { name: 'SFX_Step_04', wave: false, color: 'bg-white/5' },
               ].map((track, idx) => (
                 <div key={idx} className="h-10 border-b border-white/5 flex group hover:bg-white/5">
                    <div className="w-48 border-r border-white/10 px-3 flex items-center justify-between bg-black shrink-0">
                       <span className="truncate font-bold">{track.name}</span>
                       <button className="text-[8px] opacity-20 hover:opacity-100">M/S</button>
                    </div>
                    <div className="flex-1 flex items-center relative">
                       {track.wave && (
                         <div className={`absolute left-0 right-1/4 h-8 ${track.color} border border-white/10 mx-1 flex items-center px-1 overflow-hidden`}>
                            <div className="flex items-center gap-[1px] h-4 opacity-50">
                               {[...Array(100)].map((_, i) => (
                                 <div key={i} className="w-[1px] bg-white" style={{ height: `${Math.random() * 100}%` }}></div>
                               ))}
                            </div>
                         </div>
                       )}
                    </div>
                 </div>
               ))}
            </div>
          </div>
        )}
      </div>

      {/* Media Controls */}
      <div className="h-8 bg-black border-t border-white/10 flex items-center justify-center gap-6 px-4">
        <div className="flex items-center gap-4 text-[10px] font-bold text-white/40">
           <button className="hover:text-white transition-colors">⏮</button>
           <button className="hover:text-white transition-colors">◀</button>
           <button className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-white transition-all text-sm">▶</button>
           <button className="hover:text-white transition-colors">▶</button>
           <button className="hover:text-white transition-colors">⏭</button>
        </div>
        <div className="w-px h-4 bg-white/10"></div>
        <div className="flex items-center gap-2 text-[10px] font-black text-white/60">
           <span className="text-white/20">FRAME</span>
           <span className="text-white bg-neutral-900 px-2 py-0.5 border border-white/10">0001</span>
        </div>
      </div>
    </div>
  );
};
