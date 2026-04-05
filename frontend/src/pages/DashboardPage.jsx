import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { getRecommendations } from '../utils/recommendations';
import EnrollmentTimeline from '../components/EnrollmentTimeline';
import RecommendationStrip from '../components/RecommendationStrip';
import { Sparkles, History, LayoutDashboard, BookOpen } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useContext(AuthContext);
  const [enrollments, setEnrollments] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [enrollRes, courseRes] = await Promise.all([
          api.get('/enrollments/my-enrollments'),
          api.get('/courses')
        ]);
        setEnrollments(enrollRes.data);
        setRecommendations(getRecommendations(courseRes.data, user?.tags || []));
      } catch (err) {
        console.error('Failed to load dashboard', err);
      }
    };
    fetchDashboardData();
  }, [user]);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      
      
      <section className="bg-white/40 dark:bg-neutral-800/40 backdrop-blur-md p-8 rounded-3xl border border-white/40 dark:border-neutral-700/30 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          <h2 className="text-2xl font-bold dark:text-white">Top Picks For You</h2>
        </div>
        <RecommendationStrip courses={recommendations} />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6 bg-white/40 dark:bg-neutral-800/40 backdrop-blur-md p-8 rounded-3xl border border-white/40 dark:border-neutral-700/30 shadow-sm">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen className="w-6 h-6 text-blue-500" />
            <h2 className="text-2xl font-bold dark:text-white">Recent Enrollments</h2>
          </div>
          
          <div className="space-y-4">
            {enrollments.length === 0 && <div className="py-8 text-center text-gray-500 dark:text-gray-400 font-medium bg-white/50 dark:bg-neutral-900/50 rounded-2xl border border-dashed border-gray-300 dark:border-neutral-700">You haven't enrolled in any courses yet. Explore the catalog!</div>}
            {enrollments.map(env => (
              <div key={env._id} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm p-5 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700 flex justify-between items-center group hover:shadow-md hover:border-blue-200 dark:hover:border-blue-900/50 transition-all">
                <div className="flex flex-col">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{env.course?.title || 'Unknown Course'}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Instructor: {env.course?.instructor?.name || 'N/A'}</p>
                </div>
                <span className={`text-sm font-bold px-4 py-2 rounded-xl lowercase tracking-wide ${env.status === 'enrolled' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-400 dark:border-emerald-800/50' : env.status === 'waitlisted' ? 'bg-amber-100 text-amber-700 border border-amber-200 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800/50' : 'bg-rose-100 text-rose-700 border border-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:border-rose-800/50'}`}>
                  {env.status}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-white/40 dark:bg-neutral-800/40 backdrop-blur-md p-8 rounded-3xl border border-white/40 dark:border-neutral-700/30 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-bl-full pointer-events-none" />
          <div className="flex items-center gap-3 mb-6 relative z-10">
            <History className="w-6 h-6 text-purple-500" />
            <h2 className="text-2xl font-bold dark:text-white">Activity Timeline</h2>
          </div>
          <div className="relative z-10">
            <EnrollmentTimeline enrollments={enrollments} />
          </div>
        </div>
      </div>
    </div>
  );
}
