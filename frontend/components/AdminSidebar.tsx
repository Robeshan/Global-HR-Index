import React from 'react';
import { 
  Building2, MessageSquare, Award, Star, ListCollapse, Landmark, 
  Settings2, ArrowLeft, ShieldAlert, FileEdit, Users, HelpCircle, Mail,
  Megaphone, Globe
} from 'lucide-react';

interface AdminSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  setView: (view: string) => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  setView 
}) => {
  const menuItems = [
    { id: 'companies', label: 'Registered Directory', icon: Building2 },
    { id: 'claims', label: 'Company Claims', icon: Users },
    { id: 'reviews', label: 'Review Moderation', icon: MessageSquare },
    { id: 'vendor_insights', label: 'Vendor Insights (CMS)', icon: FileEdit },
    { id: 'rankings', label: 'Rankings Editor', icon: Star },
    { id: 'badges', label: 'Trust Badges Manager', icon: Award },
    { id: 'blog', label: 'CMS Blog System', icon: FileEdit },
    { id: 'cms_general', label: 'General CMS Editor', icon: Settings2 },
    { id: 'seo_manager', label: 'SEO Manager', icon: Globe },
    { id: 'ads', label: 'Display Ads Queue', icon: Megaphone },
    { id: 'newsletter', label: 'Newsletter Signups', icon: Mail },
  ];

  return (
    <aside className="w-full md:w-64 bg-white border-r border-[#E8E5DC] shrink-0 flex flex-col justify-between">
      <div className="p-6">
        {/* Admin Header */}
        <div className="border-b border-[#F1EFE9] pb-4 mb-6">
          <button 
            onClick={() => setView('home')}
            className="flex items-center gap-1.5 text-xs text-[#667085] hover:text-[#111111] font-medium mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Exit to Public site</span>
          </button>
          <div className="flex items-center gap-2 text-[#8A6D29]">
            <ShieldAlert className="w-5 h-5 stroke-[2.5]" />
            <div className="text-left">
              <h4 className="font-extrabold text-xs tracking-wider uppercase leading-none">
                Super Admin
              </h4>
              <span className="text-[10px] text-[#667085] font-mono leading-none block mt-1">Control Hub</span>
            </div>
          </div>
        </div>

        {/* Tab Links */}
        <nav className="space-y-1">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                  isActive 
                    ? 'bg-[#151515] text-white' 
                    : 'text-[#667085] hover:text-[#111111] hover:bg-[#F7F5EF]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Admin stats */}
      <div className="p-6 border-t border-[#F1EFE9]">
        <div className="bg-[#FFF9E6] border border-[#FFEBB3] rounded-xl p-3.5 text-[11px] text-[#8A6D29] space-y-1">
          <div className="font-bold uppercase tracking-wider text-[10px]">Administrative Lock</div>
          <p className="leading-relaxed">Platform actions instantly recalculate directory rankings and user trust metrics globally.</p>
        </div>
      </div>
    </aside>
  );
};
