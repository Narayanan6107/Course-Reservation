import React from 'react';

export default function EnrollmentTimeline({ enrollments }) {
  const sorted = [...enrollments].sort((a,b) => new Date(b.enrolledAt) - new Date(a.enrolledAt));

  if (sorted.length === 0) return <p className="text-gray-500 dark:text-gray-400">No activity yet.</p>;

  return (
    <div className="border-l-2 border-gray-200 dark:border-neutral-700 ml-3 space-y-6">
      {sorted.map(env => (
        <div key={env._id} className="relative pl-6">
          <div className="absolute w-3 h-3 bg-blue-500 rounded-full -left-[7px] top-2 outline outline-4 outline-white dark:outline-neutral-900" />
          <div className="text-sm text-gray-500 dark:text-gray-400 mb-1">
            {new Date(env.enrolledAt).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })}
          </div>
          <div className="bg-white dark:bg-neutral-800 p-3 rounded-lg border border-gray-100 dark:border-neutral-700 shadow-sm">
            <div className="font-semibold dark:text-white">{env.course?.title}</div>
            <div className={`text-xs mt-1 ${env.status === 'enrolled' ? 'text-green-600 dark:text-green-400' : env.status === 'waitlisted' ? 'text-yellow-600 dark:text-yellow-400' : 'text-red-600 dark:text-red-400'}`}>
              Status: {env.status.toUpperCase()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
