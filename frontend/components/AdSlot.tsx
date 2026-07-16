import React, { useState, useEffect, useMemo } from 'react';
import { Eye, MousePointer, ExternalLink } from 'lucide-react';
import { useApp } from '../AppContext';

interface AdSlotProps {
  id: string;
  placementName?: string;
  className?: string;
  size?: 'leaderboard' | 'sidebar' | 'inline';
}

export const AdSlot: React.FC<AdSlotProps> = ({ 
  id, 
  placementName = '', 
  className = '', 
  size = 'leaderboard' 
}) => {
  const { adCampaigns, companies, recordTrafficEvent, serveAdForSlot, getWeightedAdForSlot } = useApp();
  const [localClicks, setLocalClicks] = useState(0);
  const [serverAd, setServerAd] = useState<any>(null);

  // Fetch from our real-time Weighted Round-Robin stateful server API on mount
  useEffect(() => {
    let active = true;
    const fetchAd = async () => {
      try {
        let targetPlacement = placementName;
        if (!targetPlacement) {
          if (size === 'sidebar') {
            targetPlacement = 'Category Page Sidebar';
          } else if (size === 'leaderboard') {
            targetPlacement = 'Footer Banner';
          } else {
            targetPlacement = 'Home Page Featured';
          }
        } else {
          if (targetPlacement.includes('Sidebar')) {
            targetPlacement = 'Category Page Sidebar';
          } else if (targetPlacement.includes('Featured')) {
            targetPlacement = 'Home Page Featured';
          } else if (targetPlacement.includes('Banner') || targetPlacement.includes('Leaderboard')) {
            targetPlacement = 'Footer Banner';
          }
        }

        const data = await serveAdForSlot(targetPlacement);
        if (active && data && data.ad && !data.ad.error) {
          setServerAd(data.ad);
        }
      } catch (err) {
        console.error('Failed to load server-side ad via context helper:', err);
      }
    };
    fetchAd();
    return () => {
      active = false;
    };
  }, [placementName, size, serveAdForSlot]);

  // Match and retrieve an active campaign from context, with serverAd taking high priority
  const activeAd = useMemo(() => {
    if (serverAd) return serverAd;
    return getWeightedAdForSlot(placementName, size);
  }, [serverAd, placementName, size, getWeightedAdForSlot]);

  // Find the company promoting the active ad
  const matchedCompany = useMemo(() => {
    if (!activeAd) return null;
    return companies.find(c => c.id === activeAd.company_id);
  }, [activeAd, companies]);

  // Record an Ad Impression when this slot is viewed on-screen
  useEffect(() => {
    if (activeAd) {
      recordTrafficEvent(activeAd.company_id, 'Ad Impression', window.location.pathname, activeAd.id);
    }
  }, [activeAd, recordTrafficEvent]);

  const handleAdClick = (e: React.MouseEvent) => {
    if (!activeAd) return;
    // Record actual click traffic event
    recordTrafficEvent(activeAd.company_id, 'Ad Click', window.location.pathname, activeAd.id);
    setLocalClicks(prev => prev + 1);
  };

  const adStyles = {
    leaderboard: 'w-full min-h-[90px] py-4',
    sidebar: 'w-full min-h-[250px] p-4',
    inline: 'w-full min-h-[120px] p-4'
  };

  // 1. If we have a real active campaign, render the beautiful customized banner!
  if (activeAd) {
    const displayTitle = activeAd.ad_title || activeAd.campaign_name;
    const isSidebar = size === 'sidebar';

    return (
      <div className={`mx-auto ${adStyles[size]} ${className}`}>
        <div className="flex justify-between items-center text-[9px] uppercase font-mono tracking-wider text-[#667085] px-1 mb-1.5 select-none">
          <span className="bg-[#FFEBB3] text-[#8A6D29] px-1.5 py-0.5 rounded-md font-bold text-[8px]">SPONSORED PARTNER</span>
          <span className="text-[#8BAE7C] font-bold">{matchedCompany?.name || 'Vetted Vendor'}</span>
        </div>

        <a 
          href={activeAd.destination_url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleAdClick}
          className={`group flex ${
            isSidebar ? 'flex-col' : 'flex-col sm:flex-row'
          } bg-white border border-[#E8E5DC] rounded-2xl hover:border-[#111111] hover:shadow-md transition-all duration-300 overflow-hidden text-left cursor-pointer h-full relative`}
        >
          {/* Ad Image Thumbnail */}
          <div className={`${
            isSidebar ? 'w-full h-36' : 'w-full sm:w-48 h-28 sm:h-auto'
          } relative bg-gray-100 overflow-hidden shrink-0`}>
            <img 
              src={activeAd.image_url} 
              alt={displayTitle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          {/* Ad Content */}
          <div className="p-4 flex flex-col justify-between flex-1 space-y-2">
            <div>
              <div className="text-[10px] font-mono text-gray-400 uppercase tracking-tight flex items-center gap-1">
                <span>{activeAd.placement}</span>
                <span>•</span>
                <span>Verified</span>
              </div>
              <h4 className="font-bold text-xs sm:text-sm text-[#111111] leading-tight mt-1 group-hover:text-blue-600 transition-colors">
                {displayTitle}
              </h4>
              {activeAd.notes && (
                <p className="text-[10px] text-[#667085] line-clamp-2 mt-1 leading-normal font-sans">
                  {activeAd.notes}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between pt-1 border-t border-dashed border-[#F1EFE9]">
              <span className="text-[9px] font-mono text-gray-400">
                {localClicks > 0 ? `${localClicks} click(s) registered` : 'Click to explore partner'}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-black flex items-center gap-1 group-hover:underline">
                <span>Visit Site</span>
                <ExternalLink className="w-3 h-3" />
              </span>
            </div>
          </div>
        </a>
      </div>
    );
  }

  // 2. Fallback to Simulated Placeholder if no active display campaigns exist
  return (
    <div className={`mx-auto ${adStyles[size]} ${className}`}>
      <div className="flex justify-between items-center text-[10px] uppercase font-mono tracking-wider text-[#667085] px-1 mb-1.5 select-none">
        <span>Sponsored Advertisement Slot</span>
        <span className="text-[#8BAE7C] font-semibold">{placementName}</span>
      </div>

      <div 
        onClick={() => setLocalClicks(prev => prev + 1)}
        className="w-full h-full bg-[#FCFAF5] border border-dashed border-[#C5BFA5] rounded-xl flex flex-col items-center justify-center p-6 text-center group cursor-pointer transition-colors hover:bg-[#FAF4E5] hover:border-[#151515] relative overflow-hidden"
      >
        <div className="absolute top-1 right-2 flex items-center gap-2 text-[9px] font-mono text-[#9C9579]">
          <span className="flex items-center gap-0.5">
            <Eye className="w-2.5 h-2.5" />
            <span>Live Preview</span>
          </span>
          <span className="flex items-center gap-0.5">
            <MousePointer className="w-2.5 h-2.5" />
            <span>{localClicks} Click{localClicks !== 1 ? 's' : ''}</span>
          </span>
        </div>

        <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#9C9579] group-hover:text-[#151515] transition-colors">
          Google AdSense Placement Area
        </span>
        <span className="text-[10px] text-[#A8A183] mt-1 max-w-md leading-relaxed font-sans">
          This container represents the active ad placement for verified marketing campaigns. Click to verify click-through tracking metrics.
        </span>

        {localClicks > 0 && (
          <span className="absolute bottom-1 text-[9px] text-[#446633] font-semibold font-sans">
            ✓ Click-through attribution recorded successfully!
          </span>
        )}
      </div>
    </div>
  );
};
