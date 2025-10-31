import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-neutral-50">
      <h1 className="text-5xl font-bold mb-4 text-blue-700">404</h1>
      <p className="text-lg text-slate-600 mb-8">Oops! The page you are looking for doesn't exist.</p>
      <Link to="/" className="px-5 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">Back to Home</Link>
    </div>
  );
}
