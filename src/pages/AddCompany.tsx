import React, { useState } from 'react';
import { useApp } from '../AppContext';
import { ArrowLeft, Building2, HelpCircle } from 'lucide-react';

interface AddCompanyProps {
  setView: (view: string) => void;
}

export const AddCompany: React.FC<AddCompanyProps> = ({ setView }) => {
  const { categories, submitCompany } = useApp();

  const [name, setName] = useState('');
  const [website, setWebsite] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('Singapore');
  const [categoryId, setCategoryId] = useState('');
  const [desc, setDesc] = useState('');
  const [about, setAbout] = useState('');
  const [logoChar, setLogoChar] = useState('');
  const [size, setSize] = useState('11-50');
  const [pricing, setPricing] = useState('Subscription / Per Employee');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !website || !city || !categoryId || !desc || !about) {
      alert('Please fill out all mandatory fields.');
      return;
    }

    submitCompany({
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      logo_url: logoChar.trim().substring(0, 2).toUpperCase() || name.substring(0, 2).toUpperCase(),
      website,
      city,
      country,
      main_category_id: categoryId,
      description: desc,
      about,
      company_size: size,
      pricing_model: pricing,
      founded_year: 2020,
      target_customers: ['SMBs', 'Enterprise'],
      languages: ['English'],
      regions_served: ['Southeast Asia'],
      subcategories: []
    });

    setSuccess(true);
    // Reset
    setName('');
    setWebsite('');
    setCity('');
    setCategoryId('');
    setDesc('');
    setAbout('');
    setLogoChar('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-left animate-fadeIn">
      {/* Header */}
      <div className="space-y-2">
        <button 
          onClick={() => setView('home')} 
          className="flex items-center gap-1.5 text-xs text-[#667085] hover:text-[#111111] font-semibold mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>
        <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">Register Your HR Platform</h1>
        <p className="text-sm text-[#667085] max-w-2xl">
          Apply to list on HR Index. Our vetting coordinators check corporate sites inside 48 business hours.
        </p>
      </div>

      {success ? (
        <div className="bg-[#EBF7E7] border-2 border-dashed border-[#D4EAD0] text-[#446633] rounded-[24px] p-8 text-center space-y-4">
          <Building2 className="w-12 h-12 text-[#8BAE7C] mx-auto animate-bounce" />
          <h3 className="font-extrabold text-xl">✓ Listing Registration Submitted!</h3>
          <p className="text-xs text-[#667085] max-w-md mx-auto leading-relaxed">
            Your human resources agency or SaaS software application details are recorded. Simulators can switch to the **Super Admin Panel** in the top header right now to instantly approve this pending registry item!
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button 
              onClick={() => {
                // Route to Admin Panel
                setView('admin');
              }}
              className="bg-[#151515] text-[#F7F5EF] px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider"
            >
              Go to Admin Panel
            </button>
            <button 
              onClick={() => setSuccess(false)}
              className="bg-white border border-[#E8E5DC] text-[#151515] px-5 py-2 rounded-xl text-xs font-bold uppercase"
            >
              Register Another
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-[#E8E5DC] rounded-[24px] p-6 md:p-8 shadow-sm space-y-6 text-xs">
          
          {/* Section 1 */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-500 border-b border-[#F1EFE9] pb-1.5">
              General Identity Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Corporate Brand Name *</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. TalentVibe SG"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Website URL *</label>
                  <input 
                    type="url" 
                    required
                    placeholder="https://talentvibe.com"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Logo letters</label>
                  <input 
                    type="text" 
                    placeholder="TV"
                    maxLength={2}
                    value={logoChar}
                    onChange={(e) => setLogoChar(e.target.value)}
                    className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black font-mono font-bold text-center uppercase"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Directory Category *</label>
                <select 
                  required
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="">-- Select Category --</option>
                  {categories.filter(c => c.parent_id).map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Headquarters City *</label>
                <input 
                  type="text" 
                  required
                  placeholder="Singapore / Colombo"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Operating Country *</label>
                <select 
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Singapore">Singapore</option>
                  <option value="Sri Lanka">Sri Lanka</option>
                  <option value="Vietnam">Vietnam</option>
                  <option value="Thailand">Thailand</option>
                  <option value="Indonesia">Indonesia</option>
                  <option value="Philippines">Philippines</option>
                  <option value="Malaysia">Malaysia</option>
                  <option value="Global">Global / remote</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2 */}
          <div className="space-y-4">
            <h3 className="font-extrabold text-sm uppercase tracking-wider text-gray-500 border-b border-[#F1EFE9] pb-1.5">
              Service Specs
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Staffing Density</label>
                <select 
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="1-10">1-10 experts</option>
                  <option value="11-50">11-50 experts</option>
                  <option value="51-200">51-200 experts</option>
                  <option value="201-500">201-500 experts</option>
                  <option value="500+">500+ Enterprise tier</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Pricing Structures</label>
                <select 
                  value={pricing}
                  onChange={(e) => setPricing(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Subscription / Per Employee">Subscription / Per Employee</option>
                  <option value="Percentage of annual salary retainer">Percentage of annual salary retainer</option>
                  <option value="Custom RFP / Monthly retainer">Custom RFP / Monthly retainer</option>
                  <option value="Free Basic Tier / Ad-supported">Free Basic Tier / Ad-supported</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Short Directory headline * (Card preview description)</label>
              <input 
                type="text" 
                required
                maxLength={160}
                placeholder="Enterprise global payroll and offshore compliance staffing for tech startups..."
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Full Scope About / Capabilities *</label>
              <textarea 
                rows={5}
                required
                placeholder="Explain details of core features, localized compliance coverage, customer service, API sync networks, security, etc."
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 focus:outline-none focus:border-black font-sans leading-relaxed"
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-[#151515] hover:bg-black text-white py-3.5 rounded-xl text-xs font-bold uppercase tracking-wider shadow cursor-pointer transition-colors"
          >
            Apply to Directory
          </button>
        </form>
      )}
    </div>
  );
};
