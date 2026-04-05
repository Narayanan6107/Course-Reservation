import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import SeatCapacityBar from '../components/SeatCapacityBar';
import PrerequisiteGraph from '../components/PrerequisiteGraph';
import ConflictModal from '../components/ConflictModal';
import { detectConflict } from '../utils/conflictDetector';
import { CheckCircle, Clock, BookOpen, UserCircle, Star } from 'lucide-react';
import WeeklyGrid from '../components/WeeklyGrid';

export default function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [course, setCourse] = useState(null);
  const [enrollments, setEnrollments] = useState([]);
  const [showConflictModal, setShowConflictModal] = useState(false);

  useEffect(() => {
    api.get(`/courses/${id}`).then(res => setCourse(res.data)).catch(console.error);
    if (user?.role === 'student') {
      api.get('/enrollments/my-enrollments').then(res => setEnrollments(res.data)).catch(console.error);
    }
  }, [id, user]);

  const handleEnrollAttempt = () => {
    if (detectConflict(enrollments, course)) {
      setShowConflictModal(true);
    } else {
      executeEnroll();
    }
  };

  const executeEnroll = async () => {
    try {
      await api.post(`/enrollments/${id}/enroll`);
      alert('Action successful!');
      navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Action failed');
    }
  };

  if (!course) return (
    <div className="flex justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
    </div>
  );

  const isFull = course.enrolledCount >= course.capacity;
  const currentEnrollment = enrollments.find(e => e.course?._id === course._id && e.status !== 'dropped');

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8 animate-in slide-in-from-bottom-8 duration-700">
      
      {/* Banner Section */}
      <div className="bg-white/70 dark:bg-neutral-800/70 backdrop-blur-xl p-10 rounded-3xl shadow-xl border border-white/40 dark:border-neutral-700/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/20 to-purple-500/20 rounded-bl-full pointer-events-none" />
        
        <div className="flex flex-wrap gap-2 mb-6 relative z-10">
          {course.tags?.map((tag, i) => (
             <span key={i} className="text-xs bg-gray-100 dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-full font-semibold uppercase tracking-wider shadow-sm">
               {tag}
             </span>
          ))}
        </div>

        <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 mb-6 relative z-10">{course.title}</h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-3xl leading-relaxed relative z-10">{course.description}</p>
        
        {course.announcements && course.announcements.length > 0 && (
          <div className="mb-8 relative z-10">
            <h3 className="font-bold text-gray-900 dark:text-white mb-3">Recent Announcements</h3>
            <div className="space-y-3">
              {course.announcements.slice().reverse().map((ann, i) => (
                <div key={i} className="p-4 bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800/50 rounded-2xl text-blue-900 dark:text-blue-100">
                  <p className="font-medium">{ann.text}</p>
                  <p className="text-xs mt-2 opacity-70">{new Date(ann.date).toLocaleDateString()} {new Date(ann.date).toLocaleTimeString()}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <div className="flex items-center gap-4 bg-white/50 dark:bg-neutral-900/50 p-4 rounded-2xl border border-gray-100 dark:border-neutral-700/50">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-xl">
              <UserCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Instructor</p>
              <p className="font-bold dark:text-white">{course.instructor?.name}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/50 dark:bg-neutral-900/50 p-4 rounded-2xl border border-gray-100 dark:border-neutral-700/50">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
              <Star className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Credits</p>
              <p className="font-bold dark:text-white">{course.credits} Credits</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          
          <div className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-md p-8 rounded-3xl border border-white/40 dark:border-neutral-700/50 shadow-sm">
             <h3 className="text-2xl font-bold mb-6 dark:text-white flex items-center gap-3">
               <Clock className="w-6 h-6 text-rose-500" /> Course Timetable
             </h3>
             <WeeklyGrid courses={[course]} />
          </div>
          {course.prerequisites && course.prerequisites.length > 0 && (
            <div className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-md p-8 rounded-3xl border border-white/40 dark:border-neutral-700/50 shadow-sm">
              <h3 className="text-2xl font-bold mb-6 dark:text-white flex items-center gap-3">
                <BookOpen className="w-6 h-6 text-indigo-500" /> Pre-requisites
              </h3>
              <PrerequisiteGraph prerequisites={course.prerequisites} courseTitle={course.title} />
            </div>
          )}
        </div>

        <div className="bg-white/60 dark:bg-neutral-800/60 backdrop-blur-md p-8 rounded-3xl border border-white/40 dark:border-neutral-700/50 shadow-sm h-fit sticky top-24">
          <h3 className="text-2xl font-bold mb-6 dark:text-white flex items-center gap-3">
            <CheckCircle className="w-6 h-6 text-green-500" /> Enrollment Status
          </h3>
          
          <div className="mb-8">
            <SeatCapacityBar enrolled={course.enrolledCount} capacity={course.capacity} />
          </div>

          {user?.role === 'student' && (
            <div className="space-y-4 border-t border-gray-200 dark:border-neutral-700 pt-6">
              {currentEnrollment ? (
                <div className="p-4 bg-gray-50 dark:bg-neutral-700/50 rounded-2xl border border-gray-200 dark:border-neutral-600 text-center">
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">You are currently</p>
                  <p className={`font-bold text-xl uppercase tracking-wider ${currentEnrollment.status === 'enrolled' ? 'text-green-600 dark:text-green-400' : 'text-yellow-600 dark:text-yellow-400'}`}>
                    {currentEnrollment.status}
                  </p>
                </div>
              ) : (
                <button 
                  onClick={handleEnrollAttempt} 
                  className={`w-full py-4 text-white font-bold rounded-2xl transition-all shadow-lg hover:-translate-y-1 hover:shadow-xl ${isFull ? 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 shadow-amber-500/25' : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/25'}`}
                >
                  {isFull ? 'Join Waitlist' : 'Enroll Now'}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {showConflictModal && (
        <ConflictModal 
          onClose={() => setShowConflictModal(false)}
          onProceed={executeEnroll}
        />
      )}
    </div>
  );
}
