import React from 'react';
import { useApp } from '../AppContext';
import { PricingCard, PricingPlan } from '../components/PricingCard';
import { ArrowLeft, Check, HelpCircle } from 'lucide-react';

interface PricingProps {
  setView: (view: string) => void;
}

export const Pricing: React.FC<PricingProps> = ({ setView }) => {
  const { currentUser, upgradeSubscription, companies } = useApp();

  const matchedCompany = companies.find(c => c.owner_user_id === currentUser.id || c.id === currentUser.companyId);

  const plans: PricingPlan[] = [
    {
      name: 'Free',
      price: '$0',
      period: '',
      description: 'Establish directory presence and request reviews from active clients.',
      features: [
        'Standard public directory listing',
        'Basic company descriptions',
        'Website redirection link',
        '1 Primary Category assignment',
        'Standard reviews collection'
      ],
      cta: 'Get Started (Free)'
    },
    {
      name: 'Starter',
      price: '$10',
      period: 'month',
      description: 'Enhance your search presence and enable direct lead captures.',
      features: [
        'Everything in Free',
        'Verified Website Badge check',
        'Dynamic lead capture contacts form',
        'Screenshots/visual portfolio gallery',
        'Direct responses to customer reviews'
      ],
      cta: 'Upgrade to Starter'
    },
    {
      name: 'Premium',
      price: '$20',
      period: 'month',
      description: 'Boost trust metrics and embed validated ratings widgets natively.',
      popular: true,
      features: [
        'Everything in Starter',
        'Premium Partner Badge assignment',
        'Full Leads Inbox details',
        'Copyable HTML Badge Embed Code',
        'Profile analytics performance logs',
        'Featured profile borders'
      ],
      cta: 'Upgrade to Premium'
    }
  ];

  const handleSelectPlan = (planName: any) => {
    if (!matchedCompany) {
      alert('To select a subscription plan, please register or claim your HR company directory profile first.');
      setView('add-company');
    } else {
      upgradeSubscription(matchedCompany.id, planName);
      alert(`Success! Plan updated to ${planName} for ${matchedCompany.name}. Check your Vendor Dashboard!`);
      setView('dashboard');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left animate-fadeIn">
      {/* Header */}
      <div className="space-y-3 text-center max-w-3xl mx-auto">
        <span className="inline-block bg-[#151515] text-[#F7F5EF] text-[10px] font-bold uppercase tracking-widest px-3.5 py-1 rounded-full">
          Transparent Subscriptions
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">Flexible Directory Listing Plans</h1>
        <p className="text-sm text-[#667085] leading-relaxed">
          Scale your global candidate pipelines and highlight trust scores. Select a layout that fits your expansion objectives.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
        {plans.map(plan => (
          <PricingCard 
            key={plan.name}
            plan={plan}
            onSelect={() => handleSelectPlan(plan.name)}
          />
        ))}
      </div>

      {/* Comparison table */}
      <div className="border-t border-[#E8E5DC] pt-12 space-y-6 max-w-4xl mx-auto">
        <h3 className="font-extrabold text-base text-[#111111] text-center uppercase tracking-wider text-xs">Feature Checklist Breakdown</h3>
        
        <div className="bg-white border border-[#E8E5DC] rounded-[20px] overflow-hidden shadow-sm">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-[#FCFAF5] border-b border-[#E8E5DC] text-[10px] uppercase tracking-wider text-[#667085] font-bold">
                <th className="p-4">Capability</th>
                <th className="p-4 text-center">Free</th>
                <th className="p-4 text-center">Starter</th>
                <th className="p-4 text-center">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1EFE9]">
              <tr>
                <td className="p-4 font-medium text-gray-700">Listing Categories</td>
                <td className="p-4 text-center font-mono text-gray-500">1 Core</td>
                <td className="p-4 text-center font-mono text-gray-800 font-semibold">Up to 3</td>
                <td className="p-4 text-center font-mono text-green-700 font-bold">Unlimited</td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-gray-700">Star Ratings collection</td>
                <td className="p-4 text-center"><Check className="w-4 h-4 text-green-600 mx-auto" /></td>
                <td className="p-4 text-center"><Check className="w-4 h-4 text-green-600 mx-auto" /></td>
                <td className="p-4 text-center"><Check className="w-4 h-4 text-green-600 mx-auto" /></td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-gray-700">Verification Request</td>
                <td className="p-4 text-center text-gray-300">-</td>
                <td className="p-4 text-center"><Check className="w-4 h-4 text-green-600 mx-auto" /></td>
                <td className="p-4 text-center"><Check className="w-4 h-4 text-green-600 mx-auto" /></td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-gray-700">Lead captures box</td>
                <td className="p-4 text-center text-gray-300">-</td>
                <td className="p-4 text-center font-semibold text-gray-500">Blur/Limited</td>
                <td className="p-4 text-center"><Check className="w-4 h-4 text-green-600 mx-auto" /></td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-gray-700">Embed Widget Engine</td>
                <td className="p-4 text-center text-gray-300">-</td>
                <td className="p-4 text-center text-gray-300">-</td>
                <td className="p-4 text-center"><Check className="w-4 h-4 text-green-600 mx-auto" /></td>
              </tr>
              <tr>
                <td className="p-4 font-medium text-gray-700">Profile Border Boosting</td>
                <td className="p-4 text-center text-gray-300">-</td>
                <td className="p-4 text-center text-gray-300">-</td>
                <td className="p-4 text-center"><Check className="w-4 h-4 text-green-600 mx-auto" /></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
