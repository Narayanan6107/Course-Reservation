import React, { useState, useEffect } from 'react';
import api from '../services/api';

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    api.get('/users').then(res => setUsers(res.data)).catch(console.error);
    api.get('/enrollments').then(res => setEnrollments(res.data)).catch(console.error);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <h1 className="text-3xl font-bold dark:text-white">Admin Control Panel</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700">
          <h2 className="text-xl font-semibold mb-4 dark:text-gray-200">System Users</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {users.map(user => (
              <div key={user._id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-neutral-700/50 rounded-lg">
                <div>
                  <div className="font-bold dark:text-white">{user.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{user.email}</div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : user.role === 'instructor' ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-700'}`}>
                  {user.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-neutral-700">
          <h2 className="text-xl font-semibold mb-4 dark:text-gray-200">All Enrollments</h2>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {enrollments.map(env => (
              <div key={env._id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-neutral-700/50 rounded-lg">
                <div>
                  <div className="font-bold dark:text-white">{env.user?.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">Course: {env.course?.title}</div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${env.status === 'enrolled' ? 'bg-green-100 text-green-700' : env.status === 'waitlisted' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                  {env.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
