import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { 
  DollarSign, Sparkles, Image as ImageIcon, Link as LinkIcon, 
  Megaphone, CreditCard, ChevronRight, CheckCircle2, AlertCircle, Eye, ArrowLeft
} from 'lucide-react';

interface AdvertiseProps {
  setView: (view: string) => void;
}

const PRESET_IMAGES = [
  {
    name: 'Modern Office',
    url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=600',
  },
  {
    name: 'Collaborative Sourcing',
    url: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=600',
  },
  {
    name: 'Dynamic Technology',
    url: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600',
  },
  {
    name: 'Hiring Handshake',
    url: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&q=80&w=600',
  },
];

export const Advertise: React.FC<AdvertiseProps> = ({ setView }) => {
  const { companies, placeAdBid } = useApp();

  // Form states
  const [title, setTitle] = useState('');
  const [destinationUrl, setDestinationUrl] = useState('');
  const [imageType, setImageType] = useState<'preset' | 'custom'>('preset');
  const [presetIndex, setPresetIndex] = useState(0);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [placement, setPlacement] = useState<string>('Home Page Featured');
  
  // Company association
  const [companyType, setCompanyType] = useState<'existing' | 'custom'>('existing');
  const [selectedCompanyId, setSelectedCompanyId] = useState('');
  const [customCompanyName, setCustomCompanyName] = useState('');

  // Payment states
  const [paymentPlan, setPaymentPlan] = useState<number>(5); // $5/mo, $10/mo, $25/mo
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  
  // Submit state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const imageUrl = useMemo(() => {
    if (imageType === 'preset') {
      return PRESET_IMAGES[presetIndex].url;
    }
    return customImageUrl || PRESET_IMAGES[0].url;
  }, [imageType, presetIndex, customImageUrl]);

  const activeCompanyName = useMemo(() => {
    if (companyType === 'existing') {
      const co = companies.find(c => c.id === selectedCompanyId);
      return co ? co.name : 'Your Business';
    }
    return customCompanyName || 'Your Business';
  }, [companyType, selectedCompanyId, customCompanyName, companies]);

  const activeCompanyId = useMemo(() => {
    if (companyType === 'existing') {
      return selectedCompanyId || 'co-anonymous';
    }
    return 'co-' + (customCompanyName || 'custom').toLowerCase().replace(/[^a-z0-9]+/g, '-');
  }, [companyType, selectedCompanyId, customCompanyName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim()) {
      setErrorMsg('Please specify an Ad Title.');
      return;
    }
    if (!destinationUrl.trim()) {
      setErrorMsg('Please specify a Destination URL.');
      return;
    }
    if (companyType === 'existing' && !selectedCompanyId) {
      setErrorMsg('Please choose an existing business listing or enter a custom business name.');
      return;
    }
    if (companyType === 'custom' && !customCompanyName.trim()) {
      setErrorMsg('Please enter a custom business name.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Structure our bid object
      const bidData = {
        vendor_id: 'user-advertiser-' + Date.now(),
        company_id: activeCompanyId,
        company_name: activeCompanyName,
        campaign_name: `${activeCompanyName} Display Campaign`,
        ad_title: title,
        image_url: imageUrl,
        destination_url: destinationUrl,
        placement,
        bid_amount: paymentPlan,
      };

      await placeAdBid(bidData);
      setIsSuccess(true);
    } catch (err: any) {
      setErrorMsg(err.message || 'Submission failed. Please check parameters and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fadeIn text-left">
      
      {/* Back link */}
      <button 
        onClick={() => setView('home')} 
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Directory Home</span>
      </button>

      <div className="space-y-3 border-b border-slate-200 pb-8 mb-10">
        <div className="inline-flex items-center gap-1.5 bg-indigo-50 text-indigo-700 text-xs font-bold tracking-wider uppercase px-3 py-1 rounded-full border border-indigo-100">
          <Megaphone className="w-3.5 h-3.5" />
          <span>Self-Serve Banner Advertisements</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">Expand Your Audience Presence</h1>
        <p className="text-sm text-slate-500 leading-relaxed max-w-3xl">
          Instantly target thousands of HR managers and operational leaders. Create your banner, choose standard or booster delivery weights, and get rotated fairly across premium slots starting at just <strong>$5.00/month</strong> flat rate.
        </p>
      </div>

      {isSuccess ? (
        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-3xl p-10 text-center space-y-6 shadow-xl shadow-slate-100/50">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-100 shadow-md">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h3 className="font-extrabold text-xl text-slate-900">Your Advertisement is Now Live!</h3>
            <p className="text-xs text-slate-500 leading-relaxed max-w-md mx-auto">
              The campaign <strong>"{title}"</strong> has been successfully registered. Due to our real-time fair weighted rotation algorithm, your ad is active and will immediately cycle in real-time within the <strong>{placement}</strong> slot.
            </p>
          </div>

          <div className="bg-slate-50 rounded-2xl p-4 text-left border border-slate-100 text-xs space-y-2 font-mono">
            <div className="flex justify-between"><span className="text-slate-400">Campaign:</span> <span className="font-bold text-slate-800">{activeCompanyName}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Slot:</span> <span className="font-bold text-slate-800">{placement}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Plan:</span> <span className="font-bold text-indigo-600">${paymentPlan}.00/mo ({paymentPlan / 5}x priority weight)</span></div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <button 
              onClick={() => {
                setIsSuccess(false);
                setTitle('');
                setDestinationUrl('');
                setCustomImageUrl('');
              }} 
              className="bg-white border border-slate-200 hover:border-slate-800 text-slate-800 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              Configure Another Ad
            </button>
            <button 
              onClick={() => setView('home')} 
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider shadow-md shadow-indigo-100 transition-colors cursor-pointer"
            >
              Return Home & Observe Slots
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Form Block */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            
            {errorMsg && (
              <div className="p-4 bg-red-50 border border-red-100 rounded-xl text-xs text-red-600 flex items-start gap-2.5 animate-fadeIn">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Step 1: Company Profile Linkage */}
            <div className="space-y-4 border-b border-slate-100 pb-6">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-mono flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-[11px] flex items-center justify-center font-bold">1</span>
                <span>Select or Enter Business</span>
              </h3>

              <div className="flex gap-2 p-1 bg-slate-50 rounded-xl max-w-sm">
                <button
                  type="button"
                  onClick={() => setCompanyType('existing')}
                  className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all cursor-pointer ${companyType === 'existing' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Existing Directory Listing
                </button>
                <button
                  type="button"
                  onClick={() => setCompanyType('custom')}
                  className={`flex-1 py-2 text-center text-xs font-bold rounded-lg transition-all cursor-pointer ${companyType === 'custom' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  Custom Brand Name
                </button>
              </div>

              {companyType === 'existing' ? (
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">Select Vetted Business</label>
                  <select 
                    value={selectedCompanyId} 
                    onChange={(e) => setSelectedCompanyId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl p-3 text-xs focus:outline-none transition-colors"
                  >
                    <option value="">-- Choose active directory listing --</option>
                    {companies.map(c => (
                      <option key={c.id} value={c.id}>{c.name} ({c.city}, {c.country})</option>
                    ))}
                  </select>
                </div>
              ) : (
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">Brand / Company Name</label>
                  <input 
                    type="text" 
                    value={customCompanyName} 
                    onChange={(e) => setCustomCompanyName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl p-3 text-xs focus:outline-none transition-colors" 
                    placeholder="e.g. Acme Recruitment Corp"
                  />
                </div>
              )}
            </div>

            {/* Step 2: Advertisement Details */}
            <div className="space-y-4 border-b border-slate-100 pb-6">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-mono flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-[11px] flex items-center justify-center font-bold">2</span>
                <span>Banner Ad Creatives</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">Ad Title / Hook</label>
                  <input 
                    type="text" 
                    value={title} 
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl p-3 text-xs focus:outline-none transition-colors" 
                    placeholder="e.g. Sourcing Remote Talent Instantly"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">Destination URL</label>
                  <div className="relative">
                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="url" 
                      value={destinationUrl} 
                      onChange={(e) => setDestinationUrl(e.target.value)}
                      className="w-full pl-9 pr-3 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl p-3 text-xs focus:outline-none transition-colors" 
                      placeholder="e.g. https://yoursite.com/campaign"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Banner Image Customization */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">Banner Image Source</label>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setImageType('preset')}
                      className={`text-[10px] font-bold ${imageType === 'preset' ? 'text-indigo-600 underline' : 'text-slate-400'}`}
                    >
                      Presets
                    </button>
                    <button
                      type="button"
                      onClick={() => setImageType('custom')}
                      className={`text-[10px] font-bold ${imageType === 'custom' ? 'text-indigo-600 underline' : 'text-slate-400'}`}
                    >
                      Custom Link
                    </button>
                  </div>
                </div>

                {imageType === 'preset' ? (
                  <div className="grid grid-cols-4 gap-2">
                    {PRESET_IMAGES.map((img, i) => (
                      <button
                        key={img.name}
                        type="button"
                        onClick={() => setPresetIndex(i)}
                        className={`relative rounded-xl overflow-hidden aspect-video border-2 transition-all ${presetIndex === i ? 'border-indigo-600 scale-95 shadow-sm' : 'border-transparent hover:scale-95'}`}
                        title={img.name}
                      >
                        <img src={img.url} className="w-full h-full object-cover" alt={img.name} />
                        <div className="absolute inset-0 bg-black/10 hover:bg-transparent transition-colors" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="relative">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input 
                      type="url" 
                      value={customImageUrl} 
                      onChange={(e) => setCustomImageUrl(e.target.value)}
                      className="w-full pl-9 pr-3 bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl p-3 text-xs focus:outline-none transition-colors" 
                      placeholder="e.g. https://example.com/banner.jpg"
                    />
                  </div>
                )}
              </div>

              {/* Placement Selector */}
              <div className="space-y-1">
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">Banner Target Placement Slot</label>
                <select 
                  value={placement} 
                  onChange={(e) => setPlacement(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-indigo-500 rounded-xl p-3 text-xs focus:outline-none transition-colors"
                >
                  <option value="Home Page Featured">Home Page Featured Grid Banner (Large Graphic Card)</option>
                  <option value="Category Page Sidebar">Category Page Sidebar Rotator (Square/Vertical)</option>
                  <option value="Ranking Page Sidebar">Ranking Page Sidebar Rotator (Square/Vertical)</option>
                  <option value="Insights Middle">Insights Middle Content Banner (Long Banner)</option>
                  <option value="Company Page Banner">Company Profile Main Banner (Wide Header Leaderboard)</option>
                  <option value="Footer Banner">Footer Sitewide Banner (Leaderboard)</option>
                </select>
              </div>
            </div>

            {/* Step 3: Subscription & Payment Model */}
            <div className="space-y-4 pb-4">
              <h3 className="font-extrabold text-sm text-slate-900 uppercase tracking-wider font-mono flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-[11px] flex items-center justify-center font-bold">3</span>
                <span>Payment Plan Selection</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div 
                  onClick={() => setPaymentPlan(5)}
                  className={`border p-4 rounded-2xl cursor-pointer hover:border-slate-800 transition-all text-left space-y-1 flex flex-col justify-between ${paymentPlan === 5 ? 'border-2 border-slate-900 bg-slate-50' : 'border-slate-200'}`}
                >
                  <div>
                    <div className="font-extrabold text-xs">Standard Ad Plan</div>
                    <div className="text-[10px] text-slate-400">Perfect entry point. Flat-rate standard weight.</div>
                  </div>
                  <div className="pt-3">
                    <span className="font-mono text-lg font-black text-slate-800">$5</span>
                    <span className="text-[10px] text-slate-400">/mo</span>
                    <span className="block text-[9px] font-mono text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded-md mt-1 w-max">1x priority share</span>
                  </div>
                </div>

                <div 
                  onClick={() => setPaymentPlan(10)}
                  className={`border p-4 rounded-2xl cursor-pointer hover:border-slate-800 transition-all text-left space-y-1 flex flex-col justify-between ${paymentPlan === 10 ? 'border-2 border-slate-900 bg-slate-50' : 'border-slate-200'}`}
                >
                  <div>
                    <div className="font-extrabold text-xs flex items-center gap-1">
                      <span>Booster Plan</span>
                      <Sparkles className="w-3 h-3 text-amber-500 fill-amber-500" />
                    </div>
                    <div className="text-[10px] text-slate-400">Boosts rotation weight and impressions double fold.</div>
                  </div>
                  <div className="pt-3">
                    <span className="font-mono text-lg font-black text-slate-800">$10</span>
                    <span className="text-[10px] text-slate-400">/mo</span>
                    <span className="block text-[9px] font-mono text-amber-600 font-bold bg-amber-50 px-1.5 py-0.5 rounded-md mt-1 w-max">2x rotation share</span>
                  </div>
                </div>

                <div 
                  onClick={() => setPaymentPlan(25)}
                  className={`border p-4 rounded-2xl cursor-pointer hover:border-slate-800 transition-all text-left space-y-1 flex flex-col justify-between ${paymentPlan === 25 ? 'border-2 border-slate-900 bg-slate-50' : 'border-slate-200'}`}
                >
                  <div>
                    <div className="font-extrabold text-xs">Premium Core Plan</div>
                    <div className="text-[10px] text-slate-400">Elite weight. Rotates aggressively across your category.</div>
                  </div>
                  <div className="pt-3">
                    <span className="font-mono text-lg font-black text-slate-800">$25</span>
                    <span className="text-[10px] text-slate-400">/mo</span>
                    <span className="block text-[9px] font-mono text-indigo-600 font-bold bg-indigo-50 px-1.5 py-0.5 rounded-md mt-1 w-max">5x rotation share</span>
                  </div>
                </div>
              </div>

              {/* Card Inputs Simulation */}
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700 mb-1 font-mono uppercase">
                  <CreditCard className="w-4 h-4 text-indigo-500" />
                  <span>Secure Mock Merchant Checkout</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-2 space-y-1">
                    <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">16-Digit Card Number</span>
                    <input 
                      type="text" 
                      placeholder="4000 1234 5678 9010" 
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/[^\d ]/g, ''))}
                      className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">Expiry</span>
                      <input 
                        type="text" 
                        placeholder="MM/YY" 
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-center focus:outline-none focus:border-indigo-500 font-mono"
                      />
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-400 uppercase font-mono">CVC</span>
                      <input 
                        type="password" 
                        placeholder="•••" 
                        maxLength={3}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value.replace(/\D/g, ''))}
                        className="w-full bg-white border border-slate-200 rounded-lg p-2.5 text-xs text-center focus:outline-none focus:border-indigo-500 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-400 text-white rounded-2xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
            >
              {isSubmitting ? 'Processing Payment...' : `Initiate $${paymentPlan}.00/Month Ad Rotation`}
              {!isSubmitting && <ChevronRight className="w-4 h-4" />}
            </button>
          </form>

          {/* Sidebar / Live Preview Block */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live Interactive Preview Box */}
            <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-3xl p-6 text-center space-y-6">
              <div className="flex items-center justify-between border-b border-[#E8E5DC] pb-3">
                <h3 className="font-extrabold text-xs text-[#111111] font-mono uppercase flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-indigo-600" />
                  <span>Real-time Slot Mock Rendering</span>
                </h3>
                <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-mono font-bold">{placement} Preview</span>
              </div>

              {/* Dynamic rendering styles mimicking exactly how slots look in pages */}
              <div className="flex flex-col items-center justify-center p-2 min-h-64">
                
                {placement === 'Home Page Featured' && (
                  <div className="w-full bg-white border border-slate-200 rounded-3xl p-4 text-left shadow-md flex flex-col h-72 justify-between">
                    <div className="relative rounded-2xl overflow-hidden h-36">
                      <img src={imageUrl} className="w-full h-full object-cover" alt="Featured preview" />
                      <div className="absolute top-3 left-3 bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Sponsored</div>
                    </div>
                    <div className="space-y-1.5 mt-2 flex-1 flex flex-col justify-center">
                      <div className="text-[10px] font-mono text-indigo-600 font-bold uppercase tracking-wider">{activeCompanyName}</div>
                      <h4 className="font-extrabold text-sm text-[#111111] line-clamp-2 leading-snug">{title || 'Your Engaging Hook / Headline Goes Here'}</h4>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400 font-mono font-medium truncate w-36">{destinationUrl || 'yoursite.com'}</span>
                      <span className="text-xs font-bold text-indigo-600 flex items-center gap-0.5">
                        <span>Learn More</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                )}

                {(placement === 'Category Page Sidebar' || placement === 'Ranking Page Sidebar') && (
                  <div className="w-64 bg-white border border-slate-200 rounded-3xl p-4 text-left shadow-md flex flex-col h-72 justify-between mx-auto">
                    <div className="relative rounded-2xl overflow-hidden h-28">
                      <img src={imageUrl} className="w-full h-full object-cover" alt="Sidebar preview" />
                      <div className="absolute top-2.5 left-2.5 bg-indigo-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-md uppercase">Ad</div>
                    </div>
                    <div className="space-y-1.5 mt-2 flex-1 flex flex-col justify-center">
                      <div className="text-[9px] font-mono text-slate-400 font-semibold uppercase">{activeCompanyName}</div>
                      <h4 className="font-bold text-xs text-[#111111] line-clamp-3 leading-relaxed">{title || 'Your Engaging Hook / Headline Goes Here'}</h4>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[9px] text-slate-400 font-mono truncate w-24">{destinationUrl || 'yoursite.com'}</span>
                      <span className="text-[10px] font-bold text-indigo-600 flex items-center">
                        <span>Visit Site</span>
                        <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                )}

                {(placement === 'Insights Middle' || placement === 'Company Page Banner' || placement === 'Footer Banner') && (
                  <div className="w-full bg-white border border-slate-200 rounded-2xl p-3 text-left shadow-sm flex items-center gap-4 h-28">
                    <div className="relative rounded-xl overflow-hidden w-24 h-20 shrink-0">
                      <img src={imageUrl} className="w-full h-full object-cover" alt="Wide preview" />
                      <span className="absolute top-1.5 left-1.5 bg-indigo-600 text-white text-[7px] font-bold px-1 py-0.2 rounded uppercase">Ad</span>
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between h-20">
                      <div>
                        <div className="text-[9px] font-mono text-slate-400 font-semibold uppercase truncate">{activeCompanyName}</div>
                        <h4 className="font-extrabold text-xs text-[#111111] line-clamp-2 leading-snug mt-0.5">{title || 'Your Engaging Hook / Headline'}</h4>
                      </div>
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="text-slate-400 font-mono truncate w-28">{destinationUrl || 'yoursite.com'}</span>
                        <span className="font-bold text-indigo-600 hover:underline shrink-0 flex items-center">Apply Now &rarr;</span>
                      </div>
                    </div>
                  </div>
                )}

              </div>

              <div className="text-[11px] text-slate-400 font-medium leading-relaxed bg-white border border-slate-200 p-4 rounded-2xl text-left space-y-1.5">
                <span className="font-bold text-slate-700 block">Stochastic Weighted Rotation Explained:</span>
                <p>
                  Instead of paying exorbitant CPM rates, our system ensures each placement slot rotates subscribers using a <strong>Roulette Wheel Selection</strong> algorithm.
                </p>
                <p>
                  A standard $5 subscriber receives exactly 100 base shares. A $10 booster subscriber receives 200 shares, multiplying their chance of being loaded on page render twofold.
                </p>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
