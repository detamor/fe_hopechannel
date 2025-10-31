import React from 'react';

export default function LoginPage() {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg border border-slate-200">
      <h1 className="text-2xl font-bold mb-2">Sign in to Hope Channel</h1>
      <p className="text-slate-500 mb-8">Enter your credentials to access your account.</p>
      <form className="space-y-6">
        <div>
          <label htmlFor="identifier" className="block text-sm font-medium mb-1">Email or Phone</label>
          <input id="identifier" name="identifier" type="text" autoComplete="email" required className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition mt-3">Sign In</button>
      </form>
      <div className="flex justify-between mt-6 text-sm">
        <a href="#" className="text-blue-600 hover:underline">Forgot password?</a>
        <a href="/auth/register" className="text-blue-600 hover:underline">Register</a>
      </div>
    </div>
  );
}
