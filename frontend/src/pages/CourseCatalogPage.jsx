import React, { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import CourseCard from '../components/CourseCard';
import { AuthContext } from '../context/AuthContext';

export default function CourseCatalogPage() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    api.get('/courses').then(res => setCourses(res.data)).catch(console.error);
  }, []);

  const filtered = courses.filter(c => c.title.toLowerCase().includes(search.toLowerCase()) || c.tags.some(t => t.toLowerCase().includes(search.toLowerCase())));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <h1 className="text-3xl font-bold dark:text-white">Course Catalog</h1>
        <input 
          type="text" 
          placeholder="Search courses or tags..." 
          className="w-full md:w-1/3 px-4 py-2 rounded-xl border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white"
          value={search} onChange={e => setSearch(e.target.value)} 
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(course => (
          <CourseCard key={course._id} course={course} />
        ))}
      </div>
    </div>
  );
}
