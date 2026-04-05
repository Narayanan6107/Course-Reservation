import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import { Mail, Lock, LogIn } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { email, password });
      login(res.data);
      if (res.data.role === 'admin') navigate('/admin');
      else if (res.data.role === 'instructor') navigate('/instructor');
      else navigate('/dashboard');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex items-center justify-center pt-24 px-4 relative z-10">
      <div className="w-full max-w-md bg-white/70 dark:bg-neutral-800/70 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/40 dark:border-neutral-700/50 animate-in fade-in zoom-in-95 duration-500">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 text-white shadow-lg mb-4">
            <LogIn className="w-8 h-8" />
          </div>
          <h2 className="text-4xl font-extrabold text-gray-900 dark:text-white tracking-tight">Welcome Back</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-2 font-medium">Log in to manage your courses</p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="relative group">
              <Mail className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-neutral-900/50 border border-gray-200 dark:border-neutral-700/50 rounded-2xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 outline-none text-gray-800 dark:text-white transition-all backdrop-blur-sm placeholder:text-gray-400"
                value={email} onChange={(e) => setEmail(e.target.value)} required 
              />
            </div>
            
            <div className="relative group">
              <Lock className="absolute left-4 top-4 h-5 w-5 text-gray-400 group-focus-within:text-purple-500 transition-colors" />
              <input 
                type="password" 
                placeholder="Password" 
                className="w-full pl-12 pr-4 py-4 bg-white/50 dark:bg-neutral-900/50 border border-gray-200 dark:border-neutral-700/50 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 outline-none text-gray-800 dark:text-white transition-all backdrop-blur-sm placeholder:text-gray-400"
                value={password} onChange={(e) => setPassword(e.target.value)} required 
              />
            </div>
          </div>
          
          <button type="submit" className="w-full py-4 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2">
            Sign In
          </button>
        </form>
        
        <p className="mt-8 text-center text-gray-600 dark:text-gray-400 font-medium">
          Don't have an account? <Link to="/register" className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-bold hover:opacity-80 transition-opacity">Register here</Link>
        </p>
      </div>
    </div>
  );
}
