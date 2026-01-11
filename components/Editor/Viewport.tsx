
import React from 'react';

export const Viewport: React.FC<{ activeTool: string }> = ({ activeTool }) => {
  const isWeightTool = activeTool === 'weight-brush';

  return (
    <div className="flex-1 relative overflow-hidden bg-[#0a0a0a] cursor-crosshair group">
      {/* Rulers */}
      <div className="absolute top-0 left-0 w-full h-4 bg-black border-b border-white/5 flex items-end px-1 gap-12 text-[8px] text-white/20 overflow-hidden font-mono">
        {[...Array(20)].map((_, i) => <span key={i}>{(i - 10) * 100}</span>)}
      </div>
      <div className="absolute top-0 left-0 w-4 h-full bg-black border-r border-white/5 flex flex-col py-1 gap-12 text-[8px] text-white/20 overflow-hidden font-mono text-right pr-0.5">
        {[...Array(20)].map((_, i) => <span key={i}>{(i - 10) * 100}</span>)}
      </div>

      {/* Canvas Area */}
      <div className="w-full h-full flex items-center justify-center p-12">
        <div className="aspect-video w-full max-w-4xl bg-black shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5 relative overflow-hidden flex items-center justify-center">
          
          {/* Mock Artwork with Weight Heatmap Simulation */}
          <div className="relative w-80 h-[500px] flex items-center justify-center transition-all duration-500">
             {/* Character Silhouette Placeholder */}
             <div className={`w-40 h-80 bg-white/5 border border-white/10 rounded-full relative transition-all duration-700 ${isWeightTool ? 'opacity-20' : 'opacity-100'}`}>
                {/* Simulated Heatmap for Rigging */}
                {isWeightTool && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.6)_0%,transparent_70%)] animate-pulse"></div>
                )}
             </div>

             {/* Bone Overlays */}
             <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center">
                {/* Main Spine Bone */}
                <div className="w-1 h-32 bg-white/40 relative origin-bottom rounded-full">
                   <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-white bg-black z-10"></div>
                   
                   {/* Arm L (IK) */}
                   <div className="absolute top-4 left-1/2 w-1 h-20 bg-blue-500/80 origin-top -rotate-[110deg]">
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border border-blue-400 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                   </div>

                   {/* Arm R (FK) */}
                   <div className="absolute top-4 left-1/2 w-1 h-20 bg-white/80 origin-top rotate-[110deg]">
                      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border border-white bg-white"></div>
                   </div>
                </div>
             </div>
          </div>

          {/* Contextual UI Overlays */}
          {isWeightTool && (
            <div className="absolute top-10 right-10 p-3 bg-black/80 border border-blue-500/40 text-[9px] font-mono animate-fade-in">
              <div className="text-blue-400 font-bold mb-1">WEIGHT_MODE_ACTIVE</div>
              <div className="text-white/40">S: 45px | F: 20%</div>
            </div>
          )}

          <div className="absolute bottom-4 right-6 text-[10px] font-black text-white/5 uppercase tracking-[0.5em]">
            MR. VOID RENDER_ENGINE_v4
          </div>
        </div>
      </div>

      {/* Tool Properties Floating Bar */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 px-4 py-2 bg-neutral-900 border border-white/10 rounded shadow-2xl flex items-center gap-6">
        <div className="flex items-center gap-2">
           <span className="text-[9px] font-black uppercase tracking-widest text-white/40">Tamanho:</span>
           <input type="range" className="w-24 accent-white h-1 bg-white/10 rounded-full appearance-none" />
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[9px] font-black uppercase tracking-widest text-white/40">Pressão:</span>
           <div className="w-4 h-4 bg-white/10 border border-white/20 flex items-center justify-center text-[8px]">✓</div>
        </div>
        <div className="w-px h-4 bg-white/10"></div>
        <div className="text-[9px] font-black uppercase tracking-widest text-white/80 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-blue-500"></span>
          {activeTool.replace('-', ' ')}
        </div>
      </div>
    </div>
  );
};
