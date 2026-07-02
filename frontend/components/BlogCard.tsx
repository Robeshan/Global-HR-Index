import React from 'react';
import { BlogPost } from '../../shared/types';
import { Calendar, User, ArrowRight } from 'lucide-react';

interface BlogCardProps {
  post: BlogPost;
  onClick: () => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, onClick }) => {
  return (
    <article 
      onClick={onClick}
      className="bg-white border border-[#E8E5DC] rounded-[20px] overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-[0_16px_40px_rgba(17,17,17,0.06)] hover:border-[#151515]"
    >
      {/* Featured Image */}
      <div className="relative h-48 w-full bg-gray-200 overflow-hidden">
        <img 
          src={post.featured_image} 
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-4 left-4 bg-[#151515] text-[#F7F5EF] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
          {post.category}
        </div>
      </div>

      {/* Info Block */}
      <div className="p-6 space-y-3">
        <div className="flex items-center gap-3 text-xs text-[#667085] font-mono">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>{new Date(post.published_at).toLocaleDateString()}</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <User className="w-3.5 h-3.5" />
            <span>{post.author}</span>
          </span>
        </div>

        <h3 className="font-bold text-[#111111] text-base leading-snug group-hover:text-blue-600 transition-colors line-clamp-2">
          {post.title}
        </h3>

        <p className="text-xs text-[#667085] leading-relaxed line-clamp-2">
          {post.excerpt}
        </p>

        <div className="pt-2 flex items-center gap-1 text-xs font-semibold text-[#151515] group-hover:gap-1.5 transition-all">
          <span>Read guide</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </div>
    </article>
  );
};
