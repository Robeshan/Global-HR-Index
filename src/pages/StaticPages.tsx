import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { Building, Send, Globe, Mail, Phone, Clock, AlertCircle, ShieldCheck } from 'lucide-react';

interface StaticProps {
  pageName: string;
  setView: (view: string) => void;
}

export const StaticPages: React.FC<StaticProps> = ({ pageName, setView }) => {
  const { companies, submitClaim } = useApp();

  // Contact Form states
  const [conName, setConName] = useState('');
  const [conEmail, setConEmail] = useState('');
  const [conSubject, setConSubject] = useState('Directory Listing Inquiry');
  const [conMsg, setConMsg] = useState('');
  const [conSuccess, setConSuccess] = useState(false);

  // Claim Form states
  const [claimSearch, setClaimSearch] = useState('');
  const [selectedCoId, setSelectedCoId] = useState('');
  const [claimerName, setClaimerName] = useState('');
  const [claimerEmail, setClaimerEmail] = useState('');
  const [claimMsg, setClaimMsg] = useState('');
  const [claimSuccess, setClaimSuccess] = useState(false);

  const matchedClaimSearch = useMemo(() => {
    if (!claimSearch.trim()) return [];
    return companies.filter(c => 
      c.name.toLowerCase().includes(claimSearch.toLowerCase()) && 
      !c.owner_user_id && 
      c.status === 'Approved'
    );
  }, [companies, claimSearch]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConSuccess(true);
    setConName('');
    setConEmail('');
    setConMsg('');
    setTimeout(() => setConSuccess(false), 5000);
  };

  const handleClaimSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCoId || !claimerName || !claimerEmail) {
      alert('Please fill out mandatory claim fields.');
      return;
    }
    submitClaim({
      company_id: selectedCoId,
      requester_name: claimerName,
      requester_email: claimerEmail,
      requester_phone: '',
      message: claimMsg,
      business_domain: claimerEmail.split('@')[1] || 'domain.com'
    });
    setClaimSuccess(true);
    setClaimSearch('');
    setSelectedCoId('');
    setClaimerName('');
    setClaimerEmail('');
    setClaimMsg('');
    setTimeout(() => setClaimSuccess(false), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-left animate-fadeIn">
      
      {/* PAGE A: ABOUT US */}
      {pageName === 'about' && (
        <div className="space-y-6 font-sans">
          <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight border-b border-[#E8E5DC] pb-3">
            About HR Index
          </h1>
          <p className="text-sm text-gray-700 leading-relaxed">
            HR Index is the directory authority and evaluation index for human resource services and SaaS platforms across Southeast Asia and global corridors. We aggregate performance, audit pricing plans, and calculate transparent star ratings to enable direct, un-biased executive sourcing.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 text-center">
            <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5]">
              <div className="text-2xl font-extrabold text-[#111111] font-mono">100%</div>
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block mt-1">Organic Formula</span>
            </div>
            <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5]">
              <div className="text-2xl font-extrabold text-[#111111] font-mono">24h</div>
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block mt-1">Vetting SLA</span>
            </div>
            <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5]">
              <div className="text-2xl font-extrabold text-[#111111] font-mono">SEA</div>
              <span className="text-[10px] text-gray-500 uppercase tracking-wider block mt-1">Focus corridors</span>
            </div>
          </div>
        </div>
      )}

      {/* PAGE B: CONTACT US */}
      {pageName === 'contact' && (
        <div className="space-y-8 font-sans">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight border-b border-[#E8E5DC] pb-3">
              Contact Trust Operations
            </h1>
            <p className="text-sm text-[#667085]">Need assistance editing, claiming, or verifying a listing? Open a ticket below.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-8 bg-white border border-[#E8E5DC] rounded-2xl p-6 shadow-sm">
              {conSuccess ? (
                <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] rounded-xl p-5 text-center text-xs space-y-1.5">
                  <strong className="font-bold block text-sm">✓ Message Dispatched</strong>
                  <p>Our helpdesk will update you at your professional inbox within 1 business day.</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 text-xs text-left">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-gray-600 uppercase text-[10px]">Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Amanda Smith"
                        value={conName}
                        onChange={(e) => setConName(e.target.value)}
                        className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-600 uppercase text-[10px]">Corporate Email</label>
                      <input 
                        type="email" 
                        required
                        placeholder="amanda@company.com"
                        value={conEmail}
                        onChange={(e) => setConEmail(e.target.value)}
                        className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-600 uppercase text-[10px]">Subject Context</label>
                    <select 
                      value={conSubject}
                      onChange={(e) => setConSubject(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs cursor-pointer"
                    >
                      <option value="Directory Listing Inquiry">Directory Listing Inquiry</option>
                      <option value="Sponsorship & Featured Ads">Sponsorship & Featured Ads</option>
                      <option value="Badge Embed Troubleshooting">Badge Embed Troubleshooting</option>
                      <option value="Review Vetting Appeal">Review Vetting Appeal</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-600 uppercase text-[10px]">Message</label>
                    <textarea 
                      rows={4}
                      required
                      placeholder="Share details of your request..."
                      value={conMsg}
                      onChange={(e) => setConMsg(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="bg-[#151515] hover:bg-black text-white px-5 py-3 rounded-xl font-bold uppercase tracking-wider"
                  >
                    Send Ticket
                  </button>
                </form>
              )}
            </div>

            <div className="md:col-span-4 border border-[#E8E5DC] rounded-2xl p-5 bg-[#FCFAF5] space-y-4 text-xs font-sans">
              <h4 className="font-bold uppercase tracking-wider text-[#111111]">Advisory Office</h4>
              <div className="space-y-2 text-[#667085]">
                <div className="flex items-center gap-1.5">
                  <Globe className="w-4 h-4" />
                  <span>HQ: Marina Bay Sands, Singapore</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Mail className="w-4 h-4" />
                  <span>trust@hrindex.asia</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  <span>Mon - Fri, 9am - 6pm (SGT)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PAGE C: INTERACTIVE CLAIM SYSTEM */}
      {pageName === 'claim' && (
        <div className="space-y-6 font-sans">
          <div className="space-y-2">
            <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight border-b border-[#E8E5DC] pb-3">
              Claim Your Company Registry
            </h1>
            <p className="text-sm text-[#667085]">Do you represent a verified listing on HR Index? Settle claims to edit descriptions and open analytical panels.</p>
          </div>

          {claimSuccess ? (
            <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] p-6 rounded-[24px] text-center space-y-2 text-xs">
              <strong className="text-sm font-bold block">✓ Claim request submitted successfully!</strong>
              <p className="max-w-md mx-auto leading-relaxed">Our trust desk is evaluating domain MX match markers. Simulators can open the **Super Admin Panel** in the top header right now to instantly approve this claim request and unlock your dashboard widgets!</p>
              <div className="pt-2">
                <button onClick={() => setView('admin')} className="bg-[#151515] text-[#F7F5EF] px-5 py-2 rounded-xl text-xs font-bold uppercase">Go to Admin Panel</button>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-[#E8E5DC] rounded-[24px] p-6 md:p-8 shadow-sm space-y-6 text-xs">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">1. Search for your brand brand registry</label>
                <input 
                  type="text" 
                  placeholder="Type registered name (e.g. AsiaPayroll / Intalent)..."
                  value={claimSearch}
                  onChange={(e) => setClaimSearch(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5"
                />

                {/* Match options */}
                {matchedClaimSearch.length > 0 && (
                  <div className="border border-[#E8E5DC] bg-[#FCFAF5] rounded-xl p-3.5 space-y-2 mt-2">
                    <span className="text-[9px] font-bold uppercase text-gray-400">Select registered match:</span>
                    <div className="space-y-1.5">
                      {matchedClaimSearch.map(co => (
                        <label key={co.id} className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-white border border-transparent hover:border-gray-200">
                          <input 
                            type="radio" 
                            name="claim_radio" 
                            checked={selectedCoId === co.id}
                            onChange={() => setSelectedCoId(co.id)}
                            className="w-4 h-4 text-black focus:ring-black"
                          />
                          <span className="font-bold text-[#111111]">{co.name} ({co.city}, {co.country})</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {selectedCoId && (
                <form onSubmit={handleClaimSubmit} className="space-y-4 pt-4 border-t border-gray-100 animate-fadeIn text-left">
                  <h4 className="font-extrabold text-xs uppercase tracking-wider text-purple-700">2. Complete Ownership Vetting Form</h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="font-bold text-gray-600 uppercase text-[10px]">Your Name</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Amanda Smith"
                        value={claimerName}
                        onChange={(e) => setClaimerName(e.target.value)}
                        className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-bold text-gray-600 uppercase text-[10px]">Corporate Email Address * (Matches brand domain)</label>
                      <input 
                        type="email" 
                        required
                        placeholder="amanda@selectedcompany.com"
                        value={claimerEmail}
                        onChange={(e) => setClaimerEmail(e.target.value)}
                        className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-bold text-gray-600 uppercase text-[10px]">Claim authorization statement details</label>
                    <textarea 
                      rows={3}
                      required
                      placeholder="Describe your role in the organization and authority to manage corporate digital identities..."
                      value={claimMsg}
                      onChange={(e) => setClaimMsg(e.target.value)}
                      className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2 text-xs focus:outline-none"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="bg-[#151515] hover:bg-black text-white px-5 py-3 rounded-xl font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Submit Verification Claim
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      )}

      {/* PAGE D: TERMS & CONDITIONS */}
      {pageName === 'terms' && (
        <div className="space-y-4 text-xs font-sans text-left leading-relaxed text-[#667085]">
          <h1 className="text-2xl font-extrabold text-[#111111] tracking-tight border-b border-[#E8E5DC] pb-3 uppercase text-sm">
            Terms & Conditions Agreement
          </h1>
          <p>Effective Date: July 1, 2026</p>
          <p>Welcome to HR Index. By accessing, browsing, or registering on this application, you accept these guidelines completely. If you do not agree to these specifications, you must immediately terminate use of our directory networks.</p>
          <strong className="text-black font-semibold block mt-4">1. Use of Registry Metadata</strong>
          <p>Directories, rankings data, star metrics, and badge verifications remain intellectual properties of HR Index operations. Unauthorized scrapers, framing, or dynamic copying is strictly forbidden.</p>
          <strong className="text-black font-semibold block mt-4">2. Subscription Payments & Fees</strong>
          <p>Paid listing packages (Starter and Premium tiers) are billed in recurring cycles. You may request cancellation at any point; cancellations apply to future billing runs and do not entitle holders to retroactive offsets.</p>
        </div>
      )}

      {/* PAGE E: PRIVACY AGREEMENTS */}
      {pageName === 'privacy' && (
        <div className="space-y-4 text-xs font-sans text-left leading-relaxed text-[#667085]">
          <h1 className="text-2xl font-extrabold text-[#111111] tracking-tight border-b border-[#E8E5DC] pb-3 uppercase text-sm">
            GDPR & Privacy Guard Policy
          </h1>
          <p>Effective Date: July 1, 2026</p>
          <p>We respect the absolute security of professional and company user credentials. This section summarizes our telemetry collection:</p>
          <strong className="text-black font-semibold block mt-4">1. Information We Collect</strong>
          <p>We log email, full name, phone number, and organization specifications when submitting corporate RFPs, client reviews, or claiming directory brand records. Public metrics are rendered anonymously unless consent is ticked.</p>
          <strong className="text-black font-semibold block mt-4">2. Cookies & Iframe limits</strong>
          <p>Since this client is designed to persist securely within sandbox iframe layers, our session caches use HTML localStorage strictly without cross-origin trackers.</p>
        </div>
      )}

      {/* PAGE F: TRANSPARENT REVIEWS POLICY */}
      {pageName === 'reviews-policy' && (
        <div className="space-y-4 text-xs font-sans text-left leading-relaxed text-[#667085]">
          <h1 className="text-2xl font-extrabold text-[#111111] tracking-tight border-b border-[#E8E5DC] pb-3 uppercase text-sm">
            Anti-Bias Customer Reviews Guidelines
          </h1>
          <p>Effective Date: July 1, 2026</p>
          <p>To preserve G2 and Clutch-style reputation integrity, HR Index implements absolute anti-bias protocols:</p>
          <strong className="text-black font-semibold block mt-4">1. Review Vetting Pipeline</strong>
          <p>Every submitted review must go through email checks and MX-records correlation. No reviewer is permitted to write anonymous feedback on their own listing. Any provider found paying for reviews faces permanent delisting.</p>
          <strong className="text-black font-semibold block mt-4">2. Right of Reply</strong>
          <p>Registered and claimed company profiles hold full rights to post answers to client reviews inside the Vendor Dashboard to address deficiencies transparently.</p>
        </div>
      )}

    </div>
  );
};
