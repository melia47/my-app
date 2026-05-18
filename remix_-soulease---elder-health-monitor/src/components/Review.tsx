/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { SUMMARIES } from '../types';

export default function Review() {
  const [mode, setMode] = useState<'Day' | 'Week' | 'Month'>('Day');

  const getFlowPath = () => {
    if (mode === 'Day') return "M 0 50 C 50 20, 150 80, 200 50 C 250 20, 350 80, 400 50";
    if (mode === 'Week') return "M 0 60 C 100 20, 200 60, 300 40 T 400 30";
    return "M 0 40 Q 50 60 100 40 T 200 40 T 300 40 T 400 40";
  };

  const getVitalsPath = () => {
    if (mode === 'Day') return "M 0 40 Q 100 20 200 45 T 400 60";
    if (mode === 'Week') return "M 0 50 Q 80 40 160 55 T 320 40 T 400 50";
    return "M 0 30 Q 100 50 200 30 T 400 40";
  };

  return (
    <div className="flex flex-col gap-6 px-6 pb-32 pt-8 max-w-md mx-auto min-h-screen bg-white">
      <header className="flex items-center mt-6">
        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shadow-sm mr-4">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Arthur" 
            alt="Arthur"
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="text-2xl font-bold text-[#63513b]">Daily Review</h1>
      </header>

      <div className="text-center mt-4">
        <p className="text-[#3d4a61] font-semibold mb-1 tracking-tight text-3xl">Daily Analytics</p>
        <h2 className="text-8xl font-bold text-[#333333] tracking-tighter -mt-2">94%</h2>
        <p className="text-[#8e8e93] text-xs font-bold tracking-widest uppercase mt-2">Vitality Score</p>
      </div>

      {/* Stress Flow Card */}
      <div className="bg-white rounded-[40px] p-8 mt-4 shadow-[0_15px_45px_-10px_rgba(30,41,59,0.08)] border border-slate-50 flex flex-col gap-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-bold text-[#63513b] tracking-[0.1em] uppercase">Stress Flow</h3>
          <div className="flex gap-2 p-1 bg-[#f2f2f7] rounded-xl">
            {(['Day', 'Week', 'Month'] as const).map((m) => (
              <button 
                key={m}
                onClick={() => setMode(m)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === m ? 'bg-white shadow-sm text-[#333333]' : 'text-slate-400'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        
        <div className="relative h-20 mt-4 cursor-pointer active:scale-95 transition-transform">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 ribbon-emotional rounded-full opacity-30 blur-sm" />
          <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible z-10 relative">
             <motion.path
              d={getFlowPath()}
              fill="none"
              stroke="url(#stressGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              animate={{ d: getFlowPath() }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </svg>
          <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-4 px-1">
            <span>{mode === 'Day' ? 'Morning' : 'Mon'}</span>
            <span>{mode === 'Day' ? 'Afternoon' : 'Wed'}</span>
            <span>{mode === 'Day' ? 'Evening' : 'Sun'}</span>
          </div>
        </div>
      </div>

      {/* Physical Vitals Card */}
      <div className="bg-white rounded-[40px] p-8 shadow-[0_15px_45px_-10px_rgba(30,41,59,0.08)] border border-slate-50 flex flex-col gap-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-sm font-bold text-[#63513b] tracking-[0.1em] uppercase">Physical Vitals</h3>
          <div className="flex gap-2 p-1 bg-[#f2f2f7] rounded-xl">
            {(['Day', 'Week', 'Month'] as const).map((m) => (
              <button 
                key={m}
                onClick={() => setMode(m)}
                className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${mode === m ? 'bg-white shadow-sm text-[#333333]' : 'text-slate-400'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
        
        <div className="relative h-20 mt-4 cursor-pointer active:scale-95 transition-transform">
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 ribbon-physiological rounded-full opacity-20 blur-sm" />
          <svg viewBox="0 0 400 100" className="w-full h-full overflow-visible z-10 relative">
             <motion.path
              d={getVitalsPath()}
              fill="none"
              stroke="url(#vitalsGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              animate={{ d: getVitalsPath() }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </svg>
          <div className="flex justify-between text-[11px] font-bold text-slate-400 mt-4 px-1">
            <span>{mode === 'Day' ? 'Morning' : 'Mon'}</span>
            <span>{mode === 'Day' ? 'Afternoon' : 'Wed'}</span>
            <span>{mode === 'Day' ? 'Evening' : 'Sun'}</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="flex flex-col gap-4 pb-8">
        {[
          { period: 'Morning', color: 'bg-blue-300', text: 'Deeply calm start. Heart rate stabilized at 68 bpm.', sub: 'Stable for 4 hours' },
          { period: 'Afternoon', color: 'bg-yellow-200', text: 'Mild excitement during family call.', sub: 'Peak activity at 2:30 PM' },
          { period: 'Evening', color: 'bg-red-200', text: 'Slight stress detected. Suggested breathing exercises.', sub: '15 min duration' }
        ].map((item, idx) => (
          <div key={idx} className="bg-white rounded-[32px] p-6 shadow-sm border border-slate-50 flex flex-col gap-2 relative">
             <div className={`absolute top-6 right-6 w-5 h-5 rounded-md ${item.color} shadow-sm`} />
             <h4 className="text-[11px] font-bold text-[#63513b] tracking-[0.1em] uppercase">{item.period}</h4>
             <p className="text-base font-bold text-[#333333] leading-tight pr-10">{item.text}</p>
             <p className="text-sm text-slate-400 mt-1">{item.sub}</p>
          </div>
        ))}
      </div>
      
      {/* Hidden gradients for SVG */}
      <svg width="0" height="0">
        <defs>
          <linearGradient id="stressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f87171" />
          </linearGradient>
          <linearGradient id="vitalsGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="80%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#f87171" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
