import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function ConflictModal({ onClose, onProceed }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200 border border-red-100 dark:border-red-900/50">
        <div className="flex items-center gap-4 mb-4 text-red-600 dark:text-red-400">
          <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-full">
            <AlertTriangle className="h-8 w-8" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Schedule Conflict Detected</h2>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          This course overlaps with another course you are currently enrolled in. Do you still want to proceed with enrollment?
        </p>
        
        <div className="flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-4 py-2 font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-700 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={onProceed}
            className="px-4 py-2 font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg shadow-md transition-colors"
          >
            Enroll Anyway
          </button>
        </div>
      </div>
    </div>
  );
}
