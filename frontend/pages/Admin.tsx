import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { AdminSidebar } from '../components/AdminSidebar';
import { 
  ShieldAlert, Check, X, FileText, Users, Newspaper, 
  Settings, Building, MessageSquare, Star, Plus, ShieldCheck,
  Mail, Trash2, Search, Download, Award, Shield
} from 'lucide-react';

interface AdminPanelProps {
  setView: (view: string) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ setView }) => {
  const { 
    companies, reviews, claims, blogPosts, newsletterSubscribers,
    approveCompany, rejectCompany, approveReview, rejectReview, approveClaim, rejectClaim,
    createBlogPost, unsubscribeNewsletter,
    vendorArticles, updateVendorArticleStatus
  } = useApp();

  const [activeTab, setActiveTab] = useState('companies');

  // Blog post creation states
  const [blogTitle, setBlogTitle] = useState('');
  const [blogCategory, setBlogCategory] = useState('Regulatory Compliance');
  const [blogExcerpt, setBlogExcerpt] = useState('');
  const [blogContent, setBlogContent] = useState('');
  const [blogAuthor, setBlogAuthor] = useState('HR Index Advisory');
  const [blogSuccess, setBlogSuccess] = useState(false);

  // Vendor insights moderation states
  const [rejectingArticleId, setRejectingArticleId] = useState<string | null>(null);
  const [rejectionReasonInput, setRejectionReasonInput] = useState('');

  // Newsletter subscriber filter states
  const [newsletterSearch, setNewsletterSearch] = useState('');
  const [newsletterFilter, setNewsletterFilter] = useState<'All' | 'Active' | 'Unsubscribed'>('All');

  // Filter pending queues
  const pendingCompanies = useMemo(() => {
    return companies.filter(c => c.status === 'Pending');
  }, [companies]);

  const pendingReviews = useMemo(() => {
    return reviews.filter(r => r.status === 'Pending');
  }, [reviews]);

  const pendingClaims = useMemo(() => {
    return claims.filter(c => c.status === 'Pending');
  }, [claims]);

  // Filter newsletter subscribers
  const filteredSubscribers = useMemo(() => {
    return newsletterSubscribers.filter(sub => {
      const matchesSearch = sub.email.toLowerCase().includes(newsletterSearch.trim().toLowerCase());
      const matchesFilter = newsletterFilter === 'All' ? true : sub.status === newsletterFilter;
      return matchesSearch && matchesFilter;
    });
  }, [newsletterSubscribers, newsletterSearch, newsletterFilter]);

  // Subscriber stats
  const subscriberStats = useMemo(() => {
    const total = newsletterSubscribers.length;
    const active = newsletterSubscribers.filter(s => s.status === 'Active').length;
    const unsubscribed = total - active;
    return { total, active, unsubscribed };
  }, [newsletterSubscribers]);

  const handleExportCSV = () => {
    const headers = 'ID,Email,Date Subscribed,Status\n';
    const rows = newsletterSubscribers.map(s => `${s.id},${s.email},${s.created_at},${s.status}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `hr_index_newsletter_subscribers_${new Date().toISOString().split('T')[0]}.csv`);
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogTitle || !blogExcerpt || !blogContent) {
      alert('Please complete all blog fields.');
      return;
    }
    createBlogPost({
      title: blogTitle,
      slug: blogTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      category: blogCategory,
      excerpt: blogExcerpt,
      content: blogContent,
      author: blogAuthor,
      read_time: `${Math.ceil(blogContent.split(' ').length / 200)} min read`
    });
    setBlogSuccess(true);
    setBlogTitle('');
    setBlogExcerpt('');
    setBlogContent('');
    setTimeout(() => setBlogSuccess(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8 items-stretch animate-fadeIn text-left">
      
      {/* Admin navigation sidebar */}
      <AdminSidebar 
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        setView={setView}
      />

      {/* Main Workspace Console */}
      <div className="flex-1 bg-white border border-[#E8E5DC] rounded-[24px] p-6 md:p-8 min-w-0 shadow-sm space-y-6">
        
        {/* TAB: COMPANIES (REGISTERED DIRECTORY) */}
        {activeTab === 'companies' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Directory Vendor Audits</h2>
              <p className="text-xs text-[#667085] mt-0.5">Audit, verify, or reject incoming provider directory listings.</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-sm text-[#111111] flex items-center gap-1.5 border-b border-[#F1EFE9] pb-2">
                <Building className="w-4 h-4 text-indigo-600" />
                <span>Pending Vendor Listings ({pendingCompanies.length})</span>
              </h3>

              {pendingCompanies.length > 0 ? (
                <div className="space-y-4 font-sans text-xs">
                  {pendingCompanies.map(co => (
                    <div key={co.id} className="border border-[#E8E5DC] rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#FCFAF5]">
                      <div className="space-y-1">
                        <strong className="text-sm font-bold text-black">{co.name}</strong>
                        <div className="text-gray-500">{co.city}, {co.country} • <a href={co.website} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">{co.website}</a></div>
                        <p className="text-gray-600 line-clamp-2 mt-1 italic">"{co.description}"</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button 
                          onClick={() => {
                            approveCompany(co.id);
                            alert(`Approved listing: ${co.name}`);
                          }}
                          className="bg-green-700 text-white hover:bg-green-800 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Approve</span>
                        </button>
                        <button 
                          onClick={() => {
                            rejectCompany(co.id);
                            alert(`Rejected listing: ${co.name}`);
                          }}
                          className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                        >
                          <X className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-xs text-gray-400 py-3 italic">No new company listings awaiting moderation checks. All companies are fully active.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB: CLAIMS */}
        {activeTab === 'claims' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Company Profile Claims</h2>
              <p className="text-xs text-[#667085] mt-0.5">Settle company profile ownership requests from verified business domains.</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-sm text-[#111111] flex items-center gap-1.5 border-b border-[#F1EFE9] pb-2">
                <ShieldCheck className="w-4 h-4 text-purple-600" />
                <span>Pending Profile Claim Requests ({pendingClaims.length})</span>
              </h3>

              {pendingClaims.length > 0 ? (
                <div className="space-y-4 font-sans text-xs">
                  {pendingClaims.map(cl => {
                    const linkedCo = companies.find(c => c.id === cl.company_id);
                    return (
                      <div key={cl.id} className="border border-[#E8E5DC] rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#FCFAF5]">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <strong className="text-sm font-bold text-black">{cl.requester_name}</strong>
                            <span className="text-gray-400">claiming</span>
                            <strong className="text-purple-700">{linkedCo?.name || 'Unknown Vendor'}</strong>
                          </div>
                          <div className="text-gray-500">Business email: <strong className="text-black font-mono">{cl.requester_email}</strong> • Matches domain? {cl.business_domain}</div>
                          <p className="text-gray-600 mt-1">"{cl.message}"</p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button 
                            onClick={() => {
                              approveClaim(cl.id);
                              alert('Claim approved! Company controls linked to user profile.');
                            }}
                            className="bg-purple-700 text-white hover:bg-purple-800 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve Claim</span>
                          </button>
                          <button 
                            onClick={() => {
                              rejectClaim(cl.id);
                              alert('Claim request rejected.');
                            }}
                            className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-gray-400 py-3 italic">No incoming ownership claim requests pending validation.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB: REVIEWS */}
        {activeTab === 'reviews' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Review Moderation Panel</h2>
              <p className="text-xs text-[#667085] mt-0.5">Audit and moderate incoming review submissions for authenticity and standards.</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-bold text-sm text-[#111111] flex items-center gap-1.5 border-b border-[#F1EFE9] pb-2">
                <MessageSquare className="w-4 h-4 text-emerald-600" />
                <span>Pending Star Reviews ({pendingReviews.length})</span>
              </h3>

              {pendingReviews.length > 0 ? (
                <div className="space-y-4 font-sans text-xs">
                  {pendingReviews.map(rev => {
                    const linkedCo = companies.find(c => c.id === rev.company_id);
                    return (
                      <div key={rev.id} className="border border-[#E8E5DC] rounded-xl p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#FCFAF5]">
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2">
                            <strong className="text-sm font-bold text-black">{rev.reviewer_name}</strong>
                            <span className="text-gray-400">reviewing</span>
                            <strong className="text-blue-700">{linkedCo?.name || 'Unknown Vendor'}</strong>
                          </div>
                          <div className="text-gray-500">{rev.reviewer_job_title} • Rating: <strong className="text-black font-mono">{rev.rating}★</strong></div>
                          <p className="text-gray-600 line-clamp-2 mt-1 italic">"{rev.comment}"</p>
                          <div className="grid grid-cols-2 gap-2 text-[10px] mt-2">
                            <div className="text-green-700 font-medium">Pros: {rev.pros}</div>
                            <div className="text-red-700 font-medium">Cons: {rev.cons}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button 
                            onClick={() => {
                              approveReview(rev.id);
                              alert('Review approved! Trust scores recalculated live.');
                            }}
                            className="bg-green-700 text-white hover:bg-green-800 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>
                          <button 
                            onClick={() => {
                              rejectReview(rev.id);
                              alert('Review deleted.');
                            }}
                            className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold uppercase py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-gray-400 py-3 italic">No incoming customer reviews pending vetting guidelines.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB: VENDOR RESEARCH MODERATION (CMS) */}
        {activeTab === 'vendor_insights' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div className="border-b border-[#F1EFE9] pb-4">
              <h2 className="text-xl font-extrabold text-[#111111]">Vendor Research Moderation Queue</h2>
              <p className="text-xs text-[#667085] mt-0.5">Audit, verify, and index original industry insights and research submissions from registered directory providers.</p>
            </div>

            {/* Pending Articles Queue */}
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-[#111111] flex items-center gap-1.5 border-b border-[#F1EFE9] pb-2">
                <Newspaper className="w-4 h-4 text-indigo-600" />
                <span>Pending Articles ({vendorArticles.filter(a => a.status === 'Submitted for Review').length})</span>
              </h3>

              {vendorArticles.filter(a => a.status === 'Submitted for Review').length > 0 ? (
                <div className="space-y-4 font-sans text-xs">
                  {vendorArticles.filter(a => a.status === 'Submitted for Review').map(art => {
                    const linkedCo = companies.find(c => c.id === art.company_id);
                    return (
                      <div key={art.id} className="border border-[#E8E5DC] rounded-xl p-5 bg-[#FCFAF5] space-y-4 shadow-sm">
                        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#F1EFE9] pb-2">
                          <div>
                            <span className="text-[10px] font-bold uppercase text-indigo-600 font-mono tracking-wider">{art.category}</span>
                            <h4 className="font-bold text-sm text-[#111111] mt-0.5">{art.title}</h4>
                            <span className="text-[10px] text-gray-400 font-mono block">Submitted by: <strong>{linkedCo?.name || 'Unknown Vendor'}</strong> • Author: {art.author}</span>
                          </div>
                          <span className="bg-amber-50 text-amber-700 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-amber-200">
                            Awaiting Content Audit
                          </span>
                        </div>

                        <div className="space-y-2">
                          <div>
                            <span className="text-gray-400 uppercase tracking-widest text-[9px] block font-mono">Short Excerpt Summary</span>
                            <p className="text-gray-700 leading-relaxed font-semibold italic">"{art.excerpt}"</p>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase tracking-widest text-[9px] block font-mono">Article Sourcing Tags</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {art.tags.map(tag => (
                                <span key={tag} className="bg-gray-100 text-gray-600 font-mono text-[9px] px-1.5 py-0.5 rounded">
                                  #{tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-gray-400 uppercase tracking-widest text-[9px] block font-mono">Full Research Body Content</span>
                            <div className="bg-white border border-[#E8E5DC] rounded-xl p-3.5 max-h-60 overflow-y-auto leading-relaxed text-gray-700 font-mono text-[11px] whitespace-pre-wrap">
                              {art.content}
                            </div>
                          </div>
                        </div>

                        {/* Rejection input prompt block */}
                        {rejectingArticleId === art.id ? (
                          <div className="bg-red-50/50 border border-red-200 rounded-xl p-4 space-y-3 text-left">
                            <label className="block font-bold text-red-950 uppercase tracking-wider text-[9px]">Reason for Moderation Rejection / Revision *</label>
                            <textarea
                              rows={2}
                              required
                              placeholder="e.g. Please elaborate the regulatory compliance penalties with concrete federal references under section 3..."
                              value={rejectionReasonInput}
                              onChange={(e) => setRejectionReasonInput(e.target.value)}
                              className="w-full bg-white border border-red-200 rounded-lg p-2 text-xs text-[#111111] focus:outline-none"
                            />
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  if (!rejectionReasonInput.trim()) {
                                    alert('Please specify a rejection reason.');
                                    return;
                                  }
                                  updateVendorArticleStatus(art.id, 'Rejected', rejectionReasonInput);
                                  setRejectingArticleId(null);
                                  setRejectionReasonInput('');
                                  alert('Article rejection processed. Notification dispatch simulation complete.');
                                }}
                                className="bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider text-[10px]"
                              >
                                Send Rejection & Feedback
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setRejectingArticleId(null);
                                  setRejectionReasonInput('');
                                }}
                                className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold px-3 py-1.5 rounded-lg uppercase tracking-wider text-[10px]"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex gap-2 pt-1 border-t border-[#F1EFE9]">
                            <button
                              type="button"
                              onClick={() => {
                                updateVendorArticleStatus(art.id, 'Published');
                                alert('Article approved and published live in the platform registry resources center! Sourcing scores updated.');
                              }}
                              className="bg-green-700 hover:bg-green-800 text-white font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Approve & Publish</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setRejectingArticleId(art.id);
                                setRejectionReasonInput('');
                              }}
                              className="bg-white border border-red-200 text-red-600 hover:bg-red-50 font-bold py-1.5 px-3 rounded-lg flex items-center gap-1 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                              <span>Request Revisions</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="border border-dashed border-gray-200 rounded-2xl p-6 text-center text-gray-400 italic">
                  No vendor industry insights or research submissions awaiting moderation audit checks.
                </div>
              )}
            </div>

            {/* Moderation log */}
            <div className="space-y-4 pt-4 border-t border-[#F1EFE9]">
              <h3 className="font-bold text-xs uppercase tracking-wider text-gray-500">CMS Moderation Archive Log</h3>

              {vendorArticles.filter(a => a.status !== 'Submitted for Review').length > 0 ? (
                <div className="space-y-2 text-xs font-sans">
                  {vendorArticles.filter(a => a.status !== 'Submitted for Review').map(art => {
                    const isPublished = art.status === 'Published';
                    const isRejected = art.status === 'Rejected';
                    const linkedCo = companies.find(c => c.id === art.company_id);

                    return (
                      <div key={art.id} className="border border-gray-100 rounded-xl p-3 bg-gray-50/50 flex justify-between items-center gap-4">
                        <div className="space-y-0.5">
                          <strong className="text-[#111111]">{art.title}</strong>
                          <span className="text-[10px] text-gray-400 block">Category: {art.category} • Sourced by <strong>{linkedCo?.name || 'Unknown Vendor'}</strong></span>
                        </div>
                        <div className="shrink-0">
                          {isPublished && (
                            <span className="bg-emerald-50 text-emerald-700 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded border border-emerald-200">
                              ✓ Published
                            </span>
                          )}
                          {isRejected && (
                            <div className="flex flex-col items-end gap-1">
                              <span className="bg-red-50 text-red-700 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded border border-red-200">
                                Rejected
                              </span>
                              {art.rejection_reason && (
                                <span className="text-[9px] text-gray-400 max-w-xs text-right truncate">"{art.rejection_reason}"</span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-xs text-[#667085]">No historically logged CMS actions.</div>
              )}
            </div>
          </div>
        )}

        {/* TAB: RANKINGS */}
        {activeTab === 'rankings' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Rankings Editor Control</h2>
              <p className="text-xs text-[#667085] mt-0.5">Visualize category leaderboard algorithms and adjust weight coefficients.</p>
            </div>

            <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-6 text-center space-y-4">
              <Star className="w-12 h-12 text-[#8A6D29] mx-auto" />
              <div className="max-w-md mx-auto space-y-2">
                <h3 className="font-bold text-sm text-black">Rankings Engine Active</h3>
                <p className="text-xs text-gray-500">
                  Global trust matrices automatically re-index every midnight. Active rankings are governed by verified reviews, claim status, and trust badge points.
                </p>
                <div className="p-3 bg-white border border-[#E8E5DC] rounded-lg inline-block text-[10px] text-gray-600 font-mono">
                  Formula: Score = (AvgRating * 15) + (VerifiedCount * 5) + (BadgeCount * 8)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB: BADGES */}
        {activeTab === 'badges' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Trust Badges Manager</h2>
              <p className="text-xs text-[#667085] mt-0.5">View and issue specialized certification symbols to distinguished providers.</p>
            </div>

            <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-6 text-center space-y-4">
              <Award className="w-12 h-12 text-indigo-600 mx-auto" />
              <div className="max-w-md mx-auto space-y-2">
                <h3 className="font-bold text-sm text-black">Badges Issued Dynamically</h3>
                <p className="text-xs text-gray-500">
                  Providers request badges inside their Dashboard based on qualifying compliance standards. Settle individual claims in the claims queue.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB: NEWSLETTER SIGNUPS */}
        {activeTab === 'newsletter' && (
          <div className="space-y-6 text-xs text-left animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#111111]">Newsletter Subscribers</h2>
                <p className="text-xs text-[#667085] mt-0.5">Manage and monitor marketing email subscriptions and updates.</p>
              </div>
              <button 
                onClick={handleExportCSV}
                className="inline-flex items-center gap-1.5 bg-[#151515] hover:bg-black text-white text-[11px] font-bold px-3.5 py-2.5 rounded-xl transition-all uppercase tracking-wider shadow cursor-pointer self-start sm:self-center"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export Subscribers (CSV)</span>
              </button>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="border border-[#E8E5DC] rounded-xl p-4 bg-[#FCFAF5] space-y-1">
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Total Subscribers</div>
                <div className="text-2xl font-black font-sans text-black">{subscriberStats.total}</div>
              </div>
              <div className="border border-[#E8E5DC] rounded-xl p-4 bg-emerald-50 border-emerald-100/80 space-y-1">
                <div className="text-[10px] text-emerald-600 uppercase tracking-widest font-mono">Active List</div>
                <div className="text-2xl font-black font-sans text-emerald-700">{subscriberStats.active}</div>
              </div>
              <div className="border border-[#E8E5DC] rounded-xl p-4 bg-slate-50 space-y-1">
                <div className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Unsubscribed</div>
                <div className="text-2xl font-black font-sans text-slate-500">{subscriberStats.unsubscribed}</div>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row items-center gap-3 bg-[#FCFAF5] p-3 rounded-xl border border-[#E8E5DC]">
              <div className="relative flex-1 w-full">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-3" />
                <input 
                  type="text"
                  placeholder="Search subscribers by email..."
                  value={newsletterSearch}
                  onChange={(e) => setNewsletterSearch(e.target.value)}
                  className="w-full bg-white border border-[#E8E5DC] rounded-lg py-2 pl-9 pr-3 text-xs text-[#111111] focus:outline-none focus:border-black font-sans"
                />
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto shrink-0">
                <span className="text-[10px] font-bold text-gray-400 uppercase font-mono shrink-0">Status:</span>
                <select
                  value={newsletterFilter}
                  onChange={(e) => setNewsletterFilter(e.target.value as any)}
                  className="bg-white border border-[#E8E5DC] rounded-lg py-2 px-3 text-xs text-[#111111] focus:outline-none focus:border-black cursor-pointer font-semibold"
                >
                  <option value="All">All Statuses</option>
                  <option value="Active">Active Only</option>
                  <option value="Unsubscribed">Unsubscribed</option>
                </select>
              </div>
            </div>

            {/* Subscribers Table */}
            <div className="border border-[#E8E5DC] rounded-xl overflow-hidden bg-white">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse font-sans text-xs">
                  <thead>
                    <tr className="bg-[#FCFAF5] border-b border-[#E8E5DC] text-gray-500 font-bold uppercase text-[10px] font-mono">
                      <th className="p-3">Subscriber Email</th>
                      <th className="p-3">Signup Date</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1EFE9]">
                    {filteredSubscribers.length > 0 ? (
                      filteredSubscribers.map(sub => (
                        <tr key={sub.id} className="hover:bg-[#FCFAF5] transition-colors">
                          <td className="p-3 font-semibold text-black">{sub.email}</td>
                          <td className="p-3 text-gray-500 font-mono text-[11px]">
                            {new Date(sub.created_at).toLocaleString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </td>
                          <td className="p-3">
                            <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              sub.status === 'Active' 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : 'bg-slate-100 text-slate-500'
                            }`}>
                              {sub.status}
                            </span>
                          </td>
                          <td className="p-3 text-right">
                            {sub.status === 'Active' ? (
                              <button 
                                onClick={() => {
                                  unsubscribeNewsletter(sub.id);
                                  alert(`Unsubscribed subscriber email: ${sub.email}`);
                                }}
                                className="text-red-600 hover:text-red-800 font-bold hover:underline cursor-pointer flex items-center justify-end gap-1 ml-auto"
                                title="Opt out this subscriber"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                                <span>Opt Out</span>
                              </button>
                            ) : (
                              <span className="text-gray-400 italic text-[11px]">Unsubscribed</span>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="p-6 text-center text-gray-400 italic">
                          No matching subscribers found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: BLOG CMS WRITER */}
        {(activeTab === 'blog' || activeTab === 'blog-cms') && (
          <form onSubmit={handleBlogSubmit} className="space-y-6 text-xs text-left">
            <div>
              <h2 className="text-xl font-extrabold text-[#111111]">Blog CMS Writer Portal</h2>
              <p className="text-xs text-[#667085] mt-0.5">Author articles and guidelines to show in the resources hub.</p>
            </div>

            {blogSuccess && (
              <div className="bg-[#EBF7E7] border border-[#D4EAD0] text-[#446633] p-4 rounded-xl text-xs font-semibold">
                ✓ Blog post added successfully! View it inside the Resources/Blog hub.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Blog Title *</label>
                <input 
                  type="text" 
                  required
                  placeholder="The Future of Offshore Team payroll compliance"
                  value={blogTitle} 
                  onChange={(e) => setBlogTitle(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Category Topic *</label>
                <select 
                  value={blogCategory}
                  onChange={(e) => setBlogCategory(e.target.value)}
                  className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black cursor-pointer"
                >
                  <option value="Regulatory Compliance">Regulatory Compliance</option>
                  <option value="Offshore Scaling">Offshore Scaling</option>
                  <option value="HR Software Sourcing">HR Software Sourcing</option>
                  <option value="Announcements">Announcements</option>
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Excerpt Summary *</label>
              <input 
                type="text" 
                required
                placeholder="A quick summary for card preview outlines..."
                value={blogExcerpt} 
                onChange={(e) => setBlogExcerpt(e.target.value)}
                className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-[#667085]">Detailed Article Content *</label>
              <textarea 
                rows={10}
                required
                placeholder="Type complete markdown content details..."
                value={blogContent} 
                onChange={(e) => setBlogContent(e.target.value)}
                className="w-full bg-[#F7F5EF] border border-[#E8E5DC] rounded-xl px-3 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-black font-sans leading-relaxed"
              />
            </div>

            <button 
              type="submit"
              className="bg-[#151515] hover:bg-black text-white py-3 px-6 rounded-xl font-bold uppercase tracking-wider shadow cursor-pointer transition-colors"
            >
              Publish Article
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
