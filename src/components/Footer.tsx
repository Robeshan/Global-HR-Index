import React, { useState } from 'react';
import { Landmark, Star, Award, Mail, Phone, MapPin, ExternalLink, Send, CheckCircle2 } from 'lucide-react';
import { useApp } from '../AppContext';

interface FooterProps {
  setView: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setView }) => {
  const { subscribeToNewsletter } = useApp();
  const [email, setEmail] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [statusType, setStatusType] = useState<'success' | 'error'>('success');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const result = subscribeToNewsletter(email);
    setStatusMessage(result.message);
    setStatusType(result.success ? 'success' : 'error');
    if (result.success) {
      setEmail('');
    }
    // Clear message after 5 seconds
    setTimeout(() => {
      setStatusMessage('');
    }, 5000);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Logo Section */}
          <div className="md:col-span-3 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-sm transform rotate-45 flex items-center justify-center shadow-lg shadow-indigo-900">
                <div className="w-4 h-4 bg-white transform -rotate-12"></div>
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white uppercase">HR Index</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Discover, compare, and rank the best HR software, recruitment agencies, and Global EOR providers worldwide. The global authority in HR trust indices.
            </p>
            <div className="pt-2 text-xs text-slate-500 space-y-1 font-mono">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                <span>HQ: Singapore Hub</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>trust@hrindex.global</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-200 mb-4 font-mono">Explore Platform</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => setView('categories')} className="hover:text-indigo-400 cursor-pointer transition-colors flex items-center gap-1.5 text-left">
                  <Landmark className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>HR Categories</span>
                </button>
              </li>
              <li>
                <button onClick={() => setView('rankings')} className="hover:text-indigo-400 cursor-pointer transition-colors flex items-center gap-1.5 text-left">
                  <Star className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>2026 Rankings</span>
                </button>
              </li>
              <li>
                <button onClick={() => setView('badges')} className="hover:text-indigo-400 cursor-pointer transition-colors flex items-center gap-1.5 text-left">
                  <Award className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>Trust Badges</span>
                </button>
              </li>
              <li>
                <button onClick={() => setView('resources')} className="hover:text-indigo-400 cursor-pointer transition-colors flex items-center gap-1.5 text-left">
                  <span>Buyer Guides & Blog</span>
                </button>
              </li>
              <li>
                <button onClick={() => setView('pricing')} className="hover:text-indigo-400 cursor-pointer transition-colors text-left">
                  Pricing Plans
                </button>
              </li>
            </ul>
          </div>

          {/* HR Categories */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-200 mb-4 font-mono">Hot Categories</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => setView('category/hris-software')} className="hover:text-indigo-400 cursor-pointer text-left">
                  HRIS Platforms
                </button>
              </li>
              <li>
                <button onClick={() => setView('category/payroll-software')} className="hover:text-indigo-400 cursor-pointer text-left">
                  Compliance Payroll
                </button>
              </li>
              <li>
                <button onClick={() => setView('category/recruitment-agencies')} className="hover:text-indigo-400 cursor-pointer text-left">
                  Recruitment Agencies
                </button>
              </li>
              <li>
                <button onClick={() => setView('category/eor-providers')} className="hover:text-indigo-400 cursor-pointer text-left">
                  Employer of Record (EOR)
                </button>
              </li>
              <li>
                <button onClick={() => setView('category/employer-branding-agencies')} className="hover:text-indigo-400 cursor-pointer text-left">
                  Employer Branding
                </button>
              </li>
            </ul>
          </div>

          {/* Legal / Policy */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-200 mb-4 font-mono">Directory Policies</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <button onClick={() => setView('about')} className="hover:text-indigo-400 cursor-pointer text-left">About HR Index</button>
              </li>
              <li>
                <button onClick={() => setView('contact')} className="hover:text-indigo-400 cursor-pointer text-left">Contact Support</button>
              </li>
              <li>
                <button onClick={() => setView('terms')} className="hover:text-indigo-400 cursor-pointer text-left">Terms of Service</button>
              </li>
              <li>
                <button onClick={() => setView('privacy')} className="hover:text-indigo-400 cursor-pointer text-left">Privacy Policy</button>
              </li>
              <li>
                <button onClick={() => setView('reviews-policy')} className="hover:text-indigo-400 cursor-pointer flex items-center gap-1 text-left">
                  <span>Trust & Review Policy</span>
                  <ExternalLink className="w-3 h-3 text-indigo-400 shrink-0" />
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter Section */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-slate-200 mb-4 font-mono">Newsletter Updates</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-sans">
              Stay ahead with our weekly HR compliance digests, category trends, and exclusive vendor discount alerts.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input 
                  type="email"
                  required
                  placeholder="Enter work email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500/80 pr-10 font-sans"
                />
                <button 
                  type="submit"
                  className="absolute right-1.5 top-1.5 p-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-colors cursor-pointer"
                  title="Subscribe"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              
              {statusMessage && (
                <p className={`text-[10px] font-semibold flex items-center gap-1 leading-tight ${
                  statusType === 'success' ? 'text-emerald-500' : 'text-rose-400'
                }`}>
                  {statusType === 'success' && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                  <span>{statusMessage}</span>
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Status Bar from Geometric Balance */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">
            <span>Version 2.4.0-Stable</span>
            <span>Global Latency: 1.2ms</span>
            <span className="text-indigo-400">Network Security: Shield-7</span>
            <span className="text-emerald-500 animate-pulse">● Live Sync Active</span>
          </div>
          <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono">
            <div className="flex gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
            </div>
            <span>© 2026 HR Index • Parallel Viewport Split</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
