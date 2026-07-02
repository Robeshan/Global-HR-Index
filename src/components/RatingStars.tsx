import React from 'react';
import { Star, StarHalf } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const RatingStars: React.FC<RatingStarsProps> = ({ rating, count, size = 'md' }) => {
  const stars: React.ReactNode[] = [];
  const iconSize = size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4.5 h-4.5';

  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.3 && rating % 1 <= 0.8;
  const roundedRating = rating >= 0.1 ? rating.toFixed(1) : 'No reviews';

  // Fill stars
  for (let i = 1; i <= 5; i++) {
    if (i <= fullStars) {
      stars.push(
        <Star 
          key={i} 
          className={`${iconSize} fill-[#F6C96D] text-[#F6C96D]`} 
        />
      );
    } else if (i === fullStars + 1 && hasHalf) {
      stars.push(
        <StarHalf 
          key={i} 
          className={`${iconSize} fill-[#F6C96D] text-[#F6C96D]`} 
        />
      );
    } else {
      stars.push(
        <Star 
          key={i} 
          className={`${iconSize} text-[#E8E5DC]`} 
        />
      );
    }
  }

  return (
    <div className="flex items-center gap-1.5 font-mono text-xs">
      <div className="flex items-center">
        {stars}
      </div>
      {rating > 0 ? (
        <span className="font-bold text-[#111111]">{roundedRating}</span>
      ) : (
        <span className="text-[#667085] text-xs font-sans">New Listing</span>
      )}
      {count !== undefined && (
        <span className="text-[#667085] font-sans">({count} reviews)</span>
      )}
    </div>
  );
};
