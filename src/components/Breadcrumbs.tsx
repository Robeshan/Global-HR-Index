import React from 'react';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbsProps {
  levels: { name: string; view?: string }[];
  setView: (view: string) => void;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ levels, setView }) => {
  return (
    <nav className="flex items-center space-x-2 text-xs text-slate-500 py-3 px-1 flex-wrap font-sans border-b border-slate-100/80 mb-4 select-none" aria-label="Breadcrumb">
      <button 
        onClick={() => setView('home')} 
        className="flex items-center gap-1 hover:text-indigo-600 transition-colors cursor-pointer text-slate-400 font-bold"
      >
        <Home className="w-3.5 h-3.5" />
        <span className="sr-only">Home</span>
      </button>

      {levels.map((level, index) => {
        const isLast = index === levels.length - 1;
        return (
          <div key={index} className="flex items-center space-x-2">
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-300" />
            {isLast || !level.view ? (
              <span className="font-bold text-slate-800 truncate max-w-[220px] font-mono text-[10px] tracking-wider uppercase bg-slate-100 px-2 py-0.5 rounded">
                {level.name}
              </span>
            ) : (
              <button
                onClick={() => setView(level.view!)}
                className="hover:text-indigo-600 hover:underline transition-all truncate max-w-[150px] cursor-pointer font-bold uppercase text-[10px] tracking-wider"
              >
                {level.name}
              </button>
            )}
          </div>
        );
      })}
    </nav>
  );
};

