'use client';
import { useState } from 'react';
import { useStockStore } from '@/store/useStockStore';

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);
  const setLoggedIn = useStockStore((state) => state.setLoggedIn);

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#020617] text-slate-200">
      {/* LEFT SIDE: Visual/Brand */}
      <div className="hidden lg:flex flex-col justify-center p-20 bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border-r border-slate-800/50 relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]" />
        <div className="relative z-10">
          <div className="h-16 w-16 bg-cyan-500 rounded-2xl rotate-12 flex items-center justify-center text-white font-black text-3xl mb-8 shadow-[0_0_40px_rgba(6,182,212,0.3)]">Z</div>
          <h2 className="text-5xl font-black tracking-tighter text-white mb-6 uppercase italic">
            Analyze the <span className="text-cyan-400">Future.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-md leading-relaxed">
            Access institutional-grade market data and real-time analytics on 5,000+ assets.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE: Form */}
      <div className="flex flex-col justify-center p-8 sm:p-20">
        <div className="max-w-md w-full mx-auto space-y-8">
          <div>
            <h3 className="text-3xl font-bold text-white">{isLogin ? 'Welcome Back' : 'Create Account'}</h3>
            <p className="text-slate-500 mt-2">{isLogin ? 'Enter your terminal credentials.' : 'Join the Zetheta network.'}</p>
          </div>

          <div className="space-y-4">
            {!isLogin && (
               <input type="text" placeholder="Full Name" className="w-full bg-slate-900/50 border border-slate-800 p-4 rounded-xl outline-none focus:border-cyan-500/50 transition-all" />
            )}
            <input type="email" placeholder="Email Address" className="w-full bg-slate-900/50 border border-slate-800 p-4 rounded-xl outline-none focus:border-cyan-500/50 transition-all" />
            <input type="password" placeholder="Password" className="w-full bg-slate-900/50 border border-slate-800 p-4 rounded-xl outline-none focus:border-cyan-500/50 transition-all" />
          </div>

          <button 
            onClick={() => setLoggedIn(true)}
            className="w-full bg-cyan-500 hover:bg-cyan-400 text-[#020617] font-black py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.2)] active:scale-95"
          >
            {isLogin ? 'INITIALIZE TERMINAL' : 'CREATE ACCOUNT'}
          </button>

          <p className="text-center text-slate-500 text-sm">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
            <button onClick={() => setIsLogin(!isLogin)} className="text-cyan-400 font-bold hover:underline">
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}