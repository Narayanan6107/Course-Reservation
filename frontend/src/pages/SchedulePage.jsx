import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Calendar as CalendarIcon, Download } from 'lucide-react';
import { generateICS } from '../utils/icsExport';
import WeeklyGrid from '../components/WeeklyGrid';

export default function SchedulePage() {
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    api.get('/enrollments/my-enrollments')
      .then(res => setEnrollments(res.data.filter(e => e.status !== 'dropped')))
      .catch(console.error);
  }, []);

  const enrolledCourses = enrollments.map(e => e.course).filter(Boolean);

  const handleExport = () => {
    const icsContent = generateICS(enrolledCourses);
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.download = 'my_schedule.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/60 dark:bg-neutral-800/60 backdrop-blur-lg p-8 rounded-3xl border border-white/40 dark:border-neutral-700/50 shadow-md">
        <div className="flex items-center gap-4">
          <div className="p-4 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl">
            <CalendarIcon className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight dark:text-white">Your Weekly Schedule</h1>
            <p className="text-gray-500 dark:text-gray-400 font-medium mt-1">Visual representation of your enrolled timeline.</p>
          </div>
        </div>
        
        {enrolledCourses.length > 0 && (
          <button 
            onClick={handleExport}
            className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-neutral-800 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-neutral-700 font-bold rounded-xl hover:bg-gray-50 dark:hover:bg-neutral-700 shadow-sm transition-colors"
          >
            <Download className="w-5 h-5" /> Export Calendar (.ics)
          </button>
        )}
      </div>

      {enrolledCourses.length === 0 ? (
        <div className="bg-white/50 dark:bg-neutral-800/50 border border-dashed border-gray-300 dark:border-neutral-700 rounded-3xl p-16 text-center text-gray-500 font-medium">
          You don't have any classes scheduled. Enroll in courses to see your timetable!
        </div>
      ) : (
        <WeeklyGrid courses={enrolledCourses} />
      )}
    </div>
  );
}
