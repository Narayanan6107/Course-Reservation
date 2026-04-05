import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, TrendingUp, ShieldCheck } from 'lucide-react';

export default function LandingPage() {
  const features = [
    {
      icon: <Calendar className="w-8 h-8 text-blue-500" />,
      title: "Smart Scheduling",
      description: "Overlapping conflicts? We detect them before you enroll, keeping your schedule perfectly organized."
    },
    {
      icon: <BookOpen className="w-8 h-8 text-purple-500" />,
      title: "AI-Powered Suggestions",
      description: "Our recommendation engine analyzes your interests to suggest the perfect courses for your trajectory."
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-rose-500" />,
      title: "Live Capacity Tracking",
      description: "Watch seat availability in real-time. Join automatic waitlists and get promoted when a spot opens."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-emerald-500" />,
      title: "Role-based Access",
      description: "Dedicated powerful dashboard views tailored securely for students, instructors, and administrators."
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center pt-16 pb-24 px-4 sm:px-6 lg:px-8 space-y-24">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-8 duration-700">
        
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          Reserve your courses with{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600">
            Intelligent Ease
          </span>
        </h1>
        
        <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
          The all-in-one academic platform that eliminates scheduling conflicts, visually maps prerequisites, and auto-promotes you from the waitlist.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
          <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-1 transition-all duration-300 text-lg">
            Start Free as Student
          </Link>
          <Link to="/login" className="px-8 py-4 bg-white/80 dark:bg-neutral-800/80 backdrop-blur-sm border border-gray-200 dark:border-neutral-700 hover:border-gray-300 dark:hover:border-neutral-600 text-gray-800 dark:text-white font-bold rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-lg">
            Login to Account
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl animate-in fade-in duration-1000 delay-300 fill-mode-both">
        {features.map((feat, i) => (
          <div key={i} className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-md rounded-3xl p-8 border border-white/40 dark:border-neutral-700/50 shadow-xl hover:-translate-y-2 hover:shadow-2xl hover:bg-white/80 dark:hover:bg-neutral-800/90 transition-all duration-300 group">
            <div className="bg-gray-50 dark:bg-neutral-900/50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-300">
              {feat.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{feat.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm">
              {feat.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
