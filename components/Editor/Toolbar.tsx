
import React from 'react';

const ToolButton: React.FC<{ 
  id: string; 
  icon: string; 
  label: string; 
  active: boolean; 
  onClick: () => void 
}> = ({ id, icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    title={label}
    className={`w-10 h-10 flex items-center justify-center transition-all relative group ${
      active ? 'bg-white text-black shadow-inner scale-95' : 'text-white/40 hover:bg-white/10 hover:text-white'
    }`}
  >
    <span className="text-lg">{icon}</span>
    <div className="absolute left-full ml-2 px-2 py-1 bg-black border border-white/20 text-[9px] font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-2xl">
      {label}
    </div>
  </button>
);

export const Toolbar: React.FC<{ activeTool: string; onSelectTool: (id: string) => void }> = ({ activeTool, onSelectTool }) => {
  const tools = [
    { id: 'brush', icon: '🎨', label: 'Pincel de Textura' },
    { id: 'pencil', icon: '✏️', label: 'Lápis Vetorial' },
    { id: 'cutter', icon: '✂️', label: 'Cutter Tool' },
    { id: 'paint', icon: '🪣', label: 'Balde de Tinta' },
    { id: 'separator1', icon: '—', label: '', isSeparator: true },
    { id: 'add-point', icon: '➕', label: 'Add Point (Smart)' },
    { id: 'curvature', icon: '〰️', label: 'Curvature Tool' },
    { id: 'weight-brush', icon: '🖌️', label: 'Pincel de Pesos' },
    { id: 'magnet', icon: '🧲', label: 'Magnet Tool' },
    { id: 'edge-hide', icon: '👁️', label: 'Edge Hide' },
    { id: 'separator2', icon: '—', label: '', isSeparator: true },
    { id: 'camera', icon: '🎥', label: 'Câmera Multi-plano' },
    { id: '3d', icon: '🧊', label: '3D Workspace' },
  ];

  return (
    <div className="w-10 bg-[#000] border-r border-white/10 flex flex-col py-2 shrink-0 z-20">
      {tools.map((tool, idx) => 
        tool.isSeparator ? (
          <div key={`sep-${idx}`} className="h-px bg-white/10 my-2 mx-2"></div>
        ) : (
          <ToolButton 
            key={tool.id} 
            id={tool.id} 
            icon={tool.icon} 
            label={tool.label} 
            active={activeTool === tool.id} 
            onClick={() => onSelectTool(tool.id)} 
          />
        )
      )}
    </div>
  );
};
