import React from 'react';

interface DifficultyBadgeProps {
  difficulty: 'Easy' | 'Medium' | 'Hard';
  className?: string;
}

export function DifficultyBadge({ difficulty, className = '' }: DifficultyBadgeProps) {
  const getStyles = () => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20';
      case 'Medium':
        return 'bg-[#F59E0B]/10 text-[#F59E0B] border border-[#F59E0B]/20';
      case 'Hard':
        return 'bg-[#EF4444]/10 text-[#EF4444] border border-[#EF4444]/20';
      default:
        return 'bg-gray-100 text-gray-800 border border-gray-200';
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getStyles()} ${className}`}
      aria-label={`Difficulty: ${difficulty}`}
    >
      {difficulty}
    </span>
  );
}
