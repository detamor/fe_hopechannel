import React from 'react';

export default function ProfileRegisterPage() {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg border border-slate-200">
      <h1 className="text-2xl font-bold mb-2">Lengkapi Data Diri</h1>
      <p className="text-slate-500 mb-8">Masukkan informasi pribadi Anda untuk menyelesaikan pendaftaran.</p>
      <form className="space-y-6">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium mb-1">Nama Lengkap</label>
          <input id="fullName" name="fullName" type="text" required className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
          <input id="email" name="email" type="email" required className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium mb-1">Password</label>
          <input id="password" name="password" type="password" required className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium mb-1">Konfirmasi Password</label>
          <input id="confirmPassword" name="confirmPassword" type="password" required className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <input type="hidden" name="otpToken" value="" />
        <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition mt-3">Selesai & Daftar</button>
      </form>
    </div>
  );
}
