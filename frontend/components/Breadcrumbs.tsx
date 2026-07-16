import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbLevel {
  name: string;
  view?: string;
}

interface BreadcrumbsProps {
  levels: BreadcrumbLevel[];
  setView: (view: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ levels, setView }) => {
  return (
    <nav className="flex items-center flex-wrap gap-1.5 text-xs text-[#667085] font-mono select-none py-1">
      {/* Home link */}
      <button 
        onClick={() => setView('home')}
        className="flex items-center gap-1 hover:text-[#111111] transition-colors cursor-pointer"
      >
        <Home className="w-3.5 h-3.5" />
        <span>Home</span>
      </button>

      {levels.map((level, index) => (
        <React.Fragment key={index}>
          <ChevronRight className="w-3 h-3 text-[#C5BFA5] shrink-0" />
          
          {level.view ? (
            <button
              onClick={() => setView(level.view!)}
              className="hover:text-[#111111] transition-colors font-medium cursor-pointer"
            >
              {level.name}
            </button>
          ) : (
            <span className="text-[#111111] font-semibold truncate max-w-[200px] sm:max-w-xs">
              {level.name}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};
