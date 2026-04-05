import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SeatCapacityBar from './SeatCapacityBar';

export default function CourseCard({ course }) {
  return (
    <Link to={`/courses/${course._id}`} className="block group">
      <div className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-md border border-white/20 dark:border-neutral-700/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer h-full flex flex-col justify-between relative overflow-hidden group-hover:border-blue-500/30">
        
        {course.score > 0 && (
          <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-amber-500 text-yellow-900 text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-sm">
            Recommended
          </div>
        )}

        <div>
          <h3 className="font-bold text-2xl mb-2 text-gray-900 dark:text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-500 transition-all duration-300">{course.title}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-5 leading-relaxed">{course.description}</p>

          
          <div className="flex flex-wrap gap-2 mb-4">
            {course.tags?.slice(0,3).map((tag, i) => (
              <span key={i} className="text-xs bg-gray-100 dark:bg-neutral-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-md">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <div>
          <SeatCapacityBar enrolled={course.enrolledCount} capacity={course.capacity} condensed />
          
          <div className="mt-4 flex justify-between items-center text-sm font-semibold text-gray-700 dark:text-gray-300">
            <span>{course.credits} Credits</span>
            <span className="text-blue-600 dark:text-blue-400 flex items-center gap-1">View Details <ArrowRight className="w-4 h-4"/></span>
          </div>
        </div>
      </div>
    </Link>
  );
}
