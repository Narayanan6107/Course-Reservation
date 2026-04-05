import React from 'react';

export default function SeatCapacityBar({ enrolled, capacity, condensed = false }) {
  const percentage = Math.min((enrolled / capacity) * 100, 100);
  
  let colorClass = 'bg-green-500';
  let textClass = 'text-green-600 dark:text-green-400';
  let label = 'Available';

  if (percentage >= 100) {
    colorClass = 'bg-red-500';
    textClass = 'text-red-600 dark:text-red-400';
    label = 'Full (Waitlist)';
  } else if (percentage >= 80) {
    colorClass = 'bg-yellow-500';
    textClass = 'text-yellow-600 dark:text-yellow-400';
    label = 'Almost Full';
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1 text-sm font-semibold">
        <span className={textClass}>
          {label}
        </span>
        <span className="text-gray-600 dark:text-gray-400">{enrolled}/{capacity} Seats</span>
      </div>
      <div className={`w-full bg-gray-200 dark:bg-neutral-700 rounded-full overflow-hidden ${condensed ? 'h-2' : 'h-3'}`}>
        <div 
          className={`h-full ${colorClass} transition-all duration-1000 ease-out`} 
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
