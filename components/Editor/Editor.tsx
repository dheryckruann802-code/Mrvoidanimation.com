
import React, { useState } from 'react';
import { Toolbar } from './Toolbar';
import { Viewport } from './Viewport';
import { RightPanel } from './RightPanel';
import { BottomPanel } from './BottomPanel';
import { TopBar } from './TopBar';
import { ExportModal } from './ExportModal';

interface EditorProps {
  onExit: () => void;
}

export type EditorTab = 'timeline' | 'nodeview' | 'audio';

export const Editor: React.FC<EditorProps> = ({ onExit }) => {
  const [activeTool, setActiveTool] = useState('brush');
  const [activeBottomTab, setActiveBottomTab] = useState<EditorTab>('timeline');
  const [showExport, setShowExport] = useState(false);

  return (
    <div className="h-screen w-screen bg-[#0a0a0a] text-white flex flex-col overflow-hidden select-none font-sans">
      {/* Top Bar */}
      <TopBar onExit={onExit} onOpenExport={() => setShowExport(true)} />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Toolbar */}
        <Toolbar activeTool={activeTool} onSelectTool={setActiveTool} />

        {/* Center Viewport */}
        <div className="flex-1 flex flex-col min-w-0 bg-[#000] relative">
          <Viewport activeTool={activeTool} />
          
          {/* Bottom Panel (Timeline/NodeView/Audio) */}
          <BottomPanel 
            activeTab={activeBottomTab} 
            onTabChange={setActiveBottomTab} 
          />
        </div>

        {/* Right Panel (Rigging/Properties/AudioFX) */}
        <RightPanel activeTab={activeBottomTab} />
      </div>

      {/* Export Modal Overlay */}
      {showExport && <ExportModal onClose={() => setShowExport(false)} />}

      {/* Status Bar */}
      <div className="h-6 bg-black border-t border-white/5 flex items-center px-4 justify-between text-[10px] uppercase font-bold text-white/30 tracking-widest shrink-0">
        <div className="flex gap-4">
          <span>FPS: 24.00</span>
          <span>S: 1920x1080</span>
          <span>GPU: RENDER_ACTIVE</span>
        </div>
        <div className="flex gap-4 text-white/50">
          <span className="hover:text-white cursor-pointer transition-colors">BITRATE: 320KBPS</span>
          <span className="text-green-500/60">CONNECTED</span>
        </div>
      </div>
    </div>
  );
};
