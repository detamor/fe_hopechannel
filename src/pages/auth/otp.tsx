import React from 'react';

export default function OtpPage() {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-lg shadow-lg border border-slate-200">
      <h1 className="text-2xl font-bold mb-2">Verifikasi Nomor HP</h1>
      <p className="text-slate-500 mb-8">Masukkan kode OTP (6 digit) yang telah dikirim ke nomor Anda.</p>
      <form className="space-y-8">
        <div className="flex justify-between gap-2 mb-6">
          {[...Array(6)].map((_, i) => (
            <input key={i} type="text" inputMode="numeric" maxLength={1} className="w-12 h-14 text-center text-xl border border-slate-300 rounded focus:ring-2 focus:ring-blue-500" />
          ))}
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition">Verifikasi</button>
      </form>
      <div className="flex justify-center mt-6 text-sm text-slate-500">
        Kirim ulang OTP <span className="mx-1 font-semibold text-blue-600">(60 detik)</span>
      </div>
    </div>
  );
}
