import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function PrerequisiteGraph({ prerequisites, courseTitle }) {
  if (!prerequisites || prerequisites.length === 0) return null;

  return (
    <div className="p-4 bg-gray-50 dark:bg-neutral-800 rounded-xl border border-dashed border-gray-200 dark:border-neutral-700 flex flex-wrap items-center gap-2">
      {prerequisites.map((req, i) => (
        <React.Fragment key={req._id || i}>
          <div className="px-3 py-2 bg-white dark:bg-neutral-700 rounded-lg shadow-sm font-semibold text-sm dark:text-gray-200 border border-gray-100 dark:border-neutral-600">
            {req.title}
          </div>
          <div className="text-gray-400 dark:text-gray-500"><ArrowRight className="w-5 h-5"/></div>
        </React.Fragment>
      ))}
      <div className="px-3 py-2 bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-400 rounded-lg shadow-sm font-bold border border-blue-100 dark:border-blue-900/50 text-sm">
        {courseTitle}
      </div>
    </div>
  );
}
