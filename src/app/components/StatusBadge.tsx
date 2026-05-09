import React from 'react';

interface StatusBadgeProps {
  verdict: 'AC' | 'WA' | 'TLE' | 'MLE' | 'CE' | 'RE' | 'Running' | 'In Queue';
  className?: string;
}

export function StatusBadge({ verdict, className = '' }: StatusBadgeProps) {
  const getStatusStyles = () => {
    switch (verdict) {
      case 'AC':
        return 'bg-[#10B981] text-white';
      case 'WA':
      case 'CE':
      case 'RE':
        return 'bg-[#EF4444] text-white';
      case 'TLE':
      case 'MLE':
        return 'bg-[#F59E0B] text-white';
      case 'Running':
      case 'In Queue':
        return 'bg-[#3B82F6] text-white';
      default:
        return 'bg-gray-300 text-gray-800';
    }
  };

  const getStatusLabel = () => {
    switch (verdict) {
      case 'AC':
        return 'Accepted';
      case 'WA':
        return 'Wrong Answer';
      case 'TLE':
        return 'Time Limit Exceeded';
      case 'MLE':
        return 'Memory Limit Exceeded';
      case 'CE':
        return 'Compilation Error';
      case 'RE':
        return 'Runtime Error';
      case 'Running':
        return 'Running';
      case 'In Queue':
        return 'In Queue';
      default:
        return verdict;
    }
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getStatusStyles()} ${className}`}
      role="status"
      aria-label={getStatusLabel()}
    >
      {verdict}
    </span>
  );
}
