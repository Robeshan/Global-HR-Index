import React from 'react';
import { Check, HelpCircle } from 'lucide-react';

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

interface PricingCardProps {
  plan: PricingPlan;
  onSelect: () => void;
  currentPlan?: string;
}

export const PricingCard: React.FC<PricingCardProps> = ({ plan, onSelect, currentPlan }) => {
  const isCurrent = currentPlan === plan.name;

  return (
    <div 
      className={`bg-white border rounded-[20px] p-8 flex flex-col justify-between transition-all relative ${
        plan.popular 
          ? 'border-[#151515] shadow-lg ring-1 ring-[#151515]' 
          : 'border-[#E8E5DC] hover:shadow-md'
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#151515] text-[#F7F5EF] text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full border border-black shadow">
          Best Value Choice
        </span>
      )}

      <div className="space-y-6">
        {/* Tier Name */}
        <div className="text-left">
          <h3 className="text-lg font-bold text-[#111111]">{plan.name} Plan</h3>
          <p className="text-xs text-[#667085] mt-1.5 leading-relaxed">{plan.description}</p>
        </div>

        {/* Pricing tag */}
        <div className="flex items-baseline gap-1 text-left">
          <span className="text-3xl font-extrabold font-mono text-[#111111]">{plan.price}</span>
          {plan.period && <span className="text-xs text-[#667085] font-sans">/{plan.period}</span>}
        </div>

        {/* Features Checklist */}
        <ul className="space-y-3 pt-4 border-t border-[#F1EFE9]">
          {plan.features.map((feat, index) => (
            <li key={index} className="flex items-start gap-2.5 text-xs text-[#111111]">
              <div className="w-4 h-4 rounded-full bg-[#EBF7E7] flex items-center justify-center shrink-0 mt-0.5 border border-[#D4EAD0]">
                <Check className="w-3 h-3 text-[#446633] stroke-[3]" />
              </div>
              <span className="leading-tight">{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-8">
        <button
          onClick={onSelect}
          disabled={isCurrent}
          className={`w-full py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer ${
            isCurrent
              ? 'bg-[#EBF7E7] text-[#446633] border border-[#D4EAD0] cursor-default'
              : plan.popular
                ? 'bg-[#151515] hover:bg-[#333] text-white shadow-md'
                : 'bg-white hover:bg-gray-50 text-[#151515] border border-[#E8E5DC]'
          }`}
        >
          {isCurrent ? 'Your Current Active Plan' : plan.cta}
        </button>
      </div>
    </div>
  );
};
export type { PricingPlan };
