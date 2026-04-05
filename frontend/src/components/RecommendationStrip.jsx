import React from 'react';
import CourseCard from './CourseCard';

export default function RecommendationStrip({ courses }) {
  if (!courses || courses.length === 0) return <p className="text-gray-500 dark:text-gray-400">Add interests to your profile to see recommendations.</p>;

  return (
    <div className="flex gap-6 overflow-x-auto pb-4 snap-x pr-4">
      {courses.map(course => (
        <div key={course._id} className="min-w-[300px] md:min-w-[350px] snap-center">
          <CourseCard course={course} />
        </div>
      ))}
    </div>
  );
}
