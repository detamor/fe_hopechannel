import React from 'react';

export default function RegisterPage() {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg border border-slate-200">
      <h1 className="text-2xl font-bold mb-2">Create Your Account</h1>
      <p className="text-slate-500 mb-8">Enter your mobile number to start registration.</p>
      <form className="space-y-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-1">Nomor HP</label>
          <input id="phone" name="phone" type="text" pattern="^08[1-9][0-9]{7,10}$" placeholder="08xxxxxxxxxx" required className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <p className="text-xs text-slate-400 mt-2">Format: Indonesia, contoh 0812xxxxxxxx</p>
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition mt-3">Kirim OTP</button>
      </form>
      <div className="flex justify-between mt-6 text-sm">
        <a href="/auth/login" className="text-blue-600 hover:underline">Sudah punya akun?</a>
      </div>
    </div>
  );
}
