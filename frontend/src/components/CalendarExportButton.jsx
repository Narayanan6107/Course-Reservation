import React from 'react';
import { Calendar } from 'lucide-react';
import { exportToICS } from '../utils/icsExport';

export default function CalendarExportButton({ scheduleData }) {
  const handleExport = () => {
    if (!scheduleData || scheduleData.length === 0) {
      alert("No enrolled courses to export.");
      return;
    }
    exportToICS(scheduleData, 'my_schedule.ics');
  };

  return (
    <button 
      onClick={handleExport}
      className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-neutral-800 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-neutral-700 font-semibold rounded-lg shadow-sm hover:bg-gray-50 dark:hover:bg-neutral-700 transition-colors"
    >
      <Calendar className="h-5 w-5 text-blue-600 dark:text-blue-400" />
      Export .ICS
    </button>
  );
}
