import React, { useState, useMemo } from 'react';
import { useApp } from '../AppContext';
import { BlogCard } from '../components/BlogCard';
import { AdSlot } from '../components/AdSlot';
import { ArrowLeft, BookOpen, Calendar, User, Clock, ArrowRight, Share2, Award } from 'lucide-react';

interface ResourcesProps {
  initialSlug?: string;
  setView: (view: string) => void;
}

export const Resources: React.FC<ResourcesProps> = ({ initialSlug, setView }) => {
  const { blogPosts, vendorArticles, companies, getCompanyAverageRating } = useApp();
  const [selectedPostSlug, setSelectedPostSlug] = useState<string | undefined>(initialSlug);

  const publishedVendorArticles = useMemo(() => {
    return (vendorArticles || []).filter(a => a.status === 'Published').map(a => ({
      id: a.id,
      title: a.title,
      slug: a.slug,
      category: a.category,
      excerpt: a.excerpt,
      content: a.content,
      author: a.author,
      created_at: a.created_at,
      read_time: `${Math.ceil(a.content.split(' ').length / 200)} min read`,
      is_vendor_contribution: true,
      company_id: a.company_id
    }));
  }, [vendorArticles]);

  const allArticles = useMemo(() => {
    return [...blogPosts, ...publishedVendorArticles].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }, [blogPosts, publishedVendorArticles]);

  const activePost = useMemo(() => {
    if (!selectedPostSlug) return null;
    return allArticles.find(p => p.slug === selectedPostSlug);
  }, [allArticles, selectedPostSlug]);

  const contributingCompany = useMemo(() => {
    if (!activePost || !('is_vendor_contribution' in activePost) || !activePost.company_id) return null;
    return companies.find(c => c.id === activePost.company_id);
  }, [activePost, companies]);

  const [filterCat, setFilterCat] = useState('All');

  const filteredPosts = useMemo(() => {
    if (filterCat === 'All') return allArticles;
    return allArticles.filter(p => p.category === filterCat);
  }, [allArticles, filterCat]);

  const categoriesList = [
    'All', 'Regulatory Compliance', 'Offshore Scaling', 'HR Software Sourcing', 
    'ATS & Recruitment Tech', 'Global Employment Sourcing', 'PEO & EOR Frameworks', 'Announcements'
  ];

  if (activePost) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 text-left animate-fadeIn font-sans">
        {/* Back button */}
        <button 
          onClick={() => setSelectedPostSlug(undefined)}
          className="flex items-center gap-1.5 text-xs text-[#667085] hover:text-[#111111] font-semibold cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Resources</span>
        </button>

        {/* Hero title block */}
        <div className="space-y-4">
          <span className="inline-block bg-[#151515] text-[#F7F5EF] text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
            {activePost.category}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#111111] tracking-tight leading-tight">
            {activePost.title}
          </h1>

          <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-gray-500 pt-2 border-b border-gray-100 pb-4">
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              <span>By {activePost.author}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{new Date(activePost.created_at).toLocaleDateString()}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{activePost.read_time}</span>
            </span>
          </div>
        </div>

        {/* Dynamic Ad Placement */}
        <AdSlot id={`ad-blog-mid-${activePost.slug}`} placementName="Blog Mid-Post Leaderboard" size="leaderboard" />

        {/* Content body copy */}
        <div className="text-sm text-[#333] leading-relaxed whitespace-pre-line font-sans space-y-4">
          {activePost.content}
        </div>

        {/* Dynamic Footer checklist */}
        {contributingCompany ? (
          <div className="bg-[#EEF2F6] border border-[#D0E2FF] rounded-2xl p-6 mt-8 space-y-4 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
            <div className="space-y-1.5 text-left">
              <span className="bg-[#D0E2FF] text-[#002FA7] text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#94B3FD]">
                Verified Partner Contribution
              </span>
              <h4 className="font-bold text-sm text-[#111111] flex items-center gap-1.5 mt-1">
                <Award className="w-4 h-4 text-blue-600" />
                <span>Research published by {contributingCompany.name}</span>
              </h4>
              <p className="text-xs text-gray-600 leading-normal">
                This document is a peer-reviewed research brief from a verified Global HR Index listed provider holding an organic rating of <strong>{getCompanyAverageRating(contributingCompany.id)} ★</strong>.
              </p>
            </div>
            <button 
              onClick={() => setView(`company/${contributingCompany.slug}`)}
              className="bg-blue-600 text-white hover:bg-blue-700 font-bold uppercase text-xs py-2.5 px-4 rounded-xl shadow shrink-0 cursor-pointer"
            >
              View Partner Credentials
            </button>
          </div>
        ) : (
          <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-2xl p-6 mt-8 space-y-4 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-left">
              <h4 className="font-bold text-sm text-[#111111] flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-[#8BAE7C]" />
                <span>Sourcing a qualified HR partner?</span>
              </h4>
              <p className="text-xs text-gray-500 leading-normal">Browse our vetted compliance and recruitment directory catalogs.</p>
            </div>
            <button 
              onClick={() => setView('categories')}
              className="bg-[#151515] text-white hover:bg-black font-bold uppercase text-xs py-2 px-4 rounded-xl shadow shrink-0"
            >
              Explore Directories
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-left animate-fadeIn">
      {/* List Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold text-[#111111] tracking-tight">Editorial Hub & Guidelines</h1>
        <p className="text-sm text-[#667085] max-w-2xl leading-relaxed">
          Sourcing blueprints, regulatory statutory payroll advice, and compliance audits parsed directly by platform Human Resource specialists.
        </p>
      </div>

      {/* Category selector */}
      <div className="flex flex-wrap gap-2 text-xs">
        {categoriesList.map(cat => (
          <button
            key={cat}
            onClick={() => setFilterCat(cat)}
            className={`px-3 py-1.5 rounded-full border font-semibold transition-all cursor-pointer ${
              filterCat === cat
                ? 'bg-[#151515] border-[#151515] text-white'
                : 'bg-white border-[#E8E5DC] text-[#667085] hover:border-black'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPosts.map(post => (
          <BlogCard 
            key={post.id}
            post={post}
            onClick={() => setSelectedPostSlug(post.slug)}
          />
        ))}
      </div>
    </div>
  );
};
