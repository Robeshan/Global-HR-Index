import React from 'react';
import { useApp } from '../AppContext';
import { Landmark, ArrowRight, Layers, Globe, GraduationCap } from 'lucide-react';

interface CategoriesProps {
  setView: (view: string) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ setView }) => {
  const { categories, companies } = useApp();

  const groups = [
    {
      title: 'HR Software Solutions',
      id: 'hr-software',
      description: 'Cloud systems to digitize administrative records, evaluate employee metrics, and compile reports.',
      icon: Layers,
      accent: 'bg-[#DDEBFF] text-[#1D4ED8]',
      items: categories.filter(cat => cat.parent_id === 'hr-software')
    },
    {
      title: 'HR Strategic Services',
      id: 'hr-services',
      description: 'Localized consultancy, executive headhunting agencies, and talent scaling process outsourcing.',
      icon: Landmark,
      accent: 'bg-[#FCF4E3] text-[#B87A00]',
      items: categories.filter(cat => cat.parent_id === 'hr-services')
    },
    {
      title: 'Global Employment & EOR',
      id: 'global-employment',
      description: 'Professional employer networks managing compliance payroll, foreign taxation, and risk management.',
      icon: Globe,
      accent: 'bg-[#EBF7E7] text-[#446633]',
      items: categories.filter(cat => cat.parent_id === 'global-employment')
    },
    {
      title: 'Talent & Job Platforms',
      id: 'job-talent-platforms',
      description: 'Interactive boards, screening tests, and scheduling automations to accelerate candidate workflows.',
      icon: GraduationCap,
      accent: 'bg-[#EEECFC] text-[#4E41B5]',
      items: categories.filter(cat => cat.parent_id === 'job-talent-platforms' || !cat.parent_id) // Fallback
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">Directories & Verticals</h1>
        <p className="text-sm text-[#667085] mt-1.5 max-w-2xl leading-relaxed">
          Navigate our global directory structures to review performance standards, client feedback, and algorithmic rankings within specific human resource niches.
        </p>
      </div>

      <div className="space-y-12">
        {groups.map(group => {
          const GroupIcon = group.icon;
          if (group.items.length === 0) return null;

          return (
            <div key={group.id} className="space-y-6">
              {/* Group Header */}
              <div className="flex items-center gap-3 border-b border-[#E8E5DC] pb-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${group.accent}`}>
                  <GroupIcon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-[#111111] leading-tight">{group.title}</h2>
                  <p className="text-xs text-[#667085] mt-0.5">{group.description}</p>
                </div>
              </div>

              {/* Grid lists */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.items.map(cat => {
                  const registeredCount = companies.filter(
                    c => c.main_category_id === cat.id && c.status === 'Approved'
                  ).length;

                  return (
                    <div 
                      key={cat.id}
                      onClick={() => setView(`category/${cat.slug}`)}
                      className="bg-white border border-[#E8E5DC] rounded-2xl p-6 hover:shadow-md hover:border-[#151515] transition-all cursor-pointer group flex flex-col justify-between h-48"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h3 className="font-bold text-[#111111] text-base group-hover:text-blue-600 transition-colors">
                            {cat.name}
                          </h3>
                          <span className="bg-gray-100 text-gray-600 text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border border-gray-200">
                            {registeredCount} vendor{registeredCount !== 1 ? 's' : ''}
                          </span>
                        </div>
                        <p className="text-xs text-[#667085] leading-relaxed line-clamp-3">
                          {cat.description}
                        </p>
                      </div>

                      <div className="text-xs font-semibold text-[#151515] pt-2 flex items-center gap-1 group-hover:gap-1.5 transition-all">
                        <span>Browse category directory</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
