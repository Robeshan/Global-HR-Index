import React from 'react';
import { 
  BarChart3, Building2, Award, MailOpen, Layers, MessageSquare, 
  Settings2, HelpCircle, ArrowLeft, CreditCard, ShieldCheck, Bookmark, FileText,
  Megaphone, TrendingUp, User
} from 'lucide-react';
import { useApp } from '../AppContext';

interface DashboardSidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  setView: (view: string) => void;
  isPremium?: boolean;
}

export const DashboardSidebar: React.FC<DashboardSidebarProps> = ({ 
  activeTab, 
  setActiveTab, 
  setView,
  isPremium = false 
}) => {
  const { currentUser, companies } = useApp();
  const matchedCompany = companies.find(c => c.id === currentUser.companyId);

  const menuItems = matchedCompany ? [
    { id: 'overview', label: 'Dashboard Overview', icon: BarChart3 },
    { id: 'saved', label: 'My Saved Favorites', icon: Bookmark },
    { id: 'profile', label: 'Company Profile', icon: Building2 },
    { id: 'services', label: 'Our Services', icon: Layers },
    { id: 'traffic', label: 'Traffic & Visitor Monitor', icon: TrendingUp },
    { id: 'ads', label: 'Display Ads Campaigns', icon: Megaphone },
    { id: 'reviews', label: 'Review Hub', icon: MessageSquare },
    { id: 'disputes', label: 'Review Disputes', icon: ShieldCheck },
    { id: 'insights', label: 'Industry Insights (CMS)', icon: FileText },
    { id: 'badges', label: 'Trust Badges', icon: Award },
    { id: 'leads', label: 'Leads Received', icon: MailOpen, premiumOnly: true },
    { id: 'subscription', label: 'Subscription Plan', icon: CreditCard },
  ] : (
    currentUser.role === 'Reviewer' ? [
      { id: 'reviewer-profile', label: 'Reviewer Account', icon: User },
      { id: 'reviewer-reviews', label: 'My Review History', icon: MessageSquare },
      { id: 'saved', label: 'My Saved Favorites', icon: Bookmark },
    ] : [
      { id: 'saved', label: 'My Saved Favorites', icon: Bookmark },
      { id: 'claim-profile', label: 'Claim a Vendor Profile', icon: Building2 },
    ]
  );

  return (
    <aside className="w-full md:w-64 bg-white border-r border-[#E8E5DC] shrink-0 flex flex-col justify-between">
      <div className="p-6">
        {/* Company/User Header Block */}
        <div className="border-b border-[#F1EFE9] pb-4 mb-6">
          <button 
            onClick={() => setView('home')}
            className="flex items-center gap-1.5 text-xs text-[#667085] hover:text-[#111111] font-medium mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Public site</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#151515] text-white flex items-center justify-center font-bold text-sm">
              {matchedCompany ? matchedCompany.logo_url : currentUser.name.substring(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0">
              <h4 className="font-bold text-[#111111] text-sm truncate leading-tight">
                {matchedCompany ? matchedCompany.name : currentUser.name}
              </h4>
              <div className="flex items-center gap-1 mt-0.5">
                {matchedCompany ? (
                  isPremium ? (
                    <span className="bg-[#FFF9E6] text-[#8A6D29] text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border border-[#FFEBB3]">
                      Premium Tier
                    </span>
                  ) : (
                    <span className="bg-gray-100 text-[#667085] text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border border-gray-200">
                      Free Tier
                    </span>
                  )
                ) : (
                  <span className="bg-indigo-50 text-indigo-700 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded border border-indigo-100">
                    {currentUser.role}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Tab Items */}
        <nav className="space-y-1">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                  isActive 
                    ? 'bg-[#151515] text-white' 
                    : 'text-[#667085] hover:text-[#111111] hover:bg-[#F7F5EF]'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.premiumOnly && !isPremium && (
                  <span className="bg-[#FFEBB3] text-[#8A6D29] text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                    Lock
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Support footer */}
      <div className="p-6 border-t border-[#F1EFE9]">
        <div className="bg-[#F7F5EF] rounded-xl p-3 border border-[#E8E5DC] text-[11px] text-[#667085] space-y-2">
          <div className="font-bold text-[#111111] flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#8BAE7C]" />
            <span>Need Help?</span>
          </div>
          <p className="leading-relaxed">Contact our dedicated HR platform trust consultants.</p>
          <a href="mailto:trust@hrindex.global" className="block text-[#151515] font-semibold hover:underline">
            trust@hrindex.global
          </a>
        </div>
      </div>
    </aside>
  );
};
