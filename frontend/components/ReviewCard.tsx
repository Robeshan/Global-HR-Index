import React from 'react';
import { Review } from '../../shared/types';
import { RatingStars } from './RatingStars';
import { Check, ThumbsUp, ThumbsDown, ShieldCheck, UserCheck } from 'lucide-react';

interface ReviewCardProps {
  review: Review;
}

export const ReviewCard: React.FC<ReviewCardProps> = ({ review }) => {
  return (
    <div className="bg-white border border-[#E8E5DC] rounded-2xl p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow relative">
      {/* Verify Badge */}
      <div className="absolute top-6 right-6 flex items-center gap-1 bg-[#EBF7E7] text-[#446633] text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border border-[#D4EAD0]">
        <ShieldCheck className="w-3 h-3 text-[#8BAE7C]" />
        <span>Verified review</span>
      </div>

      <div className="flex items-start gap-4">
        {/* Avatars */}
        <div className="w-10 h-10 rounded-full bg-[#151515] text-[#F7F5EF] flex items-center justify-center font-bold text-sm shrink-0 font-mono">
          {review.reviewer_name.split(' ').map(n => n[0]).join('')}
        </div>

        <div>
          <h4 className="font-bold text-[#111111] text-sm leading-tight">
            {review.reviewer_name}
          </h4>
          <p className="text-xs text-[#667085] leading-normal">
            {review.reviewer_job_title} at <span className="font-semibold">{review.reviewer_company}</span>
          </p>
          <div className="mt-1 flex items-center gap-2">
            <span className="inline-flex items-center gap-0.5 bg-[#DDEBFF] text-[#1D4ED8] text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.2 rounded">
              <UserCheck className="w-2.5 h-2.5" />
              <span>{review.review_type}</span>
            </span>
            <span className="text-[10px] text-gray-400 font-mono">
              {new Date(review.created_at).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Stars line */}
      <div className="pt-2 border-t border-[#F1EFE9] flex flex-wrap items-center justify-between gap-4">
        <RatingStars rating={review.rating} size="sm" />
        
        {/* Verification labels */}
        {review.labels && review.labels.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {review.labels.map(label => {
              let colors = 'bg-gray-50 text-gray-600 border-gray-200';
              if (label === 'Verified Business Email') colors = 'bg-[#EBF3FC] text-[#2563EB] border-[#BFDBFE]';
              else if (label === 'Vendor Verified Customer') colors = 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]';
              else if (label === 'Disputed') colors = 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]';
              else if (label === 'Under Review') colors = 'bg-[#F3E8FF] text-[#7C3AED] border-[#E9D5FF]';
              else if (label === 'Published') colors = 'bg-[#F0FDF4] text-[#16A34A] border-[#BBF7D0]';

              return (
                <span key={label} className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${colors}`}>
                  {label}
                </span>
              );
            })}
          </div>
        )}
      </div>

      {/* Comment detail */}
      <div className="text-sm text-[#111111] leading-relaxed italic">
        "{review.comment}"
      </div>

      {/* Pros & Cons layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-[#F1EFE9] text-xs">
        <div className="space-y-1 bg-[#F4FDF0] border border-[#DFF0D8] rounded-xl p-3">
          <div className="font-bold text-[#3C763D] flex items-center gap-1 uppercase tracking-wider text-[10px]">
            <ThumbsUp className="w-3 h-3" />
            <span>Pros / What we loved</span>
          </div>
          <p className="text-gray-700 leading-relaxed font-sans">{review.pros}</p>
        </div>

        <div className="space-y-1 bg-[#FFF5F5] border border-[#F2DEDE] rounded-xl p-3">
          <div className="font-bold text-[#A94442] flex items-center gap-1 uppercase tracking-wider text-[10px]">
            <ThumbsDown className="w-3 h-3" />
            <span>Cons / Areas to improve</span>
          </div>
          <p className="text-gray-700 leading-relaxed font-sans">{review.cons}</p>
        </div>
      </div>

      {/* Recommends metrics */}
      <div className="flex items-center gap-1.5 text-xs text-[#667085] pt-1">
        <div className={`w-4 h-4 rounded-full flex items-center justify-center ${review.would_recommend ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          <Check className="w-3 h-3 stroke-[3]" />
        </div>
        <span>Would recommend this vendor to industry peers: <strong className="text-[#111111]">{review.would_recommend ? 'Yes' : 'No'}</strong></span>
      </div>

      {/* Official Vendor Response */}
      {review.vendor_response && (
        <div className="bg-[#FCFAF5] border border-[#E8E5DC] rounded-xl p-3.5 space-y-1.5 text-xs">
          <div className="font-bold text-[#111111] uppercase tracking-wider text-[9px] flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-600"></span>
            <span>Official Vendor Response:</span>
          </div>
          <p className="text-gray-600 leading-relaxed font-sans italic">"{review.vendor_response}"</p>
        </div>
      )}
    </div>
  );
};
