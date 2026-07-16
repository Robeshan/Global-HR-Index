import React from 'react';
import { Star } from 'lucide-react';

interface RatingStarsProps {
  rating: number;
  count?: number;
  size?: 'xs' | 'sm' | 'md' | 'lg';
}

export const RatingStars: React.FC<RatingStarsProps> = ({ 
  rating, 
  count, 
  size = 'sm' 
}) => {
  // Normalize rating to be between 0 and 5
  const normalizedRating = Math.max(0, Math.min(5, rating || 0));
  
  // Determine sizes
  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const textSizes = {
    xs: 'text-[10px]',
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  const currentSizeClass = sizeClasses[size] || sizeClasses.sm;
  const currentTextSizeClass = textSizes[size] || textSizes.sm;

  // Generate stars
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(normalizedRating)) {
      // Full Star
      stars.push(
        <Star 
          key={i} 
          className={`${currentSizeClass} fill-[#FFC107] text-[#FFC107]`} 
        />
      );
    } else if (i - 0.5 <= normalizedRating) {
      // Half Star (rendered using a gradient or custom partial shading, but simple visual styling is cleaner)
      stars.push(
        <span key={i} className="relative inline-block">
          <Star className={`${currentSizeClass} text-[#E8E5DC]`} />
          <span className="absolute top-0 left-0 overflow-hidden w-1/2">
            <Star className={`${currentSizeClass} fill-[#FFC107] text-[#FFC107]`} />
          </span>
        </span>
      );
    } else {
      // Empty Star
      stars.push(
        <Star 
          key={i} 
          className={`${currentSizeClass} text-[#E4E0D5]`} 
        />
      );
    }
  }

  return (
    <div className="inline-flex items-center gap-1">
      <div className="flex items-center gap-0.5">
        {stars}
      </div>
      {count !== undefined && (
        <span className={`text-[#667085] font-medium font-mono ml-1 ${currentTextSizeClass}`}>
          ({count})
        </span>
      )}
    </div>
  );
};
