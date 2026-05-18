/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Heart, Thermometer } from 'lucide-react';
import { useEffect, useState } from 'react';

type EmotionState = 'stressed' | 'relaxed' | 'normal';
type BodyState = 'exhausted' | 'energetic';

export default function Health() {
  const [heartRate, setHeartRate] = useState(72);
  const [temperature, setTemperature] = useState(36.6);
  const [emotion, setEmotion] = useState<EmotionState>('relaxed');
  const [body, setBody] = useState<BodyState>('energetic');

  useEffect(() => {
    const interval = setInterval(() => {
      setHeartRate(70 + Math.floor(Math.random() * 5));
      setTemperature(36.5 + Math.random() * 0.2);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const getEmotionDetails = (state: EmotionState) => {
    switch (state) {
      case 'stressed': return { label: 'Stressed', color: '#f87171', shadow: 'shadow-red-200' };
      case 'relaxed': return { label: 'Relaxed', color: '#4ade80', shadow: 'shadow-green-200' };
      case 'normal': return { label: 'Normal', color: '#facc15', shadow: 'shadow-yellow-200' };
    }
  };

  const getBodyDetails = (state: BodyState) => {
    switch (state) {
      case 'exhausted': return { label: 'Exhausted', color: '#f87171', shadow: 'shadow-red-200' };
      case 'energetic': return { label: 'Energetic', color: '#4ade80', shadow: 'shadow-green-200' };
    }
  };

  const emotionInfo = getEmotionDetails(emotion);
  const bodyInfo = getBodyDetails(body);

  return (
    <div className="flex flex-col gap-6 px-6 pb-32 pt-8 max-w-md mx-auto min-h-screen bg-white">
      <header className="flex items-center gap-4 mt-6">
        <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shadow-sm">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Arthur" 
            alt="Arthur"
            className="w-full h-full object-cover"
          />
        </div>
        <h2 className="text-xl font-bold text-[#63513b]">Real-time Status</h2>
      </header>

      <div className="mt-2 text-center sm:text-left">
        <h1 className="text-4xl font-bold text-[#3d4a61] leading-tight tracking-tight">
          Good morning,<br />Arthur
        </h1>
      </div>

      {/* Breathing Circles */}
      <div className="flex justify-around items-center py-8 px-2">
        <div className="flex flex-col items-center gap-4 cursor-pointer" onClick={() => {
          const states: EmotionState[] = ['stressed', 'relaxed', 'normal'];
          const nextIndex = (states.indexOf(emotion) + 1) % states.length;
          setEmotion(states[nextIndex]);
        }}>
          <div className="relative w-36 h-36 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ backgroundColor: emotionInfo.color }}
              className="absolute inset-0 rounded-full blur-3xl"
            />
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              style={{ backgroundColor: emotionInfo.color }}
              className={`w-32 h-32 rounded-full flex items-center justify-center z-10 shadow-xl ${emotionInfo.shadow}`}
            >
              <span className="text-white font-bold text-xl tracking-tight drop-shadow-sm">{emotionInfo.label}</span>
            </motion.div>
          </div>
          <span className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Emotion</span>
        </div>

        <div className="flex flex-col items-center gap-4 cursor-pointer" onClick={() => {
          setBody(body === 'energetic' ? 'exhausted' : 'energetic');
        }}>
          <div className="relative w-36 h-36 flex items-center justify-center">
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.2, 0.4, 0.2] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ backgroundColor: bodyInfo.color }}
              className="absolute inset-0 rounded-full blur-3xl"
            />
            <motion.div 
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ backgroundColor: bodyInfo.color }}
              className={`w-32 h-32 rounded-full flex items-center justify-center z-10 shadow-xl ${bodyInfo.shadow}`}
            >
              <span className="text-white font-bold text-xl tracking-tight drop-shadow-sm">{bodyInfo.label}</span>
            </motion.div>
          </div>
          <span className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Body</span>
        </div>
      </div>

      <div className="text-center py-2 mb-4 bg-slate-50/50 rounded-2xl p-4 border border-slate-100">
        <h2 className="text-2xl font-bold text-[#333333]">Today you feel {emotionInfo.label.toLowerCase()}</h2>
        <p className="text-[#8e8e93] text-lg mt-1">Body is {bodyInfo.label.toLowerCase()}</p>
        <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest font-semibold">(Tap circles to toggle states)</p>
      </div>

      {/* Vital Bars */}
      <div className="flex flex-col gap-6">
        <div className="bg-white rounded-[40px] p-8 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.05)] border border-slate-50">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-red-50/50 flex items-center justify-center text-red-400">
                <Heart size={24} />
              </div>
              <div>
                <p className="text-xl font-bold text-[#333333]">Heart Rate</p>
                <p className="text-sm text-slate-400">Real-time monitor</p>
              </div>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-[#333333] tracking-tighter">{heartRate}</span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">BPM</span>
            </div>
          </div>
          <div className="relative h-2.5 w-full bg-[#f2f2f7] rounded-full overflow-hidden">
             <motion.div 
               animate={{ width: `${(heartRate / 120) * 100}%` }}
               className="h-full bg-[#b8e5c8] rounded-full"
            />
            {/* Ticks */}
            <div className="absolute top-0 left-[30%] h-full w-0.5 bg-slate-200/50"></div>
            <div className="absolute top-0 left-[65%] h-full w-0.5 bg-slate-200/50"></div>
          </div>
        </div>

        <div className="bg-white rounded-[40px] p-8 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.05)] border border-slate-50">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50/50 flex items-center justify-center text-blue-400">
                <Thermometer size={24} />
              </div>
              <div>
                <p className="text-xl font-bold text-[#333333]">Temperature</p>
                <p className="text-sm text-slate-400">Normal range</p>
              </div>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-[#333333] tracking-tighter">{temperature.toFixed(1)}</span>
              <span className="text-sm font-bold text-slate-400 uppercase tracking-tighter">°C</span>
            </div>
          </div>
          <div className="relative h-2.5 w-full bg-[#f2f2f7] rounded-full overflow-hidden">
             <motion.div 
               animate={{ width: `${((temperature - 35) / 3) * 100}%` }}
               className="h-full bg-[#aed9ff] rounded-full"
            />
            {/* Ticks */}
            <div className="absolute top-0 left-[33%] h-full w-0.5 bg-slate-200/50"></div>
            <div className="absolute top-0 left-[66%] h-full w-0.5 bg-slate-200/50"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
