/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LayoutGrid, RefreshCw, BarChart3 } from 'lucide-react';
import Health from './components/Health';
import Review from './components/Review';
import Relax from './components/Relax';
import { Screen } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.HEALTH);

  return (
    <div className="relative min-h-screen select-none">
      <main className="h-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="min-h-screen"
          >
            {activeScreen === Screen.HEALTH && <Health />}
            {activeScreen === Screen.REVIEW && <Review />}
            {activeScreen === Screen.RELAX && <Relax />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-6 pointer-events-none">
        <div className="bg-white/95 backdrop-blur-2xl border border-slate-100 rounded-[32px] shadow-[0_15px_40px_-10px_rgba(0,0,0,0.1)] flex items-center gap-1 p-1 px-3 pointer-events-auto overflow-visible relative">
          
          <button 
            onClick={() => setActiveScreen(Screen.HEALTH)}
            className={`flex flex-col items-center gap-1 group py-2 px-5 transition-all duration-400 ${activeScreen === Screen.HEALTH ? 'bg-[#aed9ff]/30 rounded-[24px]' : ''}`}
          >
            <div className={`transition-all duration-400 ${activeScreen === Screen.HEALTH ? 'text-[#3d4a61] scale-110' : 'text-slate-300 group-hover:text-slate-400'}`}>
              <LayoutGrid size={20} />
            </div>
            <span className={`text-[8px] font-semibold tracking-widest uppercase transition-all duration-400 ${activeScreen === Screen.HEALTH ? 'text-[#3d4a61] opacity-100' : 'text-slate-300 opacity-60'}`}>
              Health
            </span>
          </button>

          <div className="relative mx-1">
             <button 
                onClick={() => setActiveScreen(Screen.RELAX)}
                className={`flex flex-col items-center justify-center w-16 h-16 transition-all duration-500 rounded-full shadow-[0_10px_25px_-5px_rgba(0,0,0,0.2)] -translate-y-6 overflow-hidden ${activeScreen === Screen.RELAX ? 'scale-110 bg-[#3d4a61]' : 'bg-[#3d4a61]/10 hover:-translate-y-7'}`}
              >
                <div className={`transition-all duration-500 flex flex-col items-center gap-0.5 ${activeScreen === Screen.RELAX ? 'text-white' : 'text-[#3d4a61]'}`}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-6 h-6">
                    <circle cx="12" cy="12" r="3" />
                    <circle cx="12" cy="5" r="1" />
                    <circle cx="19" cy="12" r="1" />
                    <circle cx="12" cy="19" r="1" />
                    <circle cx="5" cy="12" r="1" />
                    <circle cx="7" cy="7" r="1" />
                    <circle cx="17" cy="7" r="1" />
                    <circle cx="17" cy="17" r="1" />
                    <circle cx="7" cy="17" r="1" />
                  </svg>
                  <span className="text-[8px] font-semibold tracking-widest uppercase">Relax</span>
                </div>
              </button>
          </div>

          <button 
            onClick={() => setActiveScreen(Screen.REVIEW)}
            className={`flex flex-col items-center gap-1 group py-2 px-5 transition-all duration-400 ${activeScreen === Screen.REVIEW ? 'bg-[#f2f2f7] rounded-[24px]' : ''}`}
          >
            <div className={`transition-all duration-400 ${activeScreen === Screen.REVIEW ? 'text-[#3d4a61] scale-110' : 'text-slate-300 group-hover:text-slate-400'}`}>
              <BarChart3 size={20} />
            </div>
            <span className={`text-[8px] font-semibold tracking-widest uppercase transition-all duration-400 ${activeScreen === Screen.REVIEW ? 'text-[#3d4a61] opacity-100' : 'text-slate-300 opacity-60'}`}>
              Review
            </span>
          </button>
          
        </div>
      </nav>
    </div>
  );
}
