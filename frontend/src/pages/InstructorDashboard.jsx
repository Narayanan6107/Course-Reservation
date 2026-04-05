import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { PlusCircle, X, Users, BookOpen, UserMinus, MessageSquare } from 'lucide-react';
import SeatCapacityBar from '../components/SeatCapacityBar';

export default function InstructorDashboard() {
  const { user } = useContext(AuthContext);
  const [courses, setCourses] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [manageCourseId, setManageCourseId] = useState(null);
  
  // Create Course form
  const [formData, setFormData] = useState({
    title: '', description: '', credits: 3, capacity: 30, day: 'Monday', startTime: '10:00', endTime: '12:00', tags: ''
  });

  // Manage Course form & state
  const [enrollments, setEnrollments] = useState([]);
  const [announcementText, setAnnouncementText] = useState('');

  const fetchCourses = () => {
    if (user?._id) {
      api.get(`/courses?instructor=${user._id}`).then(res => setCourses(res.data)).catch(console.error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, [user]);

  useEffect(() => {
    if (manageCourseId) {
      fetchEnrollments(manageCourseId);
    }
  }, [manageCourseId]);

  const fetchEnrollments = async (courseId) => {
    try {
      const res = await api.get(`/enrollments/course/${courseId}`);
      setEnrollments(res.data.filter(e => e.status !== 'dropped'));
    } catch (err) {
      console.error(err);
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        title: formData.title, description: formData.description, credits: Number(formData.credits), capacity: Number(formData.capacity),
        schedule: [{ day: formData.day, startTime: formData.startTime, endTime: formData.endTime }],
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean)
      };
      await api.post('/courses', payload);
      alert('Course created successfully!');
      setShowCreateModal(false);
      setFormData({ title: '', description: '', credits: 3, capacity: 30, day: 'Monday', startTime: '10:00', endTime: '12:00', tags: '' });
      fetchCourses();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create course');
    }
  };

  const handlePublishAnnouncement = async () => {
    if (!announcementText.trim()) return;
    try {
      await api.post(`/courses/${manageCourseId}/announcements`, { text: announcementText });
      setAnnouncementText('');
      alert('Announcement published to all current and future students!');
      fetchCourses();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to publish');
    }
  };

  const handleKickStudent = async (enrollmentId) => {
    if (!window.confirm("Are you sure you want to forcibly drop this student? The next student on the waitlist will automatically be promoted.")) return;
    try {
      await api.post(`/enrollments/kick/${enrollmentId}`);
      alert('Student kicked successfully. Waitlists have been adjusted!');
      fetchEnrollments(manageCourseId);
      fetchCourses();
    } catch (err) {
      alert(err.response?.data?.message || 'Action failed');
    }
  };

  const totalEnrolled = courses.reduce((sum, c) => sum + c.enrolledCount, 0);
  const totalCapacity = courses.reduce((sum, c) => sum + c.capacity, 0);
  const managingCourse = courses.find(c => c._id === manageCourseId);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white/60 dark:bg-neutral-800/60 backdrop-blur-lg p-8 rounded-3xl border border-white/40 dark:border-neutral-700/50 shadow-md">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight dark:text-white">Your Teaching Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">Manage your courses, track enrollments, and launch new content.</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/25 transition-all hover:-translate-y-1 w-full md:w-auto justify-center"
        >
          <PlusCircle className="w-5 h-5" />
          Create New Course
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white/70 dark:bg-neutral-800/70 p-8 backdrop-blur-xl border border-white/40 dark:border-neutral-700/50 rounded-3xl shadow-sm space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl">
              <Users className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold dark:text-gray-200">Course Capacities</h2>
          </div>
          
          {courses.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">You haven't created any courses yet.</p>
          ) : (
            <div className="space-y-8">
              {courses.map(course => (
                <div key={course._id} className="group relative">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-gray-900 dark:text-white">{course.title}</h3>
                    <button onClick={() => setManageCourseId(course._id)} className="text-sm px-3 py-1 bg-gray-100 hover:bg-gray-200 dark:bg-neutral-700 dark:hover:bg-neutral-600 text-gray-700 dark:text-gray-200 rounded-lg transition-colors font-semibold">
                      Manage Roster & News
                    </button>
                  </div>
                  <SeatCapacityBar enrolled={course.enrolledCount} capacity={course.capacity} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 rounded-3xl shadow-lg text-white space-y-6 self-start relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full pointer-events-none" />
          <h2 className="text-xl font-bold opacity-90 flex items-center gap-2">
            <BookOpen className="w-5 h-5" /> Quick Summary
          </h2>
          <div>
            <p className="text-indigo-100 text-sm font-medium mb-1">Total Active Courses</p>
            <p className="text-4xl font-extrabold">{courses.length}</p>
          </div>
          <div className="pt-6 border-t border-indigo-400/30">
            <p className="text-indigo-100 text-sm font-medium mb-1">Total Students Enrolled</p>
            <p className="text-4xl font-extrabold">{totalEnrolled} <span className="text-lg opacity-75 font-normal">/ {totalCapacity || 0}</span></p>
          </div>
        </div>
      </div>

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-neutral-900 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-gray-200 dark:border-neutral-800 p-8 relative animate-in zoom-in-95">
            <button onClick={() => setShowCreateModal(false)} className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-500 transition-colors">
              <X className="w-6 h-6" />
            </button>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">Create New Course</h2>
            <form onSubmit={handleCreateCourse} className="space-y-6 mt-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Course Title</label>
                <input type="text" required className="w-full px-4 py-3 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                  value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Description</label>
                <textarea required rows="3" className="w-full px-4 py-3 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none dark:text-white"
                  value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Credits</label>
                  <input type="number" required min="1" max="10" className="w-full px-4 py-3 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl"
                    value={formData.credits} onChange={e => setFormData({...formData, credits: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Capacity</label>
                  <input type="number" required min="1" className="w-full px-4 py-3 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl"
                    value={formData.capacity} onChange={e => setFormData({...formData, capacity: e.target.value})} />
                </div>
              </div>
              <div className="p-5 bg-gray-50 dark:bg-neutral-800/50 border border-gray-200 dark:border-neutral-700 rounded-2xl">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Day</label>
                    <select className="w-full px-3 py-2 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 rounded-lg dark:text-white"
                      value={formData.day} onChange={e => setFormData({...formData, day: e.target.value})}>
                      {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'].map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">Start Time (HH:mm)</label>
                    <input type="time" required className="w-full px-3 py-2 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 rounded-lg dark:text-white"
                      value={formData.startTime} onChange={e => setFormData({...formData, startTime: e.target.value})} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-1">End Time (HH:mm)</label>
                    <input type="time" required className="w-full px-3 py-2 bg-white dark:bg-neutral-900 border border-gray-200 dark:border-neutral-700 rounded-lg dark:text-white"
                      value={formData.endTime} onChange={e => setFormData({...formData, endTime: e.target.value})} />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Tags (csv)</label>
                <input type="text" className="w-full px-4 py-3 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-xl"
                  value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} />
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button type="submit" className="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl">Publish</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MANAGE COURSE MODAL */}
      {manageCourseId && managingCourse && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-neutral-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl border border-gray-200 dark:border-neutral-800 relative animate-in zoom-in-95 flex flex-col md:flex-row">
            
            <button onClick={() => setManageCourseId(null)} className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-neutral-800 text-gray-500 z-10 transition-colors">
              <X className="w-6 h-6" />
            </button>

            {/* Left Col: Roster */}
            <div className="w-full md:w-3/5 p-8 border-b md:border-b-0 md:border-r border-gray-200 dark:border-neutral-800 bg-gray-50/50 dark:bg-neutral-900/50">
              <h2 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-1">Course Roster</h2>
              <p className="text-gray-500 dark:text-gray-400 font-medium mb-6">{managingCourse.title}</p>
              
              <div className="space-y-3">
                {enrollments.length === 0 ? (
                  <p className="text-gray-500 italic text-sm">No students currently active.</p>
                ) : (
                  enrollments.map(e => (
                    <div key={e._id} className="flex justify-between items-center p-4 bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700">
                      <div>
                        <p className="font-bold text-gray-900 dark:text-white">{e.user?.name}</p>
                        <p className="text-xs text-gray-500">{e.user?.email}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={`text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider ${e.status === 'enrolled' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                          {e.status}
                        </span>
                        <button 
                          onClick={() => handleKickStudent(e._id)}
                          className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/30 rounded-lg transition-colors"
                          title="Forcibly drop student"
                        >
                          <UserMinus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Right Col: Broadcast */}
            <div className="w-full md:w-2/5 p-8 bg-white dark:bg-neutral-900">
              <h2 className="text-xl font-extrabold text-gray-900 dark:text-white flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-blue-500" />
                Broadcast News
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 font-medium">Post announcements directly to the course detail page.</p>
              
              <div className="space-y-4">
                <textarea 
                  rows="5" 
                  placeholder="Type your announcement here..."
                  className="w-full p-4 bg-gray-50 dark:bg-neutral-800 border border-gray-200 dark:border-neutral-700 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none resize-none dark:text-white placeholder:text-gray-400"
                  value={announcementText}
                  onChange={e => setAnnouncementText(e.target.value)}
                />
                <button 
                  onClick={handlePublishAnnouncement}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-md transition-all"
                >
                  Publish Announcement
                </button>
              </div>

              <div className="mt-8">
                <h3 className="font-bold text-gray-400 text-sm uppercase tracking-wider mb-3">Past Announcements</h3>
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                  {!managingCourse.announcements || managingCourse.announcements.length === 0 ? (
                    <p className="text-gray-400 text-sm">No announcements posted.</p>
                  ) : (
                    managingCourse.announcements.slice().reverse().map((a, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 dark:bg-neutral-800 rounded-xl text-sm text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-neutral-700">
                        {a.text}
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
