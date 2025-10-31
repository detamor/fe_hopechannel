import React from 'react';

export default function DashboardPage() {
  return (
    <div className="max-w-4xl mx-auto py-12">
      <h1 className="text-3xl font-bold mb-6">Welcome to Hope Channel Indonesia Enterprise System</h1>
      <p className="text-slate-600 mb-12">Choose a module to get started:</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="bg-blue-50 border border-blue-200 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
          <span className="font-semibold text-blue-700 text-lg">HR/Employee</span>
        </div>
        <div className="bg-indigo-50 border border-indigo-200 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
          <span className="font-semibold text-indigo-700 text-lg">Program Management</span>
        </div>
        <div className="bg-green-50 border border-green-200 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
          <span className="font-semibold text-green-700 text-lg">Music Workflow</span>
        </div>
        <div className="bg-orange-50 border border-orange-200 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
          <span className="font-semibold text-orange-700 text-lg">Attendance</span>
        </div>
        <div className="bg-pink-50 border border-pink-200 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
          <span className="font-semibold text-pink-700 text-lg">Leave/Cuti</span>
        </div>
        <div className="bg-teal-50 border border-teal-200 p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer">
          <span className="font-semibold text-teal-700 text-lg">Calendar</span>
        </div>
      </div>
    </div>
  );
}
