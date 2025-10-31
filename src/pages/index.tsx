import React from 'react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="w-full max-w-3xl mx-auto p-8">
        <div className="mb-8 text-center">
          <span className="inline-flex items-center rounded-full bg-blue-100 text-blue-700 px-3 py-1 text-xs font-semibold">Tailwind Active</span>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl shadow-md p-8">
          <h1 className="text-4xl font-extrabold mb-3 text-slate-900">Hope Channel Indonesia Enterprise System</h1>
          <p className="text-slate-600 mb-8 max-w-2xl">Sistem terintegrasi manajemen SDM, program, music, absensi, dan lainnya, berbasis cloud enterprise. Masuk untuk memulai.</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/auth/login" className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">Login</Link>
            <Link to="/auth/register" className="px-6 py-2 bg-white border border-blue-600 text-blue-700 font-semibold rounded-lg hover:bg-blue-50 transition">Register</Link>
            <Link to="/dashboard" className="px-6 py-2 bg-slate-900 text-white font-semibold rounded-lg hover:bg-slate-800 transition">Dashboard</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
