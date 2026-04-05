import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { User, Mail, Lock, LogIn, ChevronDown } from 'lucide-react';

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'student', interests: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const interestsArray = formData.interests.split(',').map(i => i.trim());
      const res = await api.post('/auth/register', { ...formData, interests: interestsArray });
      login(res.data);
      if (res.data.role === 'admin') navigate('/admin');
      else if (res.data.role === 'instructor') navigate('/instructor');
      else navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center py-16 px-4 relative z-10">
      <div className="w-full max-w-md bg-white/70 dark:bg-neutral-800/70 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/40 dark:border-neutral-700/50 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-8">
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Create Account</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">Join the next-gen learning platform</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative group">
            <User className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            <input type="text" placeholder="Full Name" className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-neutral-900/50 border border-gray-200 dark:border-neutral-700/50 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-gray-800 dark:text-white transition-all backdrop-blur-sm placeholder:text-gray-400"
              value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          </div>

          <div className="relative group">
            <Mail className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
            <input type="email" placeholder="Email address" className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-neutral-900/50 border border-gray-200 dark:border-neutral-700/50 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-gray-800 dark:text-white transition-all backdrop-blur-sm placeholder:text-gray-400"
              value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
            <input type="password" placeholder="Password" className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-neutral-900/50 border border-gray-200 dark:border-neutral-700/50 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 outline-none text-gray-800 dark:text-white transition-all backdrop-blur-sm placeholder:text-gray-400"
              value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
          </div>

          <div className="relative group">
            <select className="w-full px-4 py-4 bg-white/50 dark:bg-neutral-900/50 border border-gray-200 dark:border-neutral-700/50 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-gray-800 dark:text-white transition-all backdrop-blur-sm appearance-none"
              value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
              <option value="student">I am a Student</option>
              <option value="instructor">I am an Instructor</option>
            </select>
            <ChevronDown className="absolute right-4 top-4 h-5 w-5 text-gray-400 pointer-events-none" />
          </div>

          {formData.role === 'student' && (
            <div className="animate-in fade-in duration-300">
              <input type="text" placeholder="Interests e.g. web, ai, design" className="w-full px-4 py-4 bg-white/50 dark:bg-neutral-900/50 border border-gray-200 dark:border-neutral-700/50 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-gray-800 dark:text-white transition-all backdrop-blur-sm placeholder:text-gray-400"
                value={formData.interests} onChange={(e) => setFormData({...formData, interests: e.target.value})} />
            </div>
          )}

          <button type="submit" className="w-full py-4 px-4 mt-8 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center">
            Register Account
          </button>
        </form>
        
        <p className="mt-8 text-center text-gray-600 dark:text-gray-400 font-medium">
          Already have an account? <Link to="/login" className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-bold hover:opacity-80 transition-opacity">Sign In</Link>
        </p>
      </div>
    </div>
  );
}
