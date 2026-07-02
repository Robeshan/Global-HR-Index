import React, { useState } from 'react';
import { Eye, MousePointer } from 'lucide-react';

interface AdSlotProps {
  id: string;
  placementName: string;
  className?: string;
  size?: 'leaderboard' | 'sidebar' | 'inline';
}

export const AdSlot: React.FC<AdSlotProps> = ({ 
  id, 
  placementName, 
  className = '', 
  size = 'leaderboard' 
}) => {
  const [clicks, setClicks] = useState(0);
  const [hasClicked, setHasClicked] = useState(false);

  const simulateClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!hasClicked) {
      setClicks(prev => prev + 1);
      setHasClicked(true);
      // Optional: we can track this locally in state or localstorage as ad performance
      const savedStats = localStorage.getItem('ad_stats') || '{}';
      const stats = JSON.parse(savedStats);
      stats[id] = (stats[id] || 0) + 1;
      localStorage.setItem('ad_stats', JSON.stringify(stats));
    }
  };

  const adStyles = {
    leaderboard: 'w-full min-h-[90px] py-4',
    sidebar: 'w-full min-h-[250px] p-4',
    inline: 'w-full min-h-[120px] p-4'
  };

  return (
    <div className={`mx-auto ${adStyles[size]} ${className}`}>
      <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider text-[#667085] px-1 mb-1.5 select-none">
        <span>Sponsored Advertisement Slot</span>
        <span className="text-[#8BAE7C] font-semibold">{placementName}</span>
      </div>

      <div 
        onClick={simulateClick}
        className="w-full h-full bg-[#FCFAF5] border border-dashed border-[#C5BFA5] rounded-xl flex flex-col items-center justify-center p-6 text-center group cursor-pointer transition-colors hover:bg-[#FAF4E5] hover:border-[#151515] relative overflow-hidden"
      >
        <div className="absolute top-1 right-2 flex items-center gap-2 text-[9px] font-mono text-[#9C9579]">
          <span className="flex items-center gap-0.5">
            <Eye className="w-2.5 h-2.5" />
            <span>Simulated View</span>
          </span>
          <span className="flex items-center gap-0.5">
            <MousePointer className="w-2.5 h-2.5" />
            <span>{clicks} Click{clicks !== 1 ? 's' : ''}</span>
          </span>
        </div>

        <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#9C9579] group-hover:text-[#151515] transition-colors">
          Google AdSense Area
        </span>
        <span className="text-[10px] text-[#A8A183] mt-1 max-w-md leading-relaxed font-sans">
          This container serves as a zero-layout-shift placeholder for Google AdSense campaigns. Click to simulate ad engagement.
        </span>

        {hasClicked && (
          <span className="absolute bottom-1 text-[9px] text-[#446633] font-semibold font-sans">
            ✓ Click tracked successfully in Admin Dashboard!
          </span>
        )}
      </div>
    </div>
  );
};
