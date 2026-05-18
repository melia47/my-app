/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Battery } from 'lucide-react';
import { useState, useEffect } from 'react';

const BEAD_COUNT = 12;

export default function Relax() {
  const [rotationCount, setRotationCount] = useState(108);
  const [currentRotation, setCurrentRotation] = useState(0);
  const [pullProgress, setPullProgress] = useState(0);
  
  const rotation = useMotionValue(0);
  const springRotation = useSpring(rotation, { stiffness: 60, damping: 20 });
  
  const pullY = useMotionValue(0);
  const springPullY = useSpring(pullY, { stiffness: 100, damping: 30 });

  const handleDrag = (_: any, info: any) => {
    const delta = info.delta.x + info.delta.y;
    const newRotation = rotation.get() + delta;
    rotation.set(newRotation);
    
    // Logic to count rotations
    const totalCirc = 360;
    const absRot = Math.abs(newRotation);
    if (Math.floor(absRot / totalCirc) > currentRotation) {
       setCurrentRotation(Math.floor(absRot / totalCirc));
       setRotationCount(prev => prev + 1);
    }
  };

  const handlePullContent = (_: any, info: any) => {
    // Only pull down
    if (info.offset.y > 0) {
      pullY.set(info.offset.y * 0.4); // Resistance
      setPullProgress(Math.min(info.offset.y / 200, 1));
    } else {
      pullY.set(0);
      setPullProgress(0);
    }
  };

  const handlePullEnd = () => {
    pullY.set(0);
    setPullProgress(0);
  };

  // Auto slow rotation
  useEffect(() => {
    const interval = setInterval(() => {
      rotation.set(rotation.get() + 0.2);
    }, 50);
    return () => clearInterval(interval);
  }, [rotation]);

  const beads = Array.from({ length: 10 }).map((_, i) => {
    const angle = (i / 10) * Math.PI * 2;
    const radius = 150;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    
    const colors = ['#aed9ff', '#ffc17a', '#fde047', '#ff8d5c', '#89c1ff'];
    const color = colors[i % colors.length];

    return (
      <motion.div
        key={i}
        style={{
          position: 'absolute',
          left: '50%',
          top: '50%',
          x: x - 20,
          y: y - 20,
          backgroundColor: color,
        }}
        className="w-10 h-10 rounded-full shadow-[inset_-4px_-4px_12px_rgba(0,0,0,0.5),4px_4px_12px_rgba(255,255,255,0.1),inset_4px_4px_8px_rgba(255,255,255,0.2)]"
      />
    );
  });

  const headerOpacity = useTransform(springPullY, [0, 100], [1, 0.4]);
  const ringScale = useTransform(springPullY, [0, 100], [1, 1.1]);

  return (
    <div className="h-screen overflow-y-auto bg-[#1e1a17] text-[#e0d8d0] scroll-smooth relative">
      {/* Subtle vignette background fixed */}
      <div className="fixed inset-0 bg-radial-gradient from-transparent via-[#1e1a17]/50 to-[#000000] pointer-events-none" />

      <div className="flex flex-col items-center w-full min-h-screen pt-12 pb-32 px-8 z-10 relative">
        <header className="text-center flex flex-col items-center pointer-events-none mb-8">
          <p className="text-[11px] tracking-[0.5em] font-bold opacity-30 uppercase mb-4 ml-[0.5em]">Soule — Ritual</p>
          <h1 className="text-4xl font-serif italic leading-tight text-center max-w-[320px]">
            Always love the world, enjoying the evening Stillness.
          </h1>
          <p className="text-[11px] tracking-[0.2em] font-bold opacity-40 uppercase mt-4">Thursday, 06:42 PM</p>
          
          <div className="flex items-center gap-2 px-4 py-1.5 bg-black/40 rounded-full border border-white/5 mt-6 backdrop-blur-xl">
            <div className="w-5 h-2.5 bg-white/10 rounded-sm p-[1px] relative">
              <div className="h-full bg-[#ffc17a] rounded-[1px]" style={{ width: '84%' }} />
              <div className="absolute -right-1 top-0.5 w-1 h-1.5 bg-white/20 rounded-r-sm" />
            </div>
            <span className="text-xs font-bold opacity-80">84%</span>
          </div>
        </header>

        {/* Bracelet Container */}
        <div className="w-full flex items-center justify-center relative my-6 min-h-[400px]">
           <motion.div 
             drag
             dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
             onDrag={handleDrag}
             style={{ rotate: springRotation }}
             className="relative w-[380px] h-[380px] cursor-grab active:cursor-grabbing flex items-center justify-center shrink-0"
           >
             {beads}
           </motion.div>

           {/* Centered Count - Outside rotating div */}
           <div className="absolute flex flex-col items-center pointer-events-none z-20">
             <span className="text-7xl font-bold tracking-tighter leading-none text-[#e0d8d0]">{rotationCount}</span>
             <span className="text-[10px] tracking-[0.2em] font-bold opacity-30 uppercase mt-2">Rotations today</span>
           </div>
        </div>
      </div>
    </div>
  );
}
